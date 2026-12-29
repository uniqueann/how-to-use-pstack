# How to Use pstack · pstack 中英双语实战教程

> **⚠️ 非官方社区教程 / Unofficial Community Guide**
> 本项目由社区维护，是 **非官方** 的 pstack 使用指南（MIT 开源协议），与 [backnotprop/pstack](https://github.com/backnotprop/pstack) 作者及 Cursor 无任何隶属关系。
> This is an **unofficial community-authored field guide** for pstack and is not affiliated with the pstack authors or Cursor.
>
> - **在线阅读 Live Site**: <https://how-to-use-pstack.pages.dev>
> - **pstack 源仓库 Source Repo**: <https://github.com/backnotprop/pstack>（MIT，`cursor/plugins/pstack` 的独立同步镜像）
> - **上游 Upstream**: <https://github.com/cursor/plugins/tree/main/pstack>

---

## 这个站点是什么

一份中英双语（中文默认，`/zh` 与 `/en`）的 pstack 教学站，内容整理自源仓库的 10 章官方指南、README、`docs/harness/*`、60 个 `SKILL.md` 与 22 个 playbook（同步提交 `d15665c`，2026-12-28）：

- **落地页**：一句话定位、安装命令一键复制、为什么 pstack、四步上手（内嵌安装命令生成器与预算模拟器）、60 技能地图预览、场景选技能、FAQ。
- **文档区（17 篇 × 2 语言）**：起步（是什么 / 安装与 harness 适配 / 模型与预算）、核心（`/poteto-mode` 与 22 个 playbook）、按场景分组的 5 篇技能详解、24 条原则、实战（配方与避坑 / 过夜运行 / 多阶段计划）、交互速查。
- **交互速查**：
  1. **场景选技能**（`ScenarioSkillPicker`）：`/poteto-help` 路由表的交互版，36 个场景 + 8 条排错对照；
  2. **安装命令生成器**（`HarnessInstallGenerator`）：Cursor、Claude Code、Codex、Antigravity、Hermes Agent、OpenCode、Pi、其他 harness 的安装命令、调用写法与模型设置路径；
  3. **`/setup-pstack` 预算可视化**（`SetupBudgetSimulator`）：`large` / `medium` / `small` 三档预算 × Cursor / Claude Code / 其他 harness 三种文件格式，实时预览、复制与下载 `pstack-models.md`（Cursor 为 `.mdc`）；
  4. **全量技能目录**（`SkillsCatalogExplorer`）：60 个技能，可搜索、按分组筛选、只看可单独安装；
  5. **Playbook 速查**（`PlaybookCheatsheet`）：22 个 playbook 的触发方式与完整步骤。
- **搜索**：Fumadocs 静态 Orama 索引（`/api/search.json`），`⌘K` 打开。

## 技术栈

Next.js 16 + Fumadocs 16 + React 19 + Tailwind CSS v4，纯静态导出（`output: 'export'`、`trailingSlash: true`、`images.unoptimized`），部署在 Cloudflare Pages。

## 本地开发

要求 Node.js 24+。

```bash
npm install
npm run dev
# 打开 http://localhost:3000/zh/ 或 http://localhost:3000/en/
```

## 构建与校验

```bash
npx fumadocs-mdx && npx tsc --noEmit && npm run build
# 静态产物输出到 out/
```

## 部署到 Cloudflare Pages

项目名 `how-to-use-pstack`，目标地址 <https://how-to-use-pstack.pages.dev>。

- **Framework preset**: `Next.js (Static HTML Export)` / None
- **Build command**: `npm run build`
- **Build output directory**: `out`
- **Environment variable**: `NODE_VERSION=24`（`NEXT_PUBLIC_BASE_PATH` 留空）
- 缓存与安全响应头见 [`public/_headers`](./public/_headers)；不要配置 SPA 通配 `_redirects`。

也可以直接上传本地构建产物：

```bash
npm run build
npx wrangler pages deploy out --project-name how-to-use-pstack
```

## 目录结构

```text
content/docs/                 中英双语 MDX（*.zh.mdx / *.en.mdx）与侧栏 meta.*.json
  getting-started/            是什么 · 安装与 harness 适配 · 模型与预算
  core/                       /poteto-mode 与 22 个 playbook
  skills/                     理解与表达 · 设计与规划 · 实现与清理 · 验证与评审 · 复盘与改进
  principles/                 24 条原则
  practice/                   配方与避坑 · 过夜运行 · 多阶段计划
  reference/                  场景选技能 · 全量技能目录 · Playbook 速查
src/data/                     技能、playbook、场景、harness、模型预算、FAQ 数据（文档与交互工具同源）
src/components/interactive/   三个交互组件 + 技能目录 + playbook 速查
src/components/landing/       落地页导航、主图拼贴、FAQ
src/components/mdx/           文档内技能速览卡、原则网格
src/app/[lang]/               落地页与 Fumadocs 文档路由
src/app/api/search.json/      静态搜索索引
```

## 内容同步

内容以 [backnotprop/pstack](https://github.com/backnotprop/pstack) 为准，当前同步提交 `d15665c`（2026-12-28）。源仓库更新后，对照 `docs/guide/*`、`docs/harness/*`、`skills/*/SKILL.md` 与 `skills/poteto-mode/playbooks/*` 更新 `content/docs/` 与 `src/data/` 即可；页面底部与每张技能卡都保留了源文件链接。

## 开源协议 / License

[MIT License](./LICENSE) © 2026 uniqueann
