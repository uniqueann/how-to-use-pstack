import type { Tone } from './tone';

export type SkillFamily =
  | 'entry'
  | 'understand'
  | 'design'
  | 'build'
  | 'verify'
  | 'improve'
  | 'principles';

export interface FamilyInfo {
  id: SkillFamily;
  zh: string;
  en: string;
  zhBlurb: string;
  enBlurb: string;
  tone: Tone;
  /** 场景详解文档的 slug（相对 /docs/） */
  doc: string;
  /** 落地页展示用的示例命令 */
  samples: string[];
}

export interface Skill {
  /** 技能目录名，同时作为目录锚点 */
  id: string;
  /** 调用名（不含斜杠） */
  name: string;
  family: SkillFamily;
  zhTitle: string;
  enTitle: string;
  zhSummary: string;
  enSummary: string;
  /** 直接复制就能发的示例 prompt（对应使用方法） */
  zhExample?: string;
  enExample?: string;
  /** 原则库：用这个名字去「掌舵」的说法 */
  zhSteer?: string;
  enSteer?: string;
  /** 原则库分组 */
  principleGroup?: 'core' | 'architecture' | 'verification' | 'delegation' | 'meta';
  /** 场景详解文档 slug */
  doc: string;
  /** 不调用其他 pstack 技能，可单独安装 */
  standalone?: boolean;
  /** 会调用到的其他技能（源 README 的依赖表） */
  requires?: string[];
}

export const FAMILY_ORDER: SkillFamily[] = [
  'entry',
  'understand',
  'design',
  'build',
  'verify',
  'improve',
  'principles',
];

export const FAMILIES: Record<SkillFamily, FamilyInfo> = {
  entry: {
    id: 'entry',
    zh: '入口与配置',
    en: 'Entry & Setup',
    zhBlurb: '安装、模型预算与总调度入口。先认识这三件事，其他技能才转得起来。',
    enBlurb: 'Install, model budget, and the front door. Start with these three.',
    tone: 'blue',
    doc: 'core/poteto-mode',
    samples: ['poteto-mode', 'setup-pstack', 'poteto-help'],
  },
  understand: {
    id: 'understand',
    zh: '理解与表达',
    en: 'Understand & Explain',
    zhBlurb: '改代码前先看懂：机制、历史、复述、补课与大白话。',
    enBlurb: 'Know the code before editing: mechanics, history, restatement, catch-up.',
    tone: 'green',
    doc: 'skills/understand',
    samples: ['how', 'why', 'teach', 'recall'],
  },
  design: {
    id: 'design',
    zh: '设计与规划',
    en: 'Design & Plan',
    zhBlurb: '把问题想深、把形状定清、把方案并排比过再动手。',
    enBlurb: 'Sharpen the question, settle the shape, compare alternatives first.',
    tone: 'purple',
    doc: 'skills/design-and-plan',
    samples: ['architect', 'sharpen', 'reframe', 'figure-it-out'],
  },
  build: {
    id: 'build',
    zh: '实现与清理',
    en: 'Build & Clean',
    zhBlurb: '测试先行、类型纪律与去 AI 味、去多余注释的清理习惯。',
    enBlurb: 'Test-first, type discipline, and cleanup that keeps diffs reviewable.',
    tone: 'yellow',
    doc: 'skills/build-and-clean',
    samples: ['tdd', 'typescript-best-practices', 'unslop', 'no-comments'],
  },
  verify: {
    id: 'verify',
    zh: '验证与评审',
    en: 'Verify & Review',
    zhBlurb: '多模型对抗评审、并行验证、真实产物与数字体检。',
    enBlurb: 'Adversarial review, parallel checks, real-artifact proof, number vetting.',
    tone: 'coral',
    doc: 'skills/verify-and-review',
    samples: ['arena', 'interrogate', 'swarm', 'benchmark-checklist'],
  },
  improve: {
    id: 'improve',
    zh: '复盘与改进',
    en: 'Reflect & Improve',
    zhBlurb: '把一次任务的经验变成仓库里不再重犯的规则与决策记录。',
    enBlurb: 'Turn session lessons into repo-level checks and reviewable decision trails.',
    tone: 'pink',
    doc: 'skills/reflect-and-improve',
    samples: ['reflect', 'correct', 'automate-me', 'show-me-your-work'],
  },
  principles: {
    id: 'principles',
    zh: '原则库',
    en: 'Principles',
    zhBlurb: '每条只讲一条规则的单规则技能；用名字直接纠正 agent 的方向。',
    enBlurb: '24 one-rule skills you steer with by name.',
    tone: 'ink',
    doc: 'principles',
    samples: ['principle-prove-it-works', 'principle-fix-root-causes', 'principle-subtract-before-you-add'],
  },
};

const UNDERSTAND_DOC = 'skills/understand';
const DESIGN_DOC = 'skills/design-and-plan';
const BUILD_DOC = 'skills/build-and-clean';
const VERIFY_DOC = 'skills/verify-and-review';
const IMPROVE_DOC = 'skills/reflect-and-improve';

