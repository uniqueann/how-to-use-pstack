export type Budget = 'large' | 'medium' | 'small';
export type Effort = 'xhigh' | 'high' | 'medium' | 'low';
export type ModelFamily = 'opus' | 'fable' | 'gemini' | 'inherit';

export type RoleId =
  | 'feature'
  | 'bug-fix'
  | 'perf-issue'
  | 'hillclimb'
  | 'judgment'
  | 'arena-runners'
  | 'arena-judges'
  | 'swarm-workers'
  | 'interrogate-reviewers';

export interface RoleDef {
  id: RoleId;
  /** pstack-models 文件里的角色行名 */
  key: string;
  zh: string;
  en: string;
  zhDesc: string;
  enDesc: string;
  /** 默认（large）模型家族，按顺序；列表角色每个条目一个子代理 */
  defaults: ModelFamily[];
  isList: boolean;
  isPanel: boolean;
}

export const EFFORTS: Effort[] = ['low', 'medium', 'high', 'xhigh'];

export const BUDGETS: {
  id: Budget;
  label: string;
  effort: Effort;
  zhDesc: string;
  enDesc: string;
  zhNote: string;
  enNote: string;
}[] = [
  {
    id: 'large',
    label: 'large — xhigh reasoning',
    effort: 'xhigh',
    zhDesc: '技能默认档：代码、文案与判断都跑 xhigh，评审面板和 worker 跑 high。',
    enDesc: 'The skill defaults: code, prose, and judgment run at xhigh; review panels and workers run at high.',
    zhNote: '默认档位，不降任何角色的 effort。',
    enNote: 'The default: no role’s effort is lowered.',
  },
  {
    id: 'medium',
    label: 'medium — high reasoning',
    effort: 'high',
    zhDesc: '每个角色的目标推理档从默认降一级。',
    enDesc: 'Lowers every role’s target effort by one step from its default.',
    zhNote: 'xhigh → high；high → medium。',
    enNote: 'xhigh → high; high → medium.',
  },
  {
    id: 'small',
    label: 'small — medium reasoning',
    effort: 'medium',
    zhDesc: '每个角色的目标推理档从默认降两级，更省 token。',
    enDesc: 'Lowers every role’s target effort by two steps from its default to spend fewer tokens.',
    zhNote: 'xhigh → medium；high → low。',
    enNote: 'xhigh → medium; high → low.',
  },
];

