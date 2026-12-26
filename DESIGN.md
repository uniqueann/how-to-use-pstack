# Design System · How to Use pstack

> 站点由「暖纸拼贴 + 彩色技能卡片」的视觉世界驱动：首页是 Persuade 表面（大标题、色场、拼贴主图），文档区是 Read 表面（同一套暖纸底色与彩色标签，收敛为高可读排版）。设计参考 mira.pro。

## Tokens

### Color（浅色为默认，`.dark` 为暖炭深色模式）

| Token | Light | Dark | 用途 |
| --- | --- | --- | --- |
| `--ps-paper` / `--color-fd-background` | `#F8F6F2` | `#161513` | 页面底色（暖米白 / 暖炭） |
| `--ps-ink` / `--color-fd-foreground` | `#1B1B1B` | `#F3EFE7` | 正文与标题 |
| `--ps-card` / `--color-fd-card` | `#FFFFFF` | `#1D1B18` | 卡片、弹出层 |
| `--ps-muted` / `--color-fd-muted` | `#EFEAE1` | `#23211D` | 弱底色、输入框底 |
| `--color-fd-muted-foreground` | `#5C5852` | `#B7B1A5` | 次级文字（对底色 ≥ 4.5:1） |
| `--color-fd-border` | `rgba(27,27,27,.12)` | `rgba(243,239,231,.13)` | 细描边 |
| `--ps-blue` | `#2A58C0` | `#7A9BF5` | 主色：链接、主按钮、入口分类 |
| `--ps-coral` | `#EC6A52` | `#FF9782` | 验证与评审分类、强调 |
| `--ps-yellow` | `#F4B63F` | `#F6C862` | 高亮下划线、设计与实现暖色、seal |
| `--ps-purple` | `#7C5CE0` | `#A58FF5` | 设计与规划分类 |
| `--ps-green` | `#35A374` | `#5BC495` | 理解与表达分类、验证通过 |
| `--ps-pink` | `#EC6FA7` | `#F591BF` | 复盘与改进分类 |

**色场规则**：蓝 / 绿 / 紫用白字；黄 / 珊瑚 / 粉用近黑字（`#1B1B1B`）；深色模式保持相同分类色，通过 `TONE_TAG`（浅底 tint + 高对比文字）和 `TONE_SOLID`（整块色场）两套工具类在 `src/data/tone.ts` 统一定义。选区颜色为黄色底 + 墨黑字，暗色为紫色底 + 白字。

### Typography

- `--font-display` / `.ps-display` / `.ps-title`：**Bricolage Grotesque**（700–800，tracking -0.032em，line-height 1.04），中文回退 PingFang SC / Noto Sans SC / Microsoft YaHei。
- `--font-sans`：**Geist** + 中文系统字体栈，正文 15–16px、行高 1.7。
- `--font-mono`：**JetBrains Mono**，用于命令、路径、prompt 与 `pstack-models.md` 预览；`tabular-nums` 由字体默认提供。
- 首页大标题 `clamp(2.55rem, 7.2vw, 4.5rem)`；文档页标题走 Fumadocs 默认 2–2.25rem 节奏；正文测量宽度约 65–75ch。
- 不用渐变文字；强调靠字重、字号与黄色手绘下划线（`.ps-underline`）。

### Spacing / Radius / Depth

- 首页区块垂直留白 `py-16 sm:py-20`，容器 `max-w-6xl`；卡片圆角 `rounded-3xl`（色场大卡）/ `rounded-2xl`（交互面板、内层卡）；标签、按钮、输入用 `rounded-lg` / `rounded-xl` / 胶囊。
- 深度只声明一次：`ps-card` 用 1px 描边 + 宽而柔的落影（无硬偏移阴影）；`ps-lift` 悬停上移 3px 并加深落影；深色模式降低落影不透明度。
- 拼贴主图的卡片与印章使用 `drop-shadow` / 柔落影，配合 `rotate(-3deg…3deg)` 与虚线「缝线」装饰。

### Motion

- 唯一编排的入场：`.ps-rise`（620ms，`cubic-bezier(.16,1,.3,1)`，错峰 90ms）用于首页拼贴卡片；默认可见，动画只是增强。
- 交互反馈：`.ps-press` 按下位移 + 轻微缩放；`.ps-lift` 悬停抬升；跑马灯带 36s 线性循环，悬停暂停；`prefers-reduced-motion` 下全部降为 0.01ms。

## Components

