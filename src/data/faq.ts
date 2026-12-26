export interface FaqItem {
  id: string;
  zhQ: string;
  enQ: string;
  zhA: string;
  enA: string;
  doc?: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'what-is',
    zhQ: 'pstack 是什么？和 Cursor 什么关系？',
    enQ: 'What is pstack, and how does it relate to Cursor?',
    zhA: 'pstack 是 Poteto 在 Cursor 团队日常使用的工程技能集：60 个纯文本 Agent Skills（36 个功能技能 + 24 条原则）和 22 个 playbook。backnotprop/pstack 是 cursor/plugins/pstack 的独立同步镜像，MIT 协议；本站是社区维护的非官方教程，与作者无隶属关系。',
    enA: 'pstack is Poteto’s engineering skill set used daily at Cursor: 60 plain-text Agent Skills (36 functional skills plus 24 principles) and 22 playbooks. backnotprop/pstack is a standalone mirror of cursor/plugins/pstack, MIT licensed. This site is an unofficial community guide, not affiliated with the author.',
    doc: 'getting-started/what-is-pstack',
  },
  {
    id: 'need-cursor',
    zhQ: '必须用 Cursor 吗？我在用 Claude Code / Codex / Antigravity…',
    enQ: 'Do I need Cursor? I use Claude Code, Codex, Antigravity…',
    zhA: '不必须。npx skills add backnotprop/pstack 可装进 Claude Code、Codex、Pi、Cursor、OpenCode、Antigravity、Hermes Agent 及其他支持 Agent Skills 的 harness。Claude Code、Antigravity、Hermes 还有各自的插件 / 安装方式；Cursor 专属功能（Automations、Bugbot、云代理等）在别处会跳过并注明。',
    enA: 'No. npx skills add backnotprop/pstack installs into Claude Code, Codex, Pi, Cursor, OpenCode, Antigravity, Hermes Agent, and other Agent Skills harnesses. Claude Code, Antigravity, and Hermes have their own plugin or install routes; Cursor-only features (Automations, Bugbot, cloud agents) are skipped with a note elsewhere.',
    doc: 'getting-started/install-and-harness',
  },
  {
    id: 'cost',
    zhQ: 'pstack 会花更多 token 吗？',
    enQ: 'Does pstack spend more tokens?',
    zhA: '会：它会把工作委派给子代理，并在评审与竞技场里跑多模型面板。想省 token 可以重跑 /setup-pstack 选更小预算（medium / small）或更便宜的模型、把角色设为 auto / inherit-parent、缩短面板列表，或把 /poteto-mode 留给真正需要严谨的任务。',
    enA: 'Yes: it delegates to subagents and runs multi-model panels for review and arenas. To spend less, rerun /setup-pstack with a smaller budget or cheaper models, set roles to auto / inherit-parent, shorten panel lists, and save /poteto-mode for work that needs rigor.',
    doc: 'getting-started/setup-pstack',
  },
  {
    id: 'install-all',
    zhQ: '需要把 60 个技能全装上吗？',
    enQ: 'Do I need all 60 skills installed?',
    zhA: '只用单个技能时，19 个技能可以独立工作（如 /how、/unslop、/arena、/interrogate、/statechart）；/poteto-mode 依赖全部 principle-* 与大多数其他技能。源 README 提供了「技能 → 还要装什么」的依赖表，/poteto-help 会告诉你怎么选。',
    enA: 'If you only want individual skills, 19 work alone (such as /how, /unslop, /arena, /interrogate, /statechart). /poteto-mode needs every principle-* and most other skills. The source README lists which skills call others, and /poteto-help helps you pick.',
    doc: 'getting-started/install-and-harness',
  },
  {
    id: 'diff-prompt',
    zhQ: '它和直接发一条普通 prompt 有什么区别？',
    enQ: 'How is it different from sending a normal prompt?',
    zhA: '普通 prompt 你自己就是总调度：要记得先复现、先读懂、别乱重构、要验证。pstack 把这些工程纪律写进 playbook 与原则：你说清「目标 + 能通过或失败的验收标准」，/poteto-mode 选出 playbook、抄步骤进待办、在对应步骤调用专门技能，并按需让多模型评审。',
    enA: 'With a normal prompt you are the orchestrator: remembering to repro first, understand before editing, avoid over-building, and prove the result. pstack encodes that discipline in playbooks and principles: you state the goal and a checkable finish condition, and /poteto-mode picks a playbook, copies its steps into the todo list, calls specialist skills at the right steps, and brings in multi-model review when needed.',
    doc: 'core/poteto-mode',
  },
  {
    id: 'mode-fades',
    zhQ: '为什么 /poteto-mode 过几条消息就不生效了？',
    enQ: 'Why did /poteto-mode stop applying after a few messages?',
    zhA: '按 Enter 启动只把技能附加到那一条消息。在 Cursor 里用 Option+Enter（Windows 是 Alt+Enter）从 / 菜单选择它，把它变成 Custom Mode，它会一直留在上下文里直到退出；在其他 harness 里，每个新任务开头再写一次 /poteto-mode（Claude Code 是 /pstack:poteto-mode）。',
    enA: 'Starting it with Enter attaches the skill to that one message. In Cursor, pick it from the / menu with Option+Enter (Alt+Enter on Windows) to make it a Custom Mode that stays in context until you exit. In other harnesses, start each new task with /poteto-mode (/pstack:poteto-mode in Claude Code).',
    doc: 'core/poteto-mode',
  },
  {
    id: 'model-not-working',
    zhQ: '跑完 /setup-pstack，为什么模型选择没生效？',
    enQ: 'I ran /setup-pstack, why didn’t my model choices apply?',
    zhA: '规则文件只对新会话生效。Cursor 与 Claude Code 会自动加载规则文件（~/.cursor/rules/pstack-models.mdc / ~/.claude/rules/pstack-models.md）；其他 harness 不自动加载，由 pstack 技能在读模型时查看 ~/.agents/pstack-models.md。另外在 Claude Code 与其他 harness 里要写工具能接受的值，例如 Claude Code 用 opus high 而不是 Cursor slug。',
    enA: 'The rule applies to new chats. Cursor and Claude Code load it automatically (~/.cursor/rules/pstack-models.mdc / ~/.claude/rules/pstack-models.md); other harnesses don’t load it on their own, so pstack skills read ~/.agents/pstack-models.md when picking a model. Outside Cursor, write values your tool accepts, such as opus high in Claude Code instead of a Cursor slug.',
    doc: 'getting-started/setup-pstack',
  },
  {
    id: 'not-in-pstack',
    zhQ: '为什么没有 /deslop、/loop 或 /create-skill？',
    enQ: 'Where are /deslop, /loop, or /create-skill?',
    zhA: '/deslop、control-cli、control-ui 属于另一个插件 cursor-team-kit；/loop 是 Cursor 和 Claude Code 的内建命令，Antigravity 用 schedule，都不是 pstack 技能；/create-skill 是 Cursor 的内建技能创作技能（其他环境用 Anthropic 的 skill-creator 或按 agentskills.io 格式）。pstack 里也没有 /orchestrate。',
    enA: '/deslop, control-cli, and control-ui ship in the cursor-team-kit plugin. /loop is a Cursor and Claude Code built-in (Antigravity uses schedule), not a pstack skill. /create-skill is Cursor’s built-in authoring skill (elsewhere use Anthropic’s skill-creator or the agentskills.io format). pstack also has no /orchestrate.',
    doc: 'getting-started/what-is-pstack',
  },
  {
    id: 'why-trust',
    zhQ: '为什么这个教程站可信？',
    enQ: 'Why trust this guide?',
    zhA: '本站内容直接整理自 backnotprop/pstack 的 10 章官方指南、README、docs/harness/* 与 60 个技能的 SKILL.md（页面底部标注同步的提交），并把来源链接放在每一处；交互工具（安装命令、预算预览、场景路由）由同一份数据驱动，可逐项对照源仓库核对。',
    enA: 'Everything here is compiled from the backnotprop/pstack guide’s 10 chapters, README, docs/harness/*, and the 60 SKILL.md files, with the synced commit noted on each page and links back to the source throughout. The interactive tools (install commands, budget preview, scenario router) are driven by the same data and can be checked against the source repo.',
    doc: 'index',
  },
];