export const ROLES: RoleDef[] = [
  {
    id: 'feature',
    key: 'feature, refactoring',
    zh: '功能开发与重构',
    en: 'Feature & refactoring',
    zhDesc: 'Feature / Refactoring playbook 委派写代码的角色。',
    enDesc: 'Delegated code-writing role in the Feature and Refactoring playbooks.',
    defaults: ['opus'],
    isList: false,
    isPanel: false,
  },
  {
    id: 'bug-fix',
    key: 'bug-fix',
    zh: '缺陷修复',
    en: 'Bug fix',
    zhDesc: 'Bug fix playbook 的实现角色。',
    enDesc: 'Implementation role in the Bug fix playbook.',
    defaults: ['opus'],
    isList: false,
    isPanel: false,
  },
  {
    id: 'perf-issue',
    key: 'perf-issue',
    zh: '性能问题',
    en: 'Perf issue',
    zhDesc: 'Perf issue playbook 的实现与测量角色。',
    enDesc: 'Implementation and measurement role in the Perf issue playbook.',
    defaults: ['opus'],
    isList: false,
    isPanel: false,
  },
  {
    id: 'hillclimb',
    key: 'hillclimb',
    zh: '爬坡优化',
    en: 'Hillclimb',
    zhDesc: 'Hillclimb playbook 每轮尝试的委派角色。',
    enDesc: 'Delegated role for each Hillclimb attempt.',
    defaults: ['opus'],
    isList: false,
    isPanel: false,
  },
  {
    id: 'judgment',
    key: 'judgment and prose',
    zh: '判断与文案',
    en: 'Judgment & prose',
    zhDesc: '回复、文档、PR 描述等需要判断与写作的工作。',
    enDesc: 'Replies, docs, and PR descriptions — work that needs judgment and prose.',
    defaults: ['opus'],
    isList: false,
    isPanel: false,
  },
  {
    id: 'arena-runners',
    key: 'arena runners',
    zh: '竞技场候选',
    en: 'Arena runners',
    zhDesc: '每个条目启动一个并行候选子代理；列表长度决定候选数量。',
    enDesc: 'One parallel candidate subagent per entry; list length sets the candidate count.',
    defaults: ['fable', 'opus', 'gemini'],
    isList: true,
    isPanel: true,
  },
  {
    id: 'arena-judges',
    key: 'arena cross-judge pool',
    zh: '竞技场跨厂评委池',
    en: 'Arena cross-judge pool',
    zhDesc: 'Arena 只运行一个评委，按顺序尝试与父会话不同厂商的条目；`inherit-parent` 不参与评判。',
    enDesc: 'Arena runs one judge, trying entries from a vendor other than the parent’s in order; `inherit-parent` never judges.',
    defaults: ['opus', 'gemini'],
    isList: true,
    isPanel: true,
  },
  {
    id: 'swarm-workers',
    key: 'swarm workers',
    zh: '并行 worker 与验证',
    en: 'Swarm workers & verification',
    zhDesc: '每个 /swarm worker 的默认模型，也是验证默认使用的模型。',
    enDesc: 'The default for every /swarm worker, and the model verification runs on.',
    defaults: ['opus'],
    isList: false,
    isPanel: false,
  },
  {
    id: 'interrogate-reviewers',
    key: 'interrogate reviewers',
    zh: '对抗评审员',
    en: 'Interrogate reviewers',
    zhDesc: '每个条目一个对抗评审子代理；列表长度决定评审面板人数。',
    enDesc: 'One adversarial reviewer subagent per entry; list length sets the review panel size.',
    defaults: ['fable', 'opus', 'gemini'],
    isList: true,
    isPanel: true,
  },
];

export const BUDGET_STEP: Record<Budget, number> = {
  large: 0,
  medium: 1,
  small: 2,
};

const FAMILY_DEFAULT_EFFORT: Record<Exclude<ModelFamily, 'inherit'>, Effort> = {
  opus: 'xhigh',
  fable: 'high',
  gemini: 'xhigh',
};

export function effortLabel(budget: Budget): Effort {
  return BUDGETS.find((b) => b.id === budget)!.effort;
}

/** Cursor slug：Opus 5.5 永远带 -fast；Fable 5.2 与 Gemini 4 Neon 没有 -fast */
export function cursorSlug(family: ModelFamily, effort: Effort): string {
  switch (family) {
    case 'opus':
      return `claude-opus-5-5-${effort}-fast`;
    case 'fable':
      return `claude-fable-5-2-${effort}`;
    case 'gemini':
      return `gemini-4-neon-${effort}`;
    default:
      return 'inherit-parent';
  }
}

/** Claude Code 形式：`<model> <effort>`；装不了的家族写 inherit-parent，丢掉 -fast */
export function claudeCodeValue(family: ModelFamily, effort: Effort): string {
  switch (family) {
    case 'opus':
      return `opus ${effort}`;
    case 'fable':
      return `fable ${effort}`;
    case 'gemini':
    default:
      return 'inherit-parent';
  }
}

export interface RoleEntry {
  family: ModelFamily;
  effort: Effort;
}

export interface RoleRow {
  role: RoleDef;
  cursor: string[];
  claudeCode: string[];
  entries: RoleEntry[];
  family: ModelFamily[];
  effort: Effort;
}

