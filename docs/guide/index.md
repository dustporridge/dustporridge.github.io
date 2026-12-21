---
title: 产品简介与快速开始
description: 了解 Codial 的核心架构与本地启动方式。
---

# 什么是 Codial？

**Codial** 是一个面向多工程软件系统的**代码架构拓扑理解与 Spec 驱动研发平台**，由 Rust 服务端（静态分析引擎 + MCP + ACP Client）与 Rust GPUI 原生桌面客户端组成。

## 核心能力

1. **L1–L4 四级架构抽象**：从代码单元（类/接口/函数）→ 功能链路 → 业务模块 → 跨工程业务域，层层收敛且支持双向精准回溯。
2. **可视化关系画布**：自动区分主干三层（入口 / 核心 / 出口）与挂载层（数据体 / 支撑层），支持精简 / 标准 / 完整三档深度展示与原位方法调用链高亮。
3. **ACP Agent 协作**：在桌面端直接管理与对话主流 ACP Agent，结合内置 `codial` MCP 工具完成增量分类复核、业务域规划与 Spec 驱动开发。

## 本地运行

```bash
# 1. 克隆仓库
git clone https://github.com/dustporridge/codial.git
cd codial

# 2. 启动 Rust 服务端
cd server
cargo run --release

# 3. 启动 GPUI 桌面客户端
cd ../clients/desktop
cargo run --release
```

更多架构文档与开发进度，请访问 [Codial GitHub 仓库](https://github.com/dustporridge/codial)，或前往 [作者博客](https://dustporridge.github.io/blog/) 查看日常技术记录。
