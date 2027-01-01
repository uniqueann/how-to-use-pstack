import type { Tone } from './tone';

export interface InstallMethod {
  id: string;
  zhLabel: string;
  enLabel: string;
  zhDesc: string;
  enDesc: string;
  commands: string[];
  zhNote?: string;
  enNote?: string;
}

export interface Harness {
  id: string;
  name: string;
  tone: Tone;
  /** 调用技能时的写法，如 /poteto-mode、/pstack:poteto-mode、$poteto-mode */
  invoke: string;
  settingsPath: string;
  zhTagline: string;
  enTagline: string;
  zhNote: string;
  enNote: string;
  methods: InstallMethod[];
  adapterDoc?: string;
}

export const HARNESSES: Harness[] = [
  {
    id: 'cursor',
    name: 'Cursor',
    tone: 'ink',
    invoke: '/poteto-mode',
    settingsPath: '~/.cursor/rules/pstack-models.mdc',
    zhTagline: 'pstack 的原生环境',
    enTagline: 'pstack’s native home',
    zhNote:
      'Cursor 专属能力全部可用：Automations、Bugbot、云代理、内建 PR 工具、`/loop` 与 Custom Modes。`/setup-pstack` 写入带 `alwaysApply: true` 的 `~/.cursor/rules/pstack-models.mdc`，新会话自动加载。',
    enNote:
      'Every Cursor-only feature is available: Automations, Bugbot, cloud agents, the built-in PR tool, `/loop`, and Custom Modes. `/setup-pstack` writes `~/.cursor/rules/pstack-models.mdc` with `alwaysApply: true`, loaded by new sessions.',
    methods: [
      {
        id: 'plugin',
        zhLabel: '聊天内安装插件（推荐）',
        enLabel: 'Install as a plugin (recommended)',
        zhDesc: '在 Cursor 聊天里发一条命令，确认插件已安装即可。技能保持原名，如 `/poteto-mode`。',
        enDesc: 'Send one command in a Cursor chat and confirm the plugin is installed. Skills keep their plain names, such as `/poteto-mode`.',
        commands: ['/add-plugin pstack'],
      },
      {
        id: 'skills-cli',
        zhLabel: 'skills CLI 安装',
        enLabel: 'Install with the skills CLI',
        zhDesc: 'skills CLI 会列出全部 60 个技能供搜索勾选，再选择要装进去的 agent。',
        enDesc: 'The skills CLI lists all 60 skills to search and pick, then asks which agents to install them into.',
        commands: ['npx skills add backnotprop/pstack'],
      },
    ],
  },
  {
    id: 'claude-code',
    name: 'Claude Code',
    tone: 'coral',
    invoke: '/pstack:poteto-mode',
    settingsPath: '~/.claude/rules/pstack-models.md',
    zhTagline: '插件市场安装，命令带 pstack: 前缀',
    enTagline: 'Install from the plugin marketplace, prefix commands with pstack:',
    zhNote:
      'Claude Code 会给插件命令和 agent 加前缀：`/poteto-mode` 要写成 `/pstack:poteto-mode`，`poteto-agent` 是 `pstack:poteto-agent`。`~/.claude/rules/pstack-models.md` 会被每个新会话自动加载。Cursor 专属功能（Automations、Bugbot、云代理）会跳过，并在回复里写一行 `Skipped in Claude Code: …`。',
    enNote:
      'Claude Code prefixes plugin commands and agents: `/poteto-mode` becomes `/pstack:poteto-mode`, and `poteto-agent` is `pstack:poteto-agent`. `~/.claude/rules/pstack-models.md` loads into every new session. Cursor-only features (Automations, Bugbot, cloud agents) are skipped with a one-line `Skipped in Claude Code: …` note.',
    methods: [
      {
        id: 'plugin',
        zhLabel: '插件市场安装（推荐）',
        enLabel: 'Install from the plugin marketplace (recommended)',
        zhDesc: '先加 `cursor/plugins` 市场，再安装 `pstack@cursor-plugins`。',
        enDesc: 'Add the `cursor/plugins` marketplace, then install `pstack@cursor-plugins`.',
        commands: ['/plugin marketplace add cursor/plugins', '/plugin install pstack@cursor-plugins'],
        zhNote:
          '第三方市场默认关闭自动更新：在 `/plugin` 的 marketplaces 标签里选中 `cursor-plugins` 开启 auto-update，或手动运行 `claude plugin update pstack@cursor-plugins`。',
        enNote:
          'Auto-update is off for third-party marketplaces by default: open `/plugin` → marketplaces → `cursor-plugins` → enable auto-update, or run `claude plugin update pstack@cursor-plugins` by hand.',
      },
      {
        id: 'skills-cli',
        zhLabel: 'skills CLI（独立技能）',
        enLabel: 'skills CLI (standalone skills)',
        zhDesc: '装成独立技能，调用名不带 `pstack:` 前缀。',
        enDesc: 'Installs standalone skills without the `pstack:` prefix.',
        commands: ['npx skills add backnotprop/pstack'],
      },
    ],
    adapterDoc: 'claude-code',
  },
  {
    id: 'codex',
    name: 'Codex',
    tone: 'green',
    invoke: '$poteto-mode',
    settingsPath: '~/.agents/pstack-models.md',
    zhTagline: 'skills CLI 安装，用 $skill 显式调用',
    enTagline: 'Install with the skills CLI; invoke with $skill',
    zhNote:
      'Codex 会忽略 `disable-model-invocation: true`，镜像自带 `agents/openai.yaml` 告诉 Codex 同样的事：这些技能不进启动 prompt，用 `$skill` 仍可调用。模型设置写到 `~/.agents/pstack-models.md`，技能选模型时会读取它。',
    enNote:
      'Codex ignores `disable-model-invocation: true`, so the mirror ships `agents/openai.yaml` to tell Codex the same thing: these skills stay out of the startup prompt, and `$skill` still runs them. Model settings go to `~/.agents/pstack-models.md`, which pstack skills read when picking a model.',
    methods: [
      {
        id: 'skills-cli',
        zhLabel: 'skills CLI 安装',
        enLabel: 'Install with the skills CLI',
        zhDesc: '选技能、选 Codex 作为目标 agent。',
        enDesc: 'Pick the skills and select Codex as the target agent.',
        commands: ['npx skills add backnotprop/pstack'],
      },
    ],
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    tone: 'blue',
    invoke: '/pstack:poteto-mode',
    settingsPath: '~/.agents/pstack-models.md',
    zhTagline: '插件或独立技能二选一，避开内建 /swarm',
    enTagline: 'Plugin or standalone skills; avoids the built-in /swarm',
    zhNote:
      '`invoke_subagent` 只接受四个模型层级：`inherit`、`flash_lite`、`flash`、`pro`（不写 Cursor slug）。面板不会保证跨厂评委。`/loop` 对应 `schedule`；`AskQuestion` 对应 `ask_question`；`control-ui` 用内建 `browser` 子代理；待办清单用 `update_steps`（3–12 步）搭配 `update_focus` 在多步工具或后台子代理运行时显示实时状态（不足 3 条或多于 12 条时留在回复里按阶段更新）。`comment-sicko` 在插件安装下由 Antigravity 以只读方式加载（无编辑或 shell 工具），`TypeName: "comment-sicko"` 删不了注释；始终用 `TypeName: "self"` 派生，并把 `<pstack>/skills/no-comments/references/comment-sicko.md` 原文贴进 prompt，再附上范围。详细映射见仓库 `docs/harness/antigravity.md`。',
    enNote:
      '`invoke_subagent` accepts only four model tiers: `inherit`, `flash_lite`, `flash`, `pro` (never write Cursor slugs). Panels don’t guarantee a cross-vendor judge. `/loop` maps to `schedule`, `AskQuestion` to `ask_question`, and `control-ui` to the built-in `browser` subagent. Todo lists use `update_steps` (3–12 steps) paired with `update_focus` for live status while multi-step tools or background subagents run (otherwise keep the checklist in your reply and update it at each phase). Antigravity loads `comment-sicko` as a read-only plugin agent (without edit or shell tools), so `TypeName: "comment-sicko"` cannot delete comments; always spawn `TypeName: "self"` with `<pstack>/skills/no-comments/references/comment-sicko.md` verbatim, then the scope. Full mapping: `docs/harness/antigravity.md`.',
    methods: [
      {
        id: 'plugin',
        zhLabel: '插件安装（推荐）',
        enLabel: 'Install as a plugin (recommended)',
        zhDesc: '在 `agy` 里安装为插件，技能写成 `/pstack:<name>`。插件还会注册内置技能、把 `comment-sicko` 加载为只读 agent（没有编辑或 shell 工具），并避开 Antigravity 内建的 `/swarm` 命令。',
        enDesc: 'Installs as a plugin in `agy`; skills are written `/pstack:<name>`. It registers bundled skills, loads `comment-sicko` as a read-only agent (without edit or shell tools), and avoids collision with Antigravity’s built-in `/swarm`.',
        commands: ['agy plugin install https://github.com/backnotprop/pstack'],
        zhNote:
          '也可以把仓库放进 `.agents/plugins/`（工作区）或 `~/.gemini/config/plugins/`（全局），Antigravity 直接读取根目录 `plugin.json`。',
        enNote:
          'You can also place the repo in `.agents/plugins/` (workspace) or `~/.gemini/config/plugins/` (global); Antigravity reads the root `plugin.json` directly.',
      },
      {
        id: 'skills-cli',
        zhLabel: '独立技能安装',
        enLabel: 'Install standalone skills',
        zhDesc: '装到 `.agents/skills/` 或 `~/.gemini/config/skills/`，技能写成 `/<name>`。',
        enDesc: 'Installs to `.agents/skills/` or `~/.gemini/config/skills/`; skills are written `/<name>`.',
        commands: ['npx skills add backnotprop/pstack'],
        zhNote:
          'Antigravity 自带 `/swarm` 命令。重名时直接读 `<pstack>/skills/swarm/SKILL.md`，或改用插件安装得到 `/pstack:swarm`。',
        enNote:
          'Antigravity ships its own `/swarm`. When it takes precedence, read `<pstack>/skills/swarm/SKILL.md` directly, or use the plugin install to get `/pstack:swarm`.',
      },
    ],
    adapterDoc: 'antigravity',
  },
  {
    id: 'hermes',
    name: 'Hermes Agent',
    tone: 'purple',
    invoke: 'use the **poteto-mode** skill',
    settingsPath: '~/.agents/pstack-models.md',
    zhTagline: '按需逐个安装，或从克隆加载整套',
    enTagline: 'Install one skill at a time, or load a clone',
    zhNote:
      'Hermes 没有技能 slash 命令，用「use the **<name>** skill」调用。它忽略 `disable-model-invocation: true`，所以只装你要的技能，其余用 `hermes skills config` 关掉，必要时调大 `skills.index_desc_limit`（默认 60）。默认一次运行最多 2 个子代理、并发 3 个，且不给子代理逐次指定模型；没有 `advanced-delegation` 插件时所有角色都跑父模型。详见 `docs/harness/hermes.md`。',
    enNote:
      'Hermes has no slash commands for skills; say “use the **<name>** skill”. It ignores `disable-model-invocation: true`, so install only the skills you want, turn the rest off with `hermes skills config`, and raise `skills.index_desc_limit` (default 60) if needed. One-shot runs cap children at 2 and concurrency at 3 by default, and there is no per-call model; without the `advanced-delegation` plugin every role runs on the parent model. Details: `docs/harness/hermes.md`.',
    methods: [
      {
        id: 'per-skill',
        zhLabel: '按需逐个安装（推荐）',
        enLabel: 'Install one skill at a time (recommended)',
        zhDesc: '把 `<name>` 换成具体技能名，一次装一个。',
        enDesc: 'Replace `<name>` with a skill name; one skill per command.',
        commands: ['hermes skills install backnotprop/pstack/<name>'],
      },
      {
        id: 'clone',
        zhLabel: '从克隆加载整套',
        enLabel: 'Load the whole repo from a clone',
        zhDesc: '克隆仓库后把它的 `skills/` 目录加到 `config.yaml` 的 `skills.external_dirs`，Hermes 就地加载每个技能。',
        enDesc: 'Clone the repo, add its `skills/` folder to `skills.external_dirs` in `config.yaml`, and Hermes loads every skill in place.',
        commands: ['git clone https://github.com/backnotprop/pstack.git'],
      },
    ],
    adapterDoc: 'hermes',
  },
  {
    id: 'opencode',
    name: 'OpenCode',
    tone: 'yellow',
    invoke: '/poteto-mode',
    settingsPath: '~/.agents/pstack-models.md',
    zhTagline: 'skills CLI 安装',
    enTagline: 'Install with the skills CLI',
    zhNote:
      '子代理工具是 `task`（`subagent_type: "general"`），结构化提问是 `question`；会话记录在 `~/.local/share/opencode/storage/`。模型设置写到 `~/.agents/pstack-models.md`。',
    enNote:
      'The subagent tool is `task` (`subagent_type: "general"`) and structured questions use `question`; transcripts live under `~/.local/share/opencode/storage/`. Model settings go to `~/.agents/pstack-models.md`.',
    methods: [
      {
        id: 'skills-cli',
        zhLabel: 'skills CLI 安装',
        enLabel: 'Install with the skills CLI',
        zhDesc: '选技能、选 OpenCode 作为目标 agent。',
        enDesc: 'Pick the skills and select OpenCode as the target agent.',
        commands: ['npx skills add backnotprop/pstack'],
      },
    ],
  },
  {
    id: 'pi',
    name: 'Pi',
    tone: 'pink',
    invoke: '/poteto-mode',
    settingsPath: '~/.agents/pstack-models.md',
    zhTagline: 'skills CLI 安装，按 Harness 段落映射',
    enTagline: 'Install with the skills CLI; follow the Harness mapping',
    zhNote:
      '装到 `.pi/skills/` 或 `~/.pi/agent/skills/`；会话记录在 `~/.pi/agent/sessions/`。Pi 没有内建 `/loop`，两次检查之间用带定时的 shell 命令等待；没有子代理工具时，各步骤按顺序自己做。',
    enNote:
      'Installs to `.pi/skills/` or `~/.pi/agent/skills/`; transcripts live under `~/.pi/agent/sessions/`. Pi has no built-in `/loop`, so wait between checks with a timed shell command; with no subagent tool, do delegated steps yourself in order.',
    methods: [
      {
        id: 'skills-cli',
        zhLabel: 'skills CLI 安装',
        enLabel: 'Install with the skills CLI',
        zhDesc: '选技能、选 Pi 作为目标 agent。',
        enDesc: 'Pick the skills and select Pi as the target agent.',
        commands: ['npx skills add backnotprop/pstack'],
      },
    ],
  },
  {
    id: 'other',
    name: '其他 Agent',
    tone: 'ink',
    invoke: '/<name> 或按 harness 规则',
    settingsPath: '~/.agents/pstack-models.md',
    zhTagline: '任何支持 Agent Skills 格式的 agent',
    enTagline: 'Any agent that supports the Agent Skills format',
    zhNote:
      'pstack 就是一组纯文本 Agent Skills（`skills/<name>/SKILL.md`）。任何支持 [agentskills.io](https://agentskills.io) 格式的 harness 都可以用 skills CLI 安装；遇到 Cursor 专属工具名时，按 `poteto-mode` 的 Harness 段落映射（或说明没有该工具并跳过），模型设置写到 `~/.agents/pstack-models.md`。',
    enNote:
      'pstack is a folder of plain Agent Skills (`skills/<name>/SKILL.md`). Any harness that supports the [agentskills.io](https://agentskills.io) format can install them with the skills CLI. Where Cursor-only tool names appear, follow the Harness section of `poteto-mode` (or say the tool is missing and skip it). Model settings go to `~/.agents/pstack-models.md`.',
    methods: [
      {
        id: 'skills-cli',
        zhLabel: 'skills CLI 安装',
        enLabel: 'Install with the skills CLI',
        zhDesc: '选择你的 agent；若列表里没有，按 agentskills.io 的目录结构手动放置技能文件夹。',
        enDesc: 'Select your agent; if it isn’t listed, place the skill folders by hand using the agentskills.io layout.',
        commands: ['npx skills add backnotprop/pstack'],
      },
    ],
  },
];