export const SKILLS: Skill[] = [
  // ───────────────────────── 入口与配置 ─────────────────────────
  {
    id: 'poteto-mode',
    name: 'poteto-mode',
    family: 'entry',
    doc: 'core/poteto-mode',
    zhTitle: '总调度与工程风格模式',
    enTitle: 'The front door & engineering mode',
    zhSummary:
      'pstack 的主入口：把任务匹配到 22 个 playbook 之一，把步骤抄进待办清单，再按步骤需要调用其他技能；同时定义回答风格、子代理纪律与 24 条原则的触发条件。',
    enSummary:
      'pstack’s front door: matches your task to one of 22 playbooks, copies its steps into the todo list, and calls the other skills as the steps need them.',
    zhExample: '/poteto-mode 重试后用户收到两条通知。先复现，再修复并验证。',
    enExample:
      '/poteto-mode users get two notifications after a retry. repro first, then fix and verify.',
    requires: ['全部 principle-* 与大多数其他技能'],
  },
  {
    id: 'setup-pstack',
    name: 'setup-pstack',
    family: 'entry',
    doc: 'getting-started/setup-pstack',
    zhTitle: '按角色配模型与推理预算',
    enTitle: 'Pick models per role & budget',
    zhSummary:
      '探测你当前可用的模型，询问推理预算（large / medium / small），按 9 个角色映射模型并写出始终生效的设置文件；还会顺手提议生成验证技能与形式化验证技能。',
    enSummary:
      'Detects available models, asks for a reasoning budget, maps a model to each of 9 roles, and writes an always-applied rule. Offers verification-skill generation once.',
    zhExample: '/setup-pstack',
    enExample: '/setup-pstack',
  },
  {
    id: 'poteto-help',
    name: 'poteto-help',
    family: 'entry',
    doc: 'reference/scenario-router',
    zhTitle: '帮你想清楚用哪个技能',
    enTitle: 'Route “which skill?” questions',
    zhSummary:
      '把「该用哪个技能 / playbook / 原则」「安装怎么弄」「跑歪了怎么办」映射到对应答案，交给你一条可以直接发送的 prompt 和来源链接；只回答，不启动工作。',
    enSummary:
      'Maps “which skill, playbook, or principle?”, setup questions, and broken runs to an answer plus a prompt you can send and a link to the source. It never starts the work.',
    zhExample: '/poteto-help which skill should i use to review this branch?',
    enExample: '/poteto-help which skill should i use to review this branch?',
    requires: ['你想请教的那个技能'],
  },

  // ───────────────────────── 理解与表达 ─────────────────────────
  {
    id: 'how',
    name: 'how',
    family: 'understand',
    doc: UNDERSTAND_DOC,
    standalone: true,
    zhTitle: '读懂现有代码怎么工作',
    enTitle: 'Explain how the code works now',
    zhSummary:
      '回答「X 是怎么工作的」、改代码前的代码走读，以及放置 / 归属 / 分层问题。启动一个只读子代理探索代码，再由它讲清子系统架构、运行时流程与关键类型。',
    enSummary:
      'Answers “how does X work”, pre-change walkthroughs, and placement/ownership/layering questions. One read-only subagent explores and explains architecture, runtime flow, and key types.',
    zhExample: '/how 我们现在怎么去重通知？查订阅者时有没有 N+1？',
    enExample: '/how do we dedupe notifications? is there an n+1 when we look up subscribers?',
  },
  {
    id: 'why',
    name: 'why',
    family: 'understand',
    doc: UNDERSTAND_DOC,
    standalone: true,
    zhTitle: '从历史记录里挖出为什么',
    enTitle: 'Dig up the reasons from the record',
    zhSummary:
      '从提交记录、PR 讨论等证据回答「为什么这样设计」「这个阈值哪来的」；把作者原话与 agent 自己的推断分开标注，也会直说记录里没有答案的部分。',
    enSummary:
      'Answers design rationale, regressions, postmortems, and data-backed thresholds from commits, PR discussions, and other sources. Marks inference as inference and says what the record doesn’t answer.',
    zhExample: '/why 重试上限为什么设成 5 次？当年的理由现在还成立吗？',
    enExample: '/why was the retry limit set to five? does the reason still hold?',
  },
  {
    id: 'teach',
    name: 'teach',
    family: 'understand',
    doc: UNDERSTAND_DOC,
    zhTitle: '把你真正教会',
    enTitle: 'Make you actually understand it',
    zhSummary:
      '先跑 how 与 why（小改动可能只跑一个），把发现揉成由浅入深、逐图推进的讲解；也用来让 agent 解释它自己为什么这样实现、权衡了什么。',
    enSummary:
      'Runs how and why (maybe just one for a small change) and weaves the findings into a plain explanation that builds up diagram by diagram. Works on the agent’s own choices too.',
    zhExample:
      '/teach me 这个 PR 怎么改重试。说服我它修的是根因而非症状。',
    enExample:
      '/teach me how this PR changes retries. convince me it fixes the cause and not the symptom.',
    requires: ['how', 'why'],
  },
  {
    id: 'recall',
    name: 'recall',
    family: 'understand',
    doc: UNDERSTAND_DOC,
    zhTitle: '找回你最近的工作上下文',
    enTitle: 'Rebuild your recent working context',
    zhSummary:
      '从你自己的聊天历史、实时状态与共享记录（报告、既往修复、事故）重建某个主题的来龙去脉，交回一份紧凑的当前状态简报；适合开工或续做前使用。',
    enSummary:
      'Reconstructs your recent context on a topic from your own chat history, live state, and the shared record, then hands back a tight current-state brief.',
    zhExample: '/recall 帮我补一下上周导出功能的进展',
    enExample: '/recall catch me up on the export work from last week',
  },
  {
    id: 'in-your-own-words',
    name: 'in-your-own-words',
    family: 'understand',
    doc: UNDERSTAND_DOC,
    zhTitle: '先复述目标，再动手',
    enTitle: 'Restate the goal before any work',
    zhSummary:
      '让 agent 用自己的话复述它认为你的目标是什么、想解决的问题是什么；不匹配会在复述里暴露，改一句话远比修错代码便宜。',
    enSummary:
      'Restates what the agent thinks your goals are and what problem you’re trying to solve. A misreading shows up before any code exists.',
    zhExample:
      '/in-your-own-words 读完这个帖子，复述你认为我想解决的问题，先不要改代码。',
    enExample:
      '/in-your-own-words read this thread. restate the underlying issue in your own words. don’t change any code yet.',
  },
  {
    id: 'ketchup',
    name: 'ketchup',
    family: 'understand',
    doc: UNDERSTAND_DOC,
    zhTitle: '补看这个会话的进展',
    enTitle: 'Catch up on this chat',
    zhSummary:
      '用大白话和小图示说明「上次你发言后这个会话变了什么」，并列出每一件等你拍板的事（选项、证据、风险），只读不改，让你看回复就能直接决定。',
    enSummary:
      'Tells you in plain words and small visuals what changed since your last message, then lists every call waiting on you with its pick, evidence, and risk. Read-only.',
    zhExample: '/ketchup',
    enExample: '/ketchup',
    requires: ['bro'],
  },
  {
    id: 'ketchup-video',
    name: 'ketchup-video',
    family: 'understand',
    doc: UNDERSTAND_DOC,
    zhTitle: '补看进展 · 字幕短视频版',
    enTitle: 'Catch up as a subtitled video',
    zhSummary:
      '像 /ketchup 一样补看，但把发生了什么做成一段带字幕的幻灯片短视频，等待你决定的事项以文字列在下方。',
    enSummary:
      'Like /ketchup, but shows what happened in a short subtitled video of slides, with the calls waiting on you listed as text under it.',
    zhExample: '/ketchup-video',
    enExample: '/ketchup-video',
    requires: ['ketchup', 'bro'],
  },
  {
    id: 'bro',
    name: 'bro',
    family: 'understand',
    doc: UNDERSTAND_DOC,
    standalone: true,
    zhTitle: '用人话再说一遍',
    enTitle: 'Say it again in plain words',
    zhSummary: '把上一条回复换成人话重说一遍：不要术语，更短，像一个真人跟另一个真人说话。',
    enSummary:
      'Restates the last message in plain human language, with no jargon, shorter, like one person talking to another.',
    zhExample: '/bro',
    enExample: '/bro',
  },

  // ───────────────────────── 设计与规划 ─────────────────────────
  {
    id: 'architect',
    name: 'architect',
    family: 'design',
    doc: DESIGN_DOC,
    zhTitle: '写代码前先定形状',
    enTitle: 'Settle shape before code',
    zhSummary:
      '先追踪改动触及的每个系统，再画两种不同的形状（类型、签名、模块边界），选「每份状态只有一个主人、每件事只有一种做法、调用方知道得最少」的那种；大型或有争议的设计会转入 /arena。',
    enSummary:
      'Traces every system the change touches, sketches two shapes with types, signatures, and module boundaries, then picks the one with one owner per state and least caller knowledge. Large designs hand off to arena.',
    zhExample: '/architect 写代码前先设计导入管线，我最在意调用方怎么用。',
    enExample:
      '/architect design the import pipeline before writing any code. i care most about how callers use it.',
    requires: ['arena'],
  },
  {
    id: 'sharpen',
    name: 'sharpen',
    family: 'design',
    doc: DESIGN_DOC,
    standalone: true,
    zhTitle: '把 prompt 想深再重写',
    enTitle: 'Make the task deeper, then rewrite it',
    zhSummary:
      '发 prompt 之前先把它磨深而不是变大：说出顶尖专家会补什么、从什么原始素材起步、用什么方法和工具、外部怎么验证对错，然后重写你的 prompt 交回；不做任务本身。',
    enSummary:
      'Says what a top professional would do that you didn’t ask for, the rawest material they’d start from, their methods and tools, and an outside check, then rewrites your prompt deeper but not bigger. Doesn’t do the task.',
    zhExample: '/sharpen 给新的计费服务写一份上手文档。',
    enExample: '/sharpen write the onboarding doc for the new billing service.',
  },
  {
    id: 'reframe',
    name: 'reframe',
    family: 'design',
    doc: DESIGN_DOC,
    standalone: true,
    zhTitle: '找到专业词，重写你的描述',
    enTitle: 'Find the expert words for it',
    zhSummary:
      '给出 8–12 个按影响力排序的专业术语，每个都对应你描述里的哪一部分、哪个真实项目用过（链接经核对）、以及它能让你向 agent 要求什么；还会从邻近领域借词，并说明类比在哪里失效。',
    enSummary:
      'Gives 8–12 expert terms ranked by how much each would change what you build, each with the part it names, a real project that uses it, and what it lets you ask an agent for. Also borrows terms from neighboring fields and says where each analogy breaks.',
    zhExample: '/reframe 设置页有些字段立即保存，有些要提交才保存，用户会丢编辑。',
    enExample:
      '/reframe the settings page saves some fields right away and others only on submit, and people lose edits.',
  },
  {
    id: 'figure-it-out',
    name: 'figure-it-out',
    family: 'design',
    doc: DESIGN_DOC,
    standalone: true,
    zhTitle: '为大型或无人值守工作设计 playbook',
    enTitle: 'Design an auditable playbook',
    zhSummary:
      '当没有更窄的 playbook 适配（大型迁移、多部分大改动、离开后由人审阅的工作）时，按任务规模匹配严谨度，设计并运行假设循环、记录每步决策，供事后审计。',
    enSummary:
      'Designs an auditable playbook when no narrower one fits: a large migration, an ambitious multi-part change, or work a human reviews after stepping away. Scales rigor, runs a hypothesis loop, and logs decisions.',
    zhExample:
      '/figure-it-out 把所有包迁到新的 store，每个都转换并合并完，我一天看两次。',
    enExample:
      '/figure-it-out migrate every package to the new store. own it until each one is converted and merged. i’ll check in twice a day.',
  },

  // ───────────────────────── 实现与清理 ─────────────────────────
  {
    id: 'tdd',
    name: 'tdd',
    family: 'build',
    doc: BUILD_DOC,
    standalone: true,
    zhTitle: '先写失败的测试',
    enTitle: 'Write the failing test first',
    zhSummary:
      '仅当用户明确要求 TDD / 回归测试，或 bug 有便宜的本地测试路径时使用：写一个因正确原因失败的最小测试，再修复，再重跑。测试路径不清晰、昂贵、集成重时明确说不用，改用最接近的可执行检查。',
    enSummary:
      'Used only when the user asks for TDD/a failing test, or the bug has a cheap local test path: write the smallest test that fails for the intended reason, fix, rerun. Skips when tests would be costly or brittle.',
    zhExample: '/tdd implement',
    enExample: '/tdd implement',
  },
  {
    id: 'typescript-best-practices',
    name: 'typescript-best-practices',
    family: 'build',
    doc: BUILD_DOC,
    standalone: true,
    zhTitle: 'TypeScript 规则随行',
    enTitle: 'TypeScript rules on call',
    zhSummary:
      '读写任何 .ts / .tsx 文件时套用的 TypeScript 规则：可辨识联合、边界处 unknown、穷尽变体、从 schema 派生类型等；不会自动加载，需要点名。',
    enSummary:
      'TypeScript rules for any .ts/.tsx work: discriminated unions, unknown at boundaries, exhaustive variants, types derived from schemas. Loads only when you name it.',
    zhExample: '/typescript-best-practices 审一下这次的类型改动',
    enExample: '/typescript-best-practices review the type changes in this diff',
  },
  {
    id: 'unslop',
    name: 'unslop',
    family: 'build',
    doc: BUILD_DOC,
    standalone: true,
    zhTitle: '去掉 AI 腔',
    enTitle: 'Cut the AI tells',
    zhSummary:
      '清除任何写作里的 AI 痕迹（PR 描述、提交信息、文档、回复都行），可以追加你的个人规则，比如「不要破折号」。',
    enSummary:
      'Cuts AI tells from any writing: PR descriptions, commit messages, docs, replies. Accepts extra rules such as “no emdashes”.',
    zhExample: '/unslop readme 的改动，不要 emdash',
    enExample: '/unslop the readme changes, no emdashes',
  },
  {
    id: 'technical-writing',
    name: 'technical-writing',
    family: 'build',
    doc: BUILD_DOC,
    zhTitle: '分层技术写作标准',
    enTitle: 'Layered technical-writing standard',
    zhSummary:
      '面向文档、RFC、README、PR 描述与提交信息：先定文档模式（教程 / how-to / 参考 / 解释），再按 Google 开发者风格、STE 指令规则与 Global English 逐句收紧，目标是疲惫工程师一遍读懂。',
    enSummary:
      'For docs, RFCs, readmes, PR descriptions, and commit messages: picks the document mode first (tutorial, how-to, reference, explanation), then tightens sentence by sentence to Google developer style, STE instruction rules, and Global English.',
    zhExample: '/technical-writing 审一下 readme 的改动',
    enExample: '/technical-writing review the readme changes',
    requires: ['unslop'],
  },
  {
    id: 'no-comments',
    name: 'no-comments',
    family: 'build',
    doc: BUILD_DOC,
    zhTitle: '让没写过这段代码的眼睛审注释',
    enTitle: 'Strip comments with fresh eyes',
    zhSummary:
      '启动只读审查者 Comment Sicko，按短小保留清单（许可证头、公共 API 文档注释、外部依赖强迫的行为等）清理注释；修掉接受的标记，并对「不要删，这是约束」的声明提出用类型、测试或 lint 编码。',
    enSummary:
      'Spawns Comment Sicko, a read-only reviewer with a short keep list (license headers, public API docs, constraints forced by external dependencies). Fixes accepted flags and offers to encode claimed constraints as types, tests, or lints.',
    zhExample: '/no-comments the diff',
    enExample: '/no-comments the diff',
  },
  {
    id: 'no-prose',
    name: 'no-prose',
    family: 'build',
    doc: BUILD_DOC,
    zhTitle: '审计给 agent 看的文字',
    enTitle: 'Audit agent-facing prose',
    zhSummary:
      '自上而下审计 AGENTS.md、CLAUDE.md、规则与技能里的非结构化文字：能被代码、类型、lint、测试强制执行的规则就编码，剩下的按三臂盲测消融删减，任何没达到预设线的文字删掉。',
    enSummary:
      'Audits unstructured agent-facing markdown (AGENTS.md, CLAUDE.md, rules, skills): encodes enforceable claims as code, types, lints, or tests, then prunes remaining text by blinded ablation.',
    zhExample: '/no-prose',
    enExample: '/no-prose',
    requires: ['poteto-mode', 'principle-encode-lessons-in-structure'],
  },
  {
    id: 'make-bot-ui',
    name: 'make-bot-ui',
    family: 'build',
    doc: BUILD_DOC,
    zhTitle: '做一个能唤醒 Bot 的小界面',
    enTitle: 'Build a UI that wakes a bot',
    zhSummary:
      '情境型技能：搭一个自定义页面 / 看板 / 按钮界面，让按钮通过 webhook 唤醒 Grok Bot；也覆盖「需要用户提供 webhook sender key」与「经 Tailscale 暴露页面」的情况。',
    enSummary:
      'Situational skill: builds a custom UI (page, dashboard, buttons) that wakes a Grok Bot over a webhook, including when the user must supply the webhook sender key or expose the page on Tailscale.',
    zhExample: '/make-bot-ui 做一个审阅队列页面，每次滑动按钮让 Bot 处理这一条',
    enExample: '/make-bot-ui a review queue page where each swipe asks the bot to act on that item',
  },

  // ───────────────────────── 验证与评审 ─────────────────────────
  {
    id: 'arena',
    name: 'arena',
    family: 'verify',
    doc: VERIFY_DOC,
    standalone: true,
    zhTitle: '同题多候选，融合最强部分',
    enTitle: 'Parallel candidates, graft the best',
    zhSummary:
      'N 个并行候选做同一个设计或代码 brief（各写各的 worktree / 目录），跨厂评委按 rubric 打分；协调者通读每个候选，选一个 base，把落选者的好点子嫁接进来并验证。',
    enSummary:
      'Spawns N parallel candidates on the same brief, each in its own worktree or directory. A cross-vendor judge scores against a rubric; the coordinator picks a base, grafts in the strongest parts of the losers, and verifies.',
    zhExample:
      '/arena 把我的 prompt 原样交给竞技场，我想对比他们的方案和你的。',
    enExample:
      '/arena take my prompt to the arena verbatim. i want to compare their proposals with yours.',
  },
  {
    id: 'swarm',
    name: 'swarm',
    family: 'verify',
    doc: VERIFY_DOC,
    standalone: true,
    zhTitle: '并行覆盖 / 切片 / 赛马',
    enTitle: 'Fan out slices or declared races',
    zhSummary:
      '扇出 N 个并行 worker 负责独立切片、覆盖矩阵、gauntlet 赛道或预先声明的赛马分支；每个 worker 有自己的范围与检查，汇报 PASS / ISSUES / BLOCKED，父代理等齐后交一份紧凑报告。',
    enSummary:
      'Fans out N workers across independent slices, coverage matrices, gauntlet lanes, or declared race arms. Each gets its own scope and check and reports PASS, ISSUES, or BLOCKED; the parent returns one compact report.',
    zhExample:
      '/swarm 按各自的 check.sh 检查 packages/ 下每个包，一包一个 worker，汇总一份报告。',
    enExample:
      '/swarm check every package under packages/ against its check.sh. one worker per package. one report.',
  },
  {
    id: 'interrogate',
    name: 'interrogate',
    family: 'verify',
    doc: VERIFY_DOC,
    standalone: true,
    zhTitle: '多模型对抗评审，只留能复现的发现',
    enTitle: 'Adversarial multi-model review',
    zhSummary:
      '把改动与意图交给配置的多个模型对手，各自在真实代码上运行去打破它；只有重跑能复现、且违背意图的发现才保留。报告列出每个已验证发现及其发现者，也列出对手丢弃了什么和原因；不应用任何改动。',
    enSummary:
      'Hands the change and intent to adversaries on configured models; each tries to break it with a run on the real code. A finding survives only when rerunning proves it. Reports verified findings, who found them, and what each dropped and why. Applies nothing.',
    zhExample:
      '/interrogate 整个分支，但挑剔一点。不要鸡蛋里挑骨头，除非是真 bug 或回归。',
    enExample:
      '/interrogate the whole branch, but skeptically. no nitpicks unless it’s an actual bug or regression.',
  },
  {
    id: 'blast-radius',
    name: 'blast-radius',
    family: 'verify',
    doc: VERIFY_DOC,
    standalone: true,
    zhTitle: '小 diff 可能炸到哪',
    enTitle: 'What could this small diff break?',
    zhSummary:
      '发布前找出改动可能在 diff 之外破坏的地方，并靠运行真实代码证明「让这次改动安全」的那一个事实，而不是写一篇论证。',
    enSummary:
      'Finds what a change could break somewhere else before it ships, beyond the diff, and proves the one fact that makes it safe by running real code instead of writing it up.',
    zhExample: '/blast-radius 这个导出函数签名改动会波及什么？',
    enExample: '/blast-radius what could changing this export signature break?',
    requires: ['arena', 'how', 'why', 'unslop'],
  },
  {
    id: 'create-verification-skill',
    name: 'create-verification-skill',
    family: 'verify',
    doc: VERIFY_DOC,
    zhTitle: '给项目生成「像用户一样驱动 App」的技能',
    enTitle: 'Generate a project verification skill',
    zhSummary:
      '访谈仓库而不是访谈你：弄清用户会碰什么、App 怎么本地启动、能用什么驱动（优先现有 harness，其次浏览器 / CDP、PTY 或 HTTP）、什么证据能证明行为。写出 .cursor/skills/verify-<app>/ 与功能地图，并在交付前完整证明一次。',
    enSummary:
      'Interviews the repository, not you: what a user touches, how the app launches, what can drive it (existing harness first, then browser/CDP, PTY, or plain HTTP), and what evidence proves behavior. Writes verify-<app>/ with a feature map and proves it once before handing over.',
    zhExample: '/create-verification-skill',
    enExample: '/create-verification-skill',
    requires: ['maintain-verification-skill'],
  },
  {
    id: 'maintain-verification-skill',
    name: 'maintain-verification-skill',
    family: 'verify',
    doc: VERIFY_DOC,
    zhTitle: '定期校准验证技能与功能地图',
    enTitle: 'Keep the verification skill honest',
    zhSummary:
      '每个功能一个只读源读者并行审计，再一次真实会话驱动每个已映射功能。结果只有三种：clean（无需改动）、changed（一份只限验证技能目录的修正 PR）、blocked（点名阻塞）。绝不改产品代码；若实跑抓到产品回归，直接报告。',
    enSummary:
      'One read-only source reader per feature in parallel, then one live pass driving every mapped feature. Ends clean, changed (one PR confined to the verification skill directory), or blocked. Never edits product code.',
    zhExample: '/maintain-verification-skill',
    enExample: '/maintain-verification-skill',
  },
  {
    id: 'create-formal-verification-skill',
    name: 'create-formal-verification-skill',
    family: 'verify',
    doc: VERIFY_DOC,
    zhTitle: '对测试难覆盖的性质做形式化验证',
    enTitle: 'Formally verify a property tests rarely reach',
    zhSummary:
      '从代码里挑一个出错代价高、测试又难覆盖的性质（并发、重试、状态机、解析器、unsafe 代码），选择最合适的工具：事件乱序适合 TLA+ 模型检查，代码在所有输入下的行为适合跑在代码上的验证器，任意规模必成立的性质可能需要证明。先展示该性质在坏变体上失败。',
    enSummary:
      'Picks a costly-to-break property that tests rarely reach (concurrency, retries, state machines, parsers, unsafe code) and the tool that fits: TLA+ model checking for bad orderings, a verifier over the code for all inputs, or a proof for all sizes. Shows the property failing on a broken variant first.',
    zhExample:
      '/create-formal-verification-skill 作业租约与重试逻辑。一个作业绝不能同时跑两次。',
    enExample:
      '/create-formal-verification-skill the job lease and retry logic. a job must never run twice at once.',
    requires: ['maintain-formal-verification-skill', 'statechart'],
  },
  {
    id: 'maintain-formal-verification-skill',
    name: 'maintain-formal-verification-skill',
    family: 'verify',
    doc: VERIFY_DOC,
    zhTitle: '代码变了，校准形式化验证',
    enTitle: 'Bring formal verification back in line',
    zhSummary:
      '找出触及被验证代码的提交，更新模型 / 骨架 / 性质以描述现在的代码，重跑，并判断每次失败是「验证漂移」还是「代码真有 bug」；还会证明每个更新后的检查依然能失败。',
    enSummary:
      'Finds commits that touched verified code, updates the model, harness, or properties to describe the code as it is now, reruns, and says whether each failure is drift in the verification or a bug in the code.',
    zhExample: '/maintain-formal-verification-skill',
    enExample: '/maintain-formal-verification-skill',
  },
  {
    id: 'statechart',
    name: 'statechart',
    family: 'verify',
    doc: VERIFY_DOC,
    standalone: true,
    zhTitle: '把模型检查或证明画成 Mermaid',
    enTitle: 'Draw models and proofs as Mermaid',
    zhSummary:
      '用 TLC 检查 TLA+ 模型，或用 Lean 4 检查证明并画成 Mermaid：TLA+ 给用户视角的状态图，标出破坏每条规则的状态与最短路径；Lean 4 生成通俗引理依赖图与证明树，标出未证明缺口、失败步骤、native 代码与自定义公理。',
    enSummary:
      'Checks a TLA+ model with TLC or a Lean 4 proof and draws it as Mermaid: shortest bug paths in the reader’s terms, or plain-English lemma graphs and proof trees flagging unproven gaps, failing steps, native code, and custom axioms.',
    zhExample: '/statechart 用户离线编辑一条笔记时看到什么',
    enExample: '/statechart what the user sees when they edit a note offline',
  },
  {
    id: 'benchmark-checklist',
    name: 'benchmark-checklist',
    family: 'verify',
    doc: VERIFY_DOC,
    standalone: true,
    zhTitle: '上报数字前的 7 问体检',
    enTitle: 'Vet a measured number with 7 questions',
    zhSummary:
      '在汇报或依据一个性能数字（加速、回归、吞吐、延迟、评测结果）前，逐条用真实运行证据回答：限制因素、双方是否按生产调优、是否突破物理极限、有没有报错或错结果、交替运行的中位数与范围、端到端是否相关、计时区间内是否真的做了事。结论为更快 / 更慢 / 无可测差异 / 不确定。',
    enSummary:
      'Before you report or act on a number, answer seven questions with evidence from a run: limiter, tuning, physical limits, errors, repeatability, end-to-end relevance, and whether the work happened inside the timed region. Verdict: faster, slower, no measurable difference, or inconclusive.',
    zhExample: '/benchmark-checklist 进 PR 前先体检这个 40% 加速',
    enExample: '/benchmark-checklist vet this 40% speedup before it goes in the pr',
  },

  // ───────────────────────── 复盘与改进 ─────────────────────────
  {
    id: 'reflect',
    name: 'reflect',
    family: 'improve',
    doc: IMPROVE_DOC,
    standalone: true,
    zhTitle: '把这次会话的教训落成技能修改',
    enTitle: 'Turn a session’s lessons into skill edits',
    zhSummary:
      '读取本次会话记录，只保留会改变未来 agent 决策的经验，把每条落到一个现有技能的具体修改上，分成 Accepted / Rejected / Backlog，等你批准才会改技能。',
    enSummary:
      'Reads the transcript, keeps only lessons that would change a future agent’s decision, and routes each to a concrete edit on an existing skill as Accepted, Rejected, or Backlog. Waits for approval before changing anything.',
    zhExample:
      '/reflect 这次拖太久了。把学到的记下来，别让下一次重蹈覆辙。',
    enExample:
      '/reflect that took way too long. capture what we learned so the next run doesn’t repeat it.',
  },
  {
    id: 'correct',
    name: 'correct',
    family: 'improve',
    doc: IMPROVE_DOC,
    standalone: true,
    zhTitle: '让同一类错误不再可能',
    enTitle: 'Make recurring mistakes impossible',
    zhSummary:
      '从提交、回滚、评审意见里找出反复出现的错误并分类（同一类至少出现两次），按「架构 → 类型 → 点名修法的 lint → 测试 → 文档」的顺序逐个修，每个新检查都必须在真实历史错误上证明会失败；并在 agent 指令文件里维护规则—执行方式对照表。',
    enSummary:
      'Finds repeated mistake classes in commits, reverts, and review comments (a class counts at twice), fixes them at the highest level that holds: architecture, types, a lint that names the fix, a test, docs last. Proves each new check fails on a real past mistake.',
    zhExample:
      '/correct agent 总是直接调用数据库客户端，而不是走 repository 层',
    enExample:
      '/correct agents keep calling the database client directly instead of going through the repository layer',
  },
  {
    id: 'automate-me',
    name: 'automate-me',
    family: 'improve',
    doc: IMPROVE_DOC,
    standalone: true,
    zhTitle: '从你的历史习惯生成个人 mode 技能',
    enTitle: 'Turn your habits into a personal mode',
    zhSummary:
      '从当前工作区最近的会话记录里挖掘你在回复、委派、验证、代码、写作与流程上的重复偏好，问你哪些是真正的你，然后起草 .cursor/skills/<name>-mode/SKILL.md，过一遍 /unslop 并从 worktree 开 PR；再跑一次只挖上次更新之后的记录。',
    enSummary:
      'Mines recent transcripts in the active workspace for repeated preferences across replies, delegation, verification, code, prose, and process, asks which patterns are really you, drafts <name>-mode/SKILL.md, runs unslop, and opens a PR from a worktree.',
    zhExample: '/automate-me',
    enExample: '/automate-me',
  },
  {
    id: 'show-me-your-work',
    name: 'show-me-your-work',
    family: 'improve',
    doc: IMPROVE_DOC,
    standalone: true,
    zhTitle: '长任务的决策记录',
    enTitle: 'Keep a reviewable decision trail',
    zhSummary:
      '为长时或无人值守工作维护可审计的 TSV 决策记录（decisions.tsv 或 .audit/<task-slug>.tsv）：每次决策一行，记录时间、阶段、决定、原因、证据指针与结果；默认只留本地，需要审阅者信任结果时再提交。交付总结前会另起不同模型家族的审阅者读记录并列出「最值得你细看」的部分。',
    enSummary:
      'Keeps a reviewable decision TSV (decisions.tsv or .audit/<task-slug>.tsv), one row per decision with time, phase, decision, reason, evidence pointer, and result. Local by default; commit it when a reviewer needs the trail. Ends with an Attention section from a cross-family reviewer.',
    zhExample: '/show-me-your-work 帮我回顾昨晚你都做了什么',
    enExample: '/show-me-your-work catch me up on what you did last night',
  },

  // ───────────────────────── 24 条原则 ─────────────────────────
  {
    id: 'principle-laziness-protocol',
    name: 'principle-laziness-protocol',
    family: 'principles',
    principleGroup: 'core',
    doc: 'principles',
    zhTitle: '懒惰协议',
    enTitle: 'Laziness Protocol',
    zhSummary: '重构、评估 diff 大小或忍不住想加抽象、分层、信号透传时：偏向删除与解决问题的最小改动。',
    enSummary: 'Bias toward deletion and the smallest change that solves the problem when refactoring, sizing a diff, or tempted to add abstractions.',
    zhSteer: '用懒惰协议：先删能删的，只留解决问题的最小改动。',
    enSteer: 'apply the laziness protocol: delete what you can, keep the smallest change that solves it.',
  },
  {
    id: 'principle-foundational-thinking',
    name: 'principle-foundational-thinking',
    family: 'principles',
    principleGroup: 'core',
    doc: 'principles',
    zhTitle: '地基思维',
    enTitle: 'Foundational Thinking',
    zhSummary: '写逻辑之前先定核心类型与数据结构、排清脚手架与功能的先后、想清并发者共享什么。',
    enSummary: 'Before writing logic, choose core types and data structures, sequence scaffold-vs-feature work, and ask what concurrent actors share.',
    zhSteer: '先做地基思考：把核心数据结构定对，后面的代码自然清楚。',
    enSteer: 'use foundational thinking: get the core data structures right first.',
  },
  {
    id: 'principle-redesign-from-first-principles',
    name: 'principle-redesign-from-first-principles',
    family: 'principles',
    principleGroup: 'core',
    doc: 'principles',
    zhTitle: '从第一性原理重设计',
    enTitle: 'Redesign from First Principles',
    zhSummary: '整合新需求时，假设它一开始就在那样设计，整体重设计而不是继续打补丁。',
    enSummary: 'When integrating a new requirement into an existing design, redesign as if it had been there from day one.',
    zhSteer: '按第一性原理重设计：假设这个需求一开始就在。',
    enSteer: 'redesign from first principles: as if this requirement had been there from day one.',
  },
  {
    id: 'principle-attack-the-premise',
    name: 'principle-attack-the-premise',
    family: 'principles',
    principleGroup: 'core',
    doc: 'principles',
    zhTitle: '攻击前提',
    enTitle: 'Attack the Premise',
    zhSummary: '两个或更多基于同一前提的修复都栽在同一道检查上时，写下那个前提并直接验证它，再写下一个修复。',
    enSummary: 'When two or more fixes share a premise and failed the same gate, write the premise down and test it directly before another fix.',
    zhSteer: '攻击前提：两次修复都栽了，说明共享的前提可能就错了。',
    enSteer: 'attack the premise: two fixes sharing a premise failed the same gate.',
  },
  {
    id: 'principle-subtract-before-you-add',
    name: 'principle-subtract-before-you-add',
    family: 'principles',
    principleGroup: 'core',
    doc: 'principles',
    zhTitle: '先减后加',
    enTitle: 'Subtract Before You Add',
    zhSummary: '在添加、重构或重写之前，先删死代码、冗余校验与残留引用，在更简单的基础上再建。',
    enSummary: 'Before an addition, refactor, or rewrite, remove dead code, redundant validators, and stub references first.',
    zhSteer: '先减后加：把废弃的适配器删掉，再设计剩下的。',
    enSteer: 'subtract before you add: delete the obsolete pieces first, then design what’s left.',
  },
  {
    id: 'principle-minimize-reader-load',
    name: 'principle-minimize-reader-load',
    family: 'principles',
    principleGroup: 'core',
    doc: 'principles',
    zhTitle: '最小化读者负担',
    enTitle: 'Minimize Reader Load',
    zhSummary: '审视难追踪的代码：数清从问题到答案之间的层数与读者要记的隐藏状态，折叠单调用者包装、缩小可变作用域。',
    enSummary: 'For code that’s hard to trace, count layers and hidden state; collapse one-caller wrappers and shrink mutable scope.',
    zhSteer: '最小化读者负担：把这一层单调用者包装折叠掉。',
    enSteer: 'minimize reader load: collapse that one-caller wrapper.',
  },
  {
    id: 'principle-outcome-oriented-execution',
    name: 'principle-outcome-oriented-execution',
    family: 'principles',
    principleGroup: 'core',
    doc: 'principles',
    zhTitle: '结果导向执行',
    enTitle: 'Outcome-Oriented Execution',
    zhSummary: '有明确阶段边界的重写与迁移要直奔目标架构，不为平滑的中间态保留一次性兼容代码。',
    enSummary: 'During planned rewrites and migrations, converge on the target architecture instead of preserving throwaway compatibility states.',
    zhSteer: '结果导向执行：直奔目标架构，别为了中间态留一次性兼容层。',
    enSteer: 'outcome-oriented execution: converge on the target architecture, no throwaway compatibility.',
  },
  {
    id: 'principle-experience-first',
    name: 'principle-experience-first',
    family: 'principles',
    principleGroup: 'core',
    doc: 'principles',
    zhTitle: '体验优先',
    enTitle: 'Experience First',
    zhSummary: '遇到产品、UX 或功能范围的取舍时，选用户愉悦而非实现省事；宁可少而精，不要多而糙。',
    enSummary: 'On product, UX, or scope tradeoffs, choose user delight over implementation convenience; fewer polished features over more rough ones.',
    zhSteer: '体验优先：宁可少发几个功能，也要让留下的都打磨好。',
    enSteer: 'experience first: ship fewer polished features over more rough ones.',
  },
  {
    id: 'principle-exhaust-the-design-space',
    name: 'principle-exhaust-the-design-space',
    family: 'principles',
    principleGroup: 'core',
    doc: 'principles',
    zhTitle: '穷尽设计空间',
    enTitle: 'Exhaust the Design Space',
    zhSummary: '没有先例的新交互或架构决策：先做 2–3 个竞争原型并排比较，再决定。',
    enSummary: 'For a novel interaction or architectural decision with no precedent, build 2–3 competing prototypes and compare side by side before committing.',
    zhSteer: '穷尽设计空间：先并排做 3 个原型，再定方向。',
    enSteer: 'exhaust the design space: build 3 competing prototypes before committing.',
  },
  {
    id: 'principle-build-the-lever',
    name: 'principle-build-the-lever',
    family: 'principles',
    principleGroup: 'core',
    doc: 'principles',
    zhTitle: '造杠杆',
    enTitle: 'Build the Lever',
    zhSummary: '任何非平凡工作，造能完成或证明它的工具（codemod、脚本、生成器、技能），别纯靠手做；工具是审阅者能重跑的产物。',
    enSummary: 'For any non-trivial work, build the tool that does or proves it (codemod, script, generator, skill) instead of working by hand. The tool is the artifact a reviewer can rerun.',
    zhSteer: '造杠杆：写个脚本 / 生成器把这件事做了，让审阅者能重跑。',
    enSteer: 'build the lever: write the script or generator a reviewer can rerun.',
  },
  {
    id: 'principle-model-the-domain',
    name: 'principle-model-the-domain',
    family: 'principles',
    principleGroup: 'architecture',
    doc: 'principles',
    zhTitle: '领域建模',
    enTitle: 'Model the Domain',
    zhSummary: '写有状态逻辑或代码到处都是分支、跨文件重复同一形状假设时：把规则编码进结构（状态机、类型模型、表 / 注册表、reducer、边界、合适的集合）。',
    enSummary: 'When writing stateful logic, or code branches a lot or repeats a shape assumption across files, encode the domain in one structure (state machine, typed model, table/registry, reducer, boundary).',
    zhSteer: '做领域建模：用一个状态机 / 表收掉这些散落的条件分支。',
    enSteer: 'model the domain: replace these scattered conditionals with a typed model.',
  },
  {
    id: 'principle-boundary-discipline',
    name: 'principle-boundary-discipline',
    family: 'principles',
    principleGroup: 'architecture',
    doc: 'principles',
    zhTitle: '边界纪律',
    enTitle: 'Boundary Discipline',
    zhSummary: '接校验、错误处理与框架适配时：守卫集中在系统边界（CLI、配置、网络、外部 API），内部信任类型，业务逻辑保持纯函数。',
    enSummary: 'Concentrate guards at system boundaries (CLI, config, network, external APIs); trust internal types and keep business logic in pure functions.',
    zhSteer: '守边界纪律：校验只放系统边界，内部相信类型。',
    enSteer: 'boundary discipline: validate at system boundaries and trust internal types.',
  },
  {
    id: 'principle-type-system-discipline',
    name: 'principle-type-system-discipline',
    family: 'principles',
    principleGroup: 'architecture',
    doc: 'principles',
    zhTitle: '类型系统纪律',
    enTitle: 'Type System Discipline',
    zhSummary: '在静态类型语言里设计类型或审签名：让非法状态不可表示，给语义原语打品牌，边界处解析外部数据，穷尽变体，从权威 schema 派生类型。',
    enSummary: 'Make illegal states unrepresentable, brand semantic primitives, parse external data at boundaries, exhaust variants, and derive types from authoritative schemas.',
    zhSteer: '上类型系统纪律：让非法状态在类型层面不可表示。',
    enSteer: 'type system discipline: make illegal states unrepresentable.',
  },
  {
    id: 'principle-make-operations-idempotent',
    name: 'principle-make-operations-idempotent',
    family: 'principles',
    principleGroup: 'architecture',
    doc: 'principles',
    zhTitle: '让操作幂等',
    enTitle: 'Make Operations Idempotent',
    zhSummary: '设计会在崩溃、重启、重试中运行的命令、生命周期步骤或处理循环时：不管之前跑了一半什么状态，都收敛到同一终态。',
    enSummary: 'Design commands, lifecycle steps, or loops to converge to the same end state regardless of partial prior runs, crashes, and retries.',
    zhSteer: '把操作做成幂等的：重试多少次都收敛到同一个终态。',
    enSteer: 'make the operation idempotent: converge to the same end state on every retry.',
  },
  {
    id: 'principle-migrate-callers-then-delete-legacy-apis',
    name: 'principle-migrate-callers-then-delete-legacy-apis',
    family: 'principles',
    principleGroup: 'architecture',
    doc: 'principles',
    zhTitle: '迁调用方，再删旧 API',
    enTitle: 'Migrate Callers Then Delete Legacy APIs',
    zhSummary: '引入新内部 API 且旧调用方还在时：同一波迁移所有调用方并删除旧 API，不留兼容层。',
    enSummary: 'When introducing a new internal API while old callers exist, migrate every caller and delete the old API in the same wave instead of keeping compatibility layers.',
    zhSteer: '同波迁完调用方并删除旧 API，不留兼容层。',
    enSteer: 'migrate every caller and delete the legacy API in the same wave.',
  },
  {
    id: 'principle-separate-before-serializing-shared-state',
    name: 'principle-separate-before-serializing-shared-state',
    family: 'principles',
    principleGroup: 'architecture',
    doc: 'principles',
    zhTitle: '先分离，再考虑串行化',
    enTitle: 'Separate Before Serializing Shared State',
    zhSummary: '并发参与者可能写同一文件、分支、键或状态对象时：先消除共享；只有「单一写入者」是真实不变量时才用结构串行化。',
    enSummary: 'When concurrent actors might write the same file, branch, key, or state object, eliminate the sharing first; serialize structurally only when one shared writer is a real invariant.',
    zhSteer: '先分离再串行：给每次尝试各自 worktree，不要加锁。',
    enSteer: 'separate before serializing: give each attempt its own worktree, no locks.',
  },
  {
    id: 'principle-prove-it-works',
    name: 'principle-prove-it-works',
    family: 'principles',
    principleGroup: 'verification',
    doc: 'principles',
    zhTitle: '证明它有效',
    enTitle: 'Prove It Works',
    zhSummary: '完成任务后、宣布完成前：对真实产物验证（跑功能、读实际写进去的值、看 diff），而不是代理指标、自述或「能编译」。',
    enSummary: 'After completing a task and before declaring done, verify against the real artifact (run the feature, read the actual value, inspect the diff), not a proxy, self-report, or “it compiles”.',
    zhSteer: '用「证明它有效」：跑真实导入流程，给我看写进去的记录。',
    enSteer: 'apply prove it works: run the real import flow and show me the written records.',
  },
  {
    id: 'principle-fix-root-causes',
    name: 'principle-fix-root-causes',
    family: 'principles',
    principleGroup: 'verification',
    doc: 'principles',
    zhTitle: '修根因',
    enTitle: 'Fix Root Causes',
    zhSummary: '调试时把每个症状追到系统第一次出错的地方并在那里修；只有被守卫处理的状态本身合法时，守卫才算修复。',
    enSummary: 'Trace each symptom back to the first place the system went wrong and fix it there. A guard is a fix only when the state it handles is legitimate.',
    zhSteer: '修根因：追到第一次出错的地方，别在症状上加守卫。',
    enSteer: 'fix root causes: trace the symptom to the first place the system went wrong.',
  },
  {
    id: 'principle-sequence-verifiable-units',
    name: 'principle-sequence-verifiable-units',
    family: 'principles',
    principleGroup: 'verification',
    doc: 'principles',
    zhTitle: '切成可验证单元',
    enTitle: 'Sequence into Verifiable Units',
    zhSummary: '多步工作（清扫、迁移、批量相似改动）与提交 / PR 的叠放方式：把工作切成每个都以可验证状态收尾的小单元，逐一检查，并让交付顺序本身向审阅者自证。',
    enSummary: 'Break multi-step work into small units that each end in a verifiable state, check each before the next, and order delivery so the sequence proves itself to a reviewer.',
    zhSteer: '切成可验证单元：每个小提交都要自己收在一个能验证的状态。',
    enSteer: 'sequence into verifiable units: each small commit ends in a checkable state.',
  },
  {
    id: 'principle-test-behavior-not-implementation',
    name: 'principle-test-behavior-not-implementation',
    family: 'principles',
    principleGroup: 'verification',
    doc: 'principles',
    zhTitle: '测行为，不测实现',
    enTitle: 'Test Behavior, Not Implementation',
    zhSummary: '写、改或保留测试时：断言代码的用户能观察到的行为，让测试在行为坏掉时失败、在只改内部实现时依然通过。',
    enSummary: 'When writing, changing, or keeping a test, assert what the code’s users can observe, so it fails when that behavior breaks and keeps passing when only internals change.',
    zhSteer: '测行为不测实现：断言用户能观察到的结果。',
    enSteer: 'test behavior, not implementation: assert what the code’s users observe.',
  },
  {
    id: 'principle-explain-the-number',
    name: 'principle-explain-the-number',
    family: 'principles',
    principleGroup: 'verification',
    doc: 'principles',
    zhTitle: '解释这个数字',
    enTitle: 'Explain the Number',
    zhSummary: '在测量之前，以及信任、汇报或依据一个数字之前：找出限制它的因素，并排除「它测到的其实不是你以为的那件事」。',
    enSummary: 'Before measuring, and before trusting, reporting, or acting on a number, find what limits it and rule out that it measured something other than the work you think.',
    zhSteer: '先解释这个数字：它被什么限制？会不会测的根本不是你以为的东西？',
    enSteer: 'explain the number: what limits it, and did it measure the work you think?',
  },
  {
    id: 'principle-guard-the-context-window',
    name: 'principle-guard-the-context-window',
    family: 'principles',
    principleGroup: 'delegation',
    doc: 'principles',
    zhTitle: '守护上下文窗口',
    enTitle: 'Guard the Context Window',
    zhSummary: '上下文快满时（大输出、长文件、重复读取、扇出规划）：把大批量阅读交给子代理，主线程只留摘要，不留原始载荷。',
    enSummary: 'When context fills up (large outputs, long files, repeated reads, fan-out), route bulk reading to subagents and keep summaries in the main thread, not raw payloads.',
    zhSteer: '守护上下文窗口：大批量阅读交给子代理，主线程只留结论。',
    enSteer: 'guard the context window: route bulk reading to subagents, keep only summaries here.',
  },
  {
    id: 'principle-never-block-on-the-human',
    name: 'principle-never-block-on-the-human',
    family: 'principles',
    principleGroup: 'delegation',
    doc: 'principles',
    zhTitle: '不因人类阻塞',
    enTitle: 'Never Block on the Human',
    zhSummary: '面对可逆工作、忍不住想问「要不要做 X？」时：直接做，把结果呈现出来，让人在你做的基础上纠偏。',
    enSummary: 'When tempted to ask “should I do X?” on reversible work, proceed and present the result, letting the human course-correct.',
    zhSteer: '可逆的事别问我，直接做完把结果给我看。',
    enSteer: 'don’t block on me for reversible work: do it and show me the result.',
  },
  {
    id: 'principle-encode-lessons-in-structure',
    name: 'principle-encode-lessons-in-structure',
    family: 'principles',
    principleGroup: 'meta',
    doc: 'principles',
    zhTitle: '把教训编码进结构',
    enTitle: 'Encode Lessons in Structure',
    zhSummary: '当你发现自己在把同一句指令写第二遍，或注意到反复出现的纠正时：把它编码成 lint、元数据标记、运行时检查或脚本，而不是写更多文字。',
    enSummary: 'When you catch yourself writing the same instruction a second time, or notice a recurring correction, encode the rule as a lint, metadata flag, runtime check, or script instead of more text.',
    zhSteer: '把教训编码进结构：别再写一遍提醒，直接加个 lint / 类型拦住它。',
    enSteer: 'encode lessons in structure: add a lint or type instead of writing the reminder again.',
  },
];