| 组件 | 文件 | 角色 |
| --- | --- | --- |
| `LandingNavbar` | `src/components/landing/landing-navbar.tsx` | 首页吸顶导航：锚点区块、搜索（⌘K）、中 / EN 切换、主题切换、GitHub、开始按钮；移动端折叠菜单 |
| `HeroCollage` | `src/components/landing/hero-collage.tsx` | 四张技能拼贴卡（`/poteto-mode`、`/architect`、`/prove-it-works`、`/interrogate`）+ 扇贝印章 + 缝线路径；纯 HTML/CSS + 几何 SVG，文案即真实功能 |
| `FaqAccordion` | `src/components/landing/faq-accordion.tsx` | 两栏原生 `<details>` FAQ，首项默认展开 |
| `CopyButton` / `CopyBlock` | `src/components/copy-button.tsx` / `copy-block.tsx` | 一键复制（`navigator.clipboard` + `execCommand` 回退），带「已复制」状态与 aria-label；三种色调 paper / ink / blue |
| `HarnessInstallGenerator` | `src/components/interactive/harness-install-generator.tsx` | 8 个 harness × 安装方式 → 命令、调用写法、模型设置路径、适配说明链接 |
| `SetupBudgetSimulator` | `src/components/interactive/setup-budget-simulator.tsx` | 3 档预算 × 3 种文件视图（Cursor `.mdc` / Claude Code `.md` / 其他 harness）→ 9 个角色档位卡 + 实时文件预览、复制、下载 |
| `ScenarioSkillPicker` | `src/components/interactive/scenario-skill-picker.tsx` | 36 个场景的路由选择器（`variant="landing"` 为 8 个精选场景，`full` 带搜索、分组、排错表）；推荐技能 + 可复制 prompt |
| `SkillsCatalogExplorer` | `src/components/interactive/skills-catalog-explorer.tsx` | 60 个技能目录：搜索、分组筛选、只看可单独安装（19） |
| `PlaybookCheatsheet` | `src/components/interactive/playbook-cheatsheet.tsx` | 22 个 playbook：搜索、分组筛选、`<details>` 展开步骤、源文件链接 |
| `SkillDetailList` | `src/components/mdx/skill-detail-list.tsx` | 文档里的技能速览卡（彩色标签、可单独使用徽标、示例 prompt、源链接） |
| `PrinciplesGrid` | `src/components/mdx/principles-grid.tsx` | 24 条原则按 5 组排布的卡片网格（规则 + 掌舵说法 + 源链接） |
| `DocMetaBar` | `src/components/doc-meta-bar.tsx` | 文档元信息：源仓库同步提交、更新日期、阅读时长、非官方徽标 |
| `StaticSearchDialog` | `src/components/search-dialog.tsx` | Fumadocs 静态 Orama 搜索（`/api/search.json`，中英双语） |

### 文档区（Read）

- Fumadocs `DocsLayout`：左侧分组导航（起步 / 核心 / 技能详解 / 原则库 / 实战 / 交互速查），右侧本页目录，`⌘K` 搜索，底部语言切换与主题切换。
- 正文 `DocsBody`：Callout 已改为「整圈描边 + 7% 同色调底」并隐藏左侧色条；表格在窄屏横向滚动；代码块由 Shiki 渲染，带复制按钮。
- 文档内嵌的交互组件统一加 `not-prose`，避免正文 `code` 样式污染预览块。
- 技能标签色：理解=绿、设计=紫、实现=黄、验证=珊瑚、复盘=粉、入口=蓝、原则=墨黑。

## Surfaces

- **首页** `/[lang]/` — Persuade：Hero（暖纸光晕 + 拼贴主图 + 一键安装）→ 蓝色跑马灯带 → 为什么 pstack（2+3 bento 色场）→ 四步上手（内嵌安装生成器、预算模拟器、prompt 拆解、验证 / 过夜 / 复盘三卡）→ 60 技能地图（7 张整色卡 + 交互速查卡）→ 场景选择器 → FAQ → 暖黑 Footer。
- **文档** `/[lang]/docs/**` — Read：17 篇 × 2 语言，暖米白底 + 白卡 + 彩色标签。
- **根入口** `/` — 简单语言跳转页（`navigator.language`，默认中文）。

## Accessibility

- 正文与次级文字对比度 ≥ 4.5:1，大标题 ≥ 3:1；色点始终伴随文字标签。
- 所有切换控件带 `aria-pressed`，输入框带可见或 `sr-only` 标签，FAQ / Playbook 使用原生 `<details>` 键盘可达。
- 全局 `:focus-visible` 2px 主色描边；主题、搜索、复制按钮带中文 aria-label。
- 支持 `prefers-reduced-motion`。
