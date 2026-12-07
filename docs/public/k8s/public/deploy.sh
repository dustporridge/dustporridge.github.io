#!/usr/bin/env bash
# deploy.sh — kubeadm 集群一键部署
#
# 流程：
#   1. source public.env
#   2. 把 k8s/etc / k8s/cni / k8s/addons 里的 ${VAR} 用 envsubst 渲染到 .rendered/
#   3. 在本机执行：
#        - 写 containerd config.toml
#        - kubeadm init
#        - kubectl apply flannel / local-path-provisioner / Envoy Gateway
#
# 目标部署路径：/home/project/k8s/
# 用法：
#   cd /home/project/k8s/public
#   cp public.env.example public.env   # 第一次
#   vim public.env                     # 改 TAILSCALE_IP / NODE_NAME / ACR_PREFIX
#   source public.env
#   ./deploy.sh
#
# 注意：
#   - 当前脚本默认"在本地"部署（即 kubeadm 就在当前机器上）
#   - 如需推到远端，把下面 scp/ssh 段取消注释，并填 SSH_USER / TAILSCALE_IP

set -euo pipefail

# === 路径 ===
PUB_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
K8S_DIR="$(dirname "$PUB_DIR")"           # 上层目录：/home/project/k8s
RENDER_DIR="$K8S_DIR/.rendered"

# === 加载参数 ===
if [[ -f "$PUB_DIR/public.env" ]]; then
    source "$PUB_DIR/public.env"
else
    echo "[!] public.env 不存在，请先："
    echo "    cp $PUB_DIR/public.env.example $PUB_DIR/public.env"
    echo "    vim $PUB_DIR/public.env"
    exit 1
fi

# === 校验必填 ===
: "${TAILSCALE_IP:?TAILSCALE_IP 未设置}"
: "${NODE_NAME:?NODE_NAME 未设置}"
: "${ACR_PREFIX:?ACR_PREFIX 未设置}"
: "${ACR_REGISTRY:?ACR_REGISTRY 未设置}"
: "${ACR_USERNAME:?ACR_USERNAME 未设置}"
: "${ACR_PASSWORD:?ACR_PASSWORD 未设置}"
: "${K8S_VERSION:?K8S_VERSION 未设置}"
: "${PAUSE_VERSION:?PAUSE_VERSION 未设置}"
: "${FLANNEL_VERSION:?FLANNEL_VERSION 未设置}"
: "${ENVOY_GATEWAY_VERSION:?ENVOY_GATEWAY_VERSION 未设置}"
: "${ENVOY_PROXY_VERSION:?ENVOY_PROXY_VERSION 未设置}"

# === 检查 envsubst ===
if ! command -v envsubst >/dev/null 2>&1; then
    echo "[!] envsubst 未安装，请执行："
    echo "    sudo apt install -y gettext-base    # Debian/Ubuntu"
    echo "    sudo dnf install -y gettext         # Fedora/RHEL"
    exit 1
fi

echo "[1/5] 渲染 yaml 到 $RENDER_DIR"
mkdir -p "$RENDER_DIR"
envsubst < "$K8S_DIR/kubernetes/kubeadm-config.yaml" > "$RENDER_DIR/kubeadm-config.yaml"
envsubst '${ACR_PREFIX} ${PAUSE_VERSION}' < "$K8S_DIR/containerd/config.toml" > "$RENDER_DIR/config.toml"
envsubst '${ACR_REGISTRY} ${ACR_USERNAME} ${ACR_PASSWORD}' < "$K8S_DIR/containerd/acr-auth.toml" > "$RENDER_DIR/acr-auth.toml"
chmod 600 "$RENDER_DIR/acr-auth.toml"
envsubst < "$K8S_DIR/manifests/flannel-tailscale.yaml"  > "$RENDER_DIR/flannel.yaml"
envsubst '${ACR_PREFIX} ${LOCAL_PATH_PROVISIONER_VERSION} ${BUSYBOX_VERSION}' < "$K8S_DIR/manifests/local-path-provisioner.yaml" > "$RENDER_DIR/local-path-provisioner.yaml"
envsubst '${ACR_PREFIX} ${ENVOY_GATEWAY_VERSION}' < "$K8S_DIR/manifests/envoy-gateway.yaml" > "$RENDER_DIR/envoy-gateway.yaml"
envsubst '${ACR_PREFIX} ${ENVOY_PROXY_VERSION}' < "$K8S_DIR/manifests/gateway.yaml" > "$RENDER_DIR/gateway.yaml"

# === 本机部署 =======================================
echo "[2/5] 配置 containerd"
sudo mkdir -p /etc/containerd/conf.d
sudo cp "$RENDER_DIR/config.toml" /etc/containerd/config.toml
sudo install -m 600 "$RENDER_DIR/acr-auth.toml" /etc/containerd/conf.d/acr-auth.toml
sudo systemctl restart containerd
sudo systemctl enable containerd

echo "[3/5] kubeadm init"
sudo cp "$RENDER_DIR/kubeadm-config.yaml" /etc/kubernetes/kubeadm-config.yaml
sudo kubeadm init --config="$RENDER_DIR/kubeadm-config.yaml" --skip-phases=preflight

echo "[4/5] 配置 kubectl"
mkdir -p "$HOME/.kube"
sudo cp -f /etc/kubernetes/admin.conf "$HOME/.kube/config"
sudo chown "$(id -u)":"$(id -g)" "$HOME/.kube/config"

# === 单节点集群：去掉 control-plane taint ===
echo "[5/5] 单节点集群：去掉 control-plane taint"
kubectl taint nodes "${NODE_NAME}" node-role.kubernetes.io/control-plane- || true

# === 部署 flannel + local-path-provisioner + Envoy Gateway ===
echo "[+] apply flannel"
kubectl apply -f "$RENDER_DIR/flannel.yaml"

echo "[+] apply local-path-provisioner"
kubectl apply -f "$RENDER_DIR/local-path-provisioner.yaml"

echo "[+] apply Envoy Gateway（CRD → 控制器 → Gateway）"
kubectl apply --server-side -f "$K8S_DIR/manifests/envoy-gateway-crds.yaml"
kubectl apply --server-side -f "$RENDER_DIR/envoy-gateway.yaml"
kubectl -n envoy-gateway-system wait --for=condition=Available deploy/envoy-gateway --timeout=300s
kubectl apply -f "$RENDER_DIR/gateway.yaml"

echo
echo "============================================"
echo " 部署完成"
echo "============================================"
echo "公网入口：gateway.yaml 中 nodeSelector 指定节点的 31080"
echo "    kubectl -n envoy-gateway-system get gateway public    # PROGRAMMED=True"
echo
echo "其他节点加入集群："
echo "    sudo kubeadm join ${TAILSCALE_IP}:6443 --token <token> --discovery-token-ca-cert-hash <hash>"
echo "    （token 通过 'kubeadm token create --print-join-command' 生成）"