export function resolveRoles(budget: Budget): RoleRow[] {
  const step = BUDGET_STEP[budget];
  const move = (base: Effort): Effort => {
    const idx = EFFORTS.indexOf(base);
    return EFFORTS[Math.max(0, idx - step)];
  };

  // 面板角色的默认基线：Fable high、Opus high、Gemini xhigh；
  // 其余角色的默认基线：swarm workers 是 high，其余是 xhigh。
  const listBase: Partial<Record<ModelFamily, Effort>> = {
    fable: 'high',
    opus: 'high',
    gemini: 'xhigh',
  };

  const baseEffort = (role: RoleDef, family: ModelFamily): Effort => {
    if (family === 'inherit') return 'xhigh';
    if (role.isPanel) return listBase[family] ?? FAMILY_DEFAULT_EFFORT[family];
    if (role.id === 'swarm-workers') return 'high';
    return FAMILY_DEFAULT_EFFORT[family];
  };

  return ROLES.map((role) => {
    const families = role.defaults;
    const efforts = families.map((family) => move(baseEffort(role, family)));
    const primaryEffort = efforts[0] ?? 'xhigh';

    return {
      role,
      family: families,
      effort: primaryEffort,
      entries: families.map((family, i) => ({ family, effort: efforts[i] })),
      cursor: families.map((family, i) => cursorSlug(family, efforts[i])),
      claudeCode: families.map((family, i) => claudeCodeValue(family, efforts[i])),
    };
  });
}

export function roleLineKey(role: RoleDef): string {
  return role.key;
}

const CURSOR_INTRO = [
  '---',
  'description: pstack per-role model choices (overrides skill defaults)',
  'alwaysApply: true',
  '---',
  '# pstack model configuration. One line per role. Delete a line to fall back to the skill default.',
  '# `inherit-parent` or `auto` as a value: the role runs on the parent chat model (omit the subagent `model` and spawn a general-purpose subagent). Alias entries in a panel list still count toward its fan-out.',
];

const CLAUDE_INTRO = [
  '# pstack model configuration. One line per role. Delete a line to fall back to the skill default.',
  '# `inherit-parent` or `auto` as a value: the role runs on the parent chat model (omit the subagent `model` and spawn a general-purpose subagent). Alias entries in a panel list still count toward its fan-out.',
  "# A value `<model> <effort>`, such as `opus high`, is the subagent tool's model and effort. Pass both on every spawn.",
];

const OTHER_INTRO = [
  '# pstack model configuration. One line per role. Delete a line to fall back to the skill default.',
  '# `inherit-parent` or `auto` as a value: the role runs on the parent chat model (omit the subagent `model` and spawn a general-purpose subagent). Alias entries in a panel list still count toward its fan-out.',
  '# Outside Cursor, write each real value in the form your subagent tool takes, such as `<model> <effort>`. Every role here follows the parent chat model; replace a line with your tool’s model and effort to pin one.',
];

export type ModelsView = 'cursor' | 'claudeCode' | 'other';

export function buildModelsFile(view: ModelsView, budget: Budget): string {
  const rows = resolveRoles(budget);
  const budgetLine = `# budget: ${budget} (${effortLabel(budget)})`;

  if (view === 'other') {
    // 通用 harness：所有角色写 inherit-parent（永久合法的别名），面板保持席位数量
    const lines = rows.map(({ role }) => {
      const value = role.isList
        ? role.defaults.map(() => 'inherit-parent').join(', ')
        : 'inherit-parent';
      return `${role.key}: ${value}`;
    });
    return [...OTHER_INTRO, '# defaults: 3', budgetLine, ...lines].join('\n');
  }

  const lines = rows.map(({ role, cursor, claudeCode }) => {
    const values = view === 'cursor' ? cursor : claudeCode;
    return `${role.key}: ${values.join(', ')}`;
  });

  const intro = view === 'cursor' ? CURSOR_INTRO : CLAUDE_INTRO;
  return [...intro, '# defaults: 3', budgetLine, ...lines].join('\n');
}

export function budgetVars(budget: Budget) {
  const info = BUDGETS.find((b) => b.id === budget)!;
  const effort = info.effort;
  const rows = resolveRoles(budget);
  const panelSeats = rows
    .filter((r) => r.role.isPanel)
    .reduce((sum, r) => sum + r.role.defaults.length, 0);
  return {
    info,
    rows,
    effort,
    panelSeats,
    cursorFile: buildModelsFile('cursor', budget),
    claudeCodeFile: buildModelsFile('claudeCode', budget),
    otherFile: buildModelsFile('other', budget),
  };
}