export const SKILL_BY_ID: Record<string, Skill> = Object.fromEntries(
  SKILLS.map((skill) => [skill.id, skill]),
);

export const PRINCIPLE_GROUPS: {
  id: NonNullable<Skill['principleGroup']>;
  zh: string;
  en: string;
  zhIntro: string;
  enIntro: string;
  tone: Tone;
}[] = [
  {
    id: 'core',
    zh: '核心 · 决定建多少、何时重想设计',
    en: 'Core · how much to build and when to rethink',
    zhIntro: '从懒惰协议到造杠杆：它们决定这次到底该做多大、该不该重来。',
    enIntro: 'From the Laziness Protocol to Build the Lever: they decide how big this should be and when to rethink.',
    tone: 'blue',
  },
  {
    id: 'architecture',
    zh: '架构 · 状态、校验与兼容层放哪',
    en: 'Architecture · where state, validation, and compatibility live',
    zhIntro: '领域建模、边界纪律、类型纪律与幂等：决定东西长在哪里。',
    enIntro: 'Model the domain, guard the boundaries, make illegal states unrepresentable, stay idempotent.',
    tone: 'purple',
  },
  {
    id: 'verification',
    zh: '验证 · 什么才算证据',
    en: 'Verification · what counts as proof',
    zhIntro: '证明它有效、修根因、可验证单元、测行为与解释数字：决定「做完了」的标准。',
    enIntro: 'Prove it works, fix root causes, verifiable units, test behavior, explain the number.',
    tone: 'green',
  },
  {
    id: 'delegation',
    zh: '委派 · 并行工作怎么不乱',
    en: 'Delegation · keeping parallel work sane',
    zhIntro: '守住上下文窗口，可逆的事别停下来等人。',
    enIntro: 'Guard the context window and never block on the human for reversible work.',
    tone: 'coral',
  },
  {
    id: 'meta',
    zh: '元原则 · 把一次教训变成结构',
    en: 'Meta · turn a lesson into structure',
    zhIntro: '同一句提醒写了第二遍，就该把它编码进 lint、类型或脚本。',
    enIntro: 'The second time you write the same reminder, encode it as a lint, type, or script.',
    tone: 'yellow',
  },
];

export function skillsByFamily(family: SkillFamily): Skill[] {
  return SKILLS.filter((skill) => skill.family === family);
}

export function getSkill(id: string): Skill | undefined {
  return SKILL_BY_ID[id];
}

export const SKILL_COUNT = SKILLS.length;
export const PRINCIPLE_COUNT = SKILLS.filter((s) => s.family === 'principles').length;
