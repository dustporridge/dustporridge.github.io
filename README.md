# Codial 官网

这是 Codial 官网仓库，对应 GitHub Pages 用户站：

- 官网：https://dustporridge.github.io/
- Codial 源码：https://github.com/dustporridge/codial
- 作者博客：https://dustporridge.github.io/blog/（独立仓库 `dustporridge/blog`，不在本仓库维护）

本地目录虽然叫 `my-blog`，但这里维护的是 **Codial 官网**，不是博客。

## 技术栈

- VitePress
- GitHub Pages
- GitHub Actions 自动构建与部署

## 本地开发

```bash
npm ci
npm run dev
```

## 构建与预览

```bash
npm run build
npm run preview
```

构建产物位于 `docs/.vitepress/dist/`。`prebuild` 会规范化源码换行并去除 BOM，`postbuild` 会检查站内链接。

## 内容结构

- `docs/index.md`：官网首页
- `docs/guide/index.md`：产品简介与快速开始
- `docs/guide/architecture.md`：架构与 L1–L5 分层
- `docs/guide/agent.md`：ACP Agent 与 MCP
- `docs/guide/spec.md`：Spec 驱动开发
- `docs/public/`：Logo、首页工作台示意图与分享图

官网文案应以 Codial 当前实现为准：已实现能力、维护中能力和规划中能力需要明确区分，不把路线图写成已发布功能。
