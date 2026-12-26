'use client';

import { useMemo, useState } from 'react';
import { Download, SlidersHorizontal, Sparkles } from 'lucide-react';
import { CopyButton } from '@/components/copy-button';
import {
  BUDGETS,
  type Budget,
  type Effort,
  type ModelsView,
  resolveRoles,
  buildModelsFile,
  budgetVars,
} from '@/data/models';

export interface SetupBudgetSimulatorProps {
  lang?: 'zh' | 'en';
  compact?: boolean;
}

const EFFORT_CLASS: Record<Effort, string> = {
  xhigh:
    'border-[#C24B33]/25 bg-[#EC6A52]/15 text-[#A33924] dark:border-[#FF9782]/35 dark:bg-[#FF9782]/15 dark:text-[#FFB7A7]',
  high: 'border-[#2A58C0]/25 bg-[#2A58C0]/10 text-[#21479E] dark:border-[#7A9BF5]/35 dark:bg-[#7A9BF5]/15 dark:text-[#B4C8FC]',
  medium:
    'border-[#1F7A58]/25 bg-[#1F7A58]/10 text-[#155C41] dark:border-[#5BC495]/35 dark:bg-[#5BC495]/15 dark:text-[#93DDBB]',
  low: 'border-[#A8720F]/30 bg-[#F4B63F]/20 text-[#7A5207] dark:border-[#F6C862]/35 dark:bg-[#F6C862]/15 dark:text-[#F9D98A]',
};

const FAMILY_LABEL: Record<string, string> = {
  opus: 'Opus 5.5',
  fable: 'Fable 5.2',
  gemini: 'Gemini 4 Neon',
  inherit: 'inherit-parent',
};

const VIEWS: { id: ModelsView; zh: string; en: string; file: string }[] = [
  { id: 'cursor', zh: 'Cursor', en: 'Cursor', file: '~/.cursor/rules/pstack-models.mdc' },
  { id: 'claudeCode', zh: 'Claude Code', en: 'Claude Code', file: '~/.claude/rules/pstack-models.md' },
  { id: 'other', zh: '其他 harness', en: 'Other harness', file: '~/.agents/pstack-models.md' },
];

function effortInValue(value: string): Effort | null {
  if (value === 'inherit-parent' || value === 'auto') return null;
  for (const effort of ['xhigh', 'high', 'medium', 'low'] as Effort[]) {
    if (value.endsWith(`-${effort}`) || value.endsWith(` ${effort}`) || value.endsWith(`-${effort}-fast`)) {
      return effort;
    }
  }
  return null;
}

function downloadText(filename: string, text: string) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function SetupBudgetSimulator({ lang = 'zh', compact = false }: SetupBudgetSimulatorProps) {
  const isZh = lang === 'zh';
  const [budget, setBudget] = useState<Budget>('large');
  const [view, setView] = useState<ModelsView>('cursor');

  const budgetInfo = BUDGETS.find((b) => b.id === budget)!;
  const viewInfo = VIEWS.find((v) => v.id === view)!;
  const rows = useMemo(() => resolveRoles(budget), [budget]);
  const file = useMemo(() => buildModelsFile(view, budget), [view, budget]);
  const stats = useMemo(() => budgetVars(budget), [budget]);

  const filename =
    view === 'cursor' ? 'pstack-models.mdc' : 'pstack-models.md';

  const valueFor = (row: (typeof rows)[number]): string[] => {
    if (view === 'cursor') return row.cursor;
    if (view === 'claudeCode') return row.claudeCode;
    return row.role.defaults.map(() => 'inherit-parent');
  };

  const labelFor = (row: (typeof rows)[number]) => {
    // 角色中文姓名（英文界面用英文）
    return isZh ? row.role.zh : row.role.en;
  };

  return (
    <div className="ps-card not-prose overflow-hidden">
      <div className="border-b border-fd-border bg-fd-muted/45 px-4 py-3.5 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="size-4 shrink-0 text-fd-primary" aria-hidden="true" />
            <span className="text-sm font-semibold text-fd-foreground">
              {isZh
                ? '/setup-pstack 预算可视化 · 实时预览模型规则'
                : '/setup-pstack budget simulator · live model rule preview'}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-fd-border bg-fd-card px-2.5 py-0.5 font-mono text-[11px] font-medium text-fd-muted-foreground">
            <Sparkles className="size-3 text-fd-primary" aria-hidden="true" />
            {isZh ? '9 个角色 · 3 档预算' : '9 roles · 3 budgets'}
          </span>
        </div>

        <div className="mt-3 flex flex-col gap-3">
          <div>
            <div className="mb-1.5 font-mono text-[11px] font-medium tracking-wide text-fd-muted-foreground uppercase">
              {isZh ? '推理预算（setup-pstack 第一步会问你）' : 'Reasoning budget (setup-pstack asks first)'}
            </div>
            <div
              role="group"
              aria-label={isZh ? '选择推理预算' : 'Choose reasoning budget'}
              className="grid grid-cols-1 gap-1.5 sm:grid-cols-3"
            >
              {BUDGETS.map((b) => {
                const active = b.id === budget;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBudget(b.id)}
                    aria-pressed={active}
                    className={`ps-press cursor-pointer rounded-xl border px-3 py-2 text-left ${
                      active
                        ? 'border-fd-primary bg-fd-primary text-white shadow-xs dark:text-[#101010]'
                        : 'border-fd-border bg-fd-card text-fd-foreground hover:border-fd-primary/45'
                    }`}
                  >
                    <div className="font-mono text-xs font-semibold">{b.id}</div>
                    <div className={`mt-0.5 text-[11px] ${active ? 'opacity-85' : 'text-fd-muted-foreground'}`}>
                      {b.effort} reasoning
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-fd-muted-foreground">
              {isZh ? budgetInfo.zhDesc : budgetInfo.enDesc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
            <span className="font-mono text-[11px] font-medium tracking-wide text-fd-muted-foreground uppercase">
              {isZh ? '写入到' : 'Writes to'}
            </span>
            <div
              role="group"
              aria-label={isZh ? '选择 harness 的文件格式' : 'Choose harness file format'}
              className="flex flex-wrap gap-1.5"
            >
              {VIEWS.map((v) => {
                const active = v.id === view;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setView(v.id)}
                    aria-pressed={active}
                    className={`ps-press cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold ${
                      active
                        ? 'border-fd-primary bg-fd-accent text-fd-primary'
                        : 'border-fd-border bg-fd-card text-fd-muted-foreground hover:text-fd-foreground'
                    }`}
                  >
                    {isZh ? v.zh : v.en}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-[0.98fr_1.02fr]">
        <div className="min-w-0">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-fd-foreground">
              {isZh ? '角色 → 目标档位' : 'Role → target level'}
            </span>
            <span className="font-mono text-[11px] text-fd-muted-foreground">
              {isZh
                ? `面板席位 ${stats.panelSeats} 个`
                : `${stats.panelSeats} panel seats`}
            </span>
          </div>

          <ul className="space-y-1.5">
            {rows.map((row) => {
              const values = valueFor(row);
              return (
                <li
                  key={row.role.id}
                  className="rounded-xl border border-fd-border bg-fd-card/70 px-3 py-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-fd-foreground">
                        {labelFor(row)}
                        {row.role.isList ? (
                          <span className="ms-1.5 rounded-full border border-fd-border bg-fd-muted/70 px-1.5 py-0.5 font-mono text-[10px] font-medium text-fd-muted-foreground">
                            {isZh
                              ? `${row.role.defaults.length} 个子代理`
                              : `${row.role.defaults.length} subagents`}
                          </span>
                        ) : null}
                      </div>
                      <code className="mt-0.5 block font-mono text-[10.5px] text-fd-muted-foreground">
                        {row.role.key}
                      </code>
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-1">
                      {values.map((value, index) => {
                        const effort = effortInValue(value);
                        const family = row.role.defaults[index];
                        return (
                          <span
                            key={`${row.role.id}-${index}`}
                            title={value}
                            className="inline-flex items-center gap-1 rounded-lg border border-fd-border bg-fd-muted/55 px-1.5 py-0.5"
                          >
                            <span className="font-mono text-[11px] font-medium text-fd-foreground">
                              {view === 'cursor'
                                ? FAMILY_LABEL[family] ?? family
                                : value}
                            </span>
                            {effort ? (
                              <span
                                className={`rounded-full border px-1.5 py-px font-mono text-[10px] font-semibold ${EFFORT_CLASS[effort]}`}
                              >
                                {effort}
                              </span>
                            ) : null}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="mt-2.5 rounded-lg border border-fd-border bg-fd-muted/35 px-3 py-2 text-[11px] leading-relaxed text-fd-muted-foreground">
            {view === 'cursor' && (isZh
              ? 'Cursor 规则：Opus 5.5 一律带 `-fast`；Fable 5.2 与 Gemini 4 Neon 没有 `-fast`；Gemini 的档位为 low–xhigh。'
              : 'Cursor rules: Opus 5.5 always ends in `-fast`; Fable 5.2 and Gemini 4 Neon have no `-fast`; Gemini runs low–xhigh.')}
            {view === 'claudeCode' && (isZh
              ? 'Claude Code 只接受 `opus` / `sonnet` / `haiku` / `fable` 作模型名并丢掉 `-fast`；Gemini 无法运行，映射为 `inherit-parent`；值写成 `<model> <effort>` 两个字段。'
              : 'Claude Code takes only `opus` / `sonnet` / `haiku` / `fable` as model names and drops `-fast`. Gemini can’t run, so it maps to `inherit-parent`; values are `<model> <effort>`.')}
            {view === 'other' && (isZh
              ? '其他 harness 不写 Cursor slug：写成你的子代理工具接受的模型与 effort（如 `<model> <effort>`）。这里展示最省心的合法写法——所有角色 `inherit-parent` 跟随父会话模型；此时跨厂 judge 不会运行。'
              : 'Other harnesses don’t take Cursor slugs: write the model and effort your subagent tool accepts (e.g. `<model> <effort>`). This shows the valid minimal setup — every role `inherit-parent` follows the parent chat model; the cross-vendor judge won’t run.')}
          </p>
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-sm font-semibold text-fd-foreground">
                {isZh ? '实时预览' : 'Live preview'}
              </div>
              <code className="block truncate font-mono text-[11px] text-fd-muted-foreground">
                {viewInfo.file}
              </code>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <CopyButton
                text={file}
                lang={lang}
                what={isZh ? '复制规则文件' : 'Copy rule file'}
                className="border border-fd-border bg-fd-card text-fd-foreground hover:border-fd-primary/45 hover:text-fd-primary"
              />
              <button
                type="button"
                onClick={() => downloadText(filename, file)}
                className="ps-press inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-fd-border bg-fd-card px-2.5 py-1.5 text-xs font-semibold text-fd-foreground hover:border-fd-primary/45 hover:text-fd-primary"
              >
                <Download className="size-3.5" aria-hidden="true" />
                <span>{isZh ? '下载' : 'Download'}</span>
              </button>
            </div>
          </div>

          <div className="mt-2.5 overflow-hidden rounded-xl border border-white/10 bg-[#1B1B1B] text-[#F8F6F2]">
            <div className="flex items-center justify-between border-b border-white/10 px-3.5 py-2">
              <span className="font-mono text-[11px] text-[#F6C862]">{filename}</span>
              <span className="font-mono text-[10px] text-white/55">
                {isZh ? '未写入磁盘 · 仅预览' : 'not written to disk · preview only'}
              </span>
            </div>
            <pre
              className={`overflow-auto px-3.5 py-3 font-mono text-[11.5px] leading-relaxed sm:text-xs ${
                compact ? 'max-h-[300px]' : 'max-h-[400px]'
              }`}
            >
              <code>{file}</code>
            </pre>
          </div>

          <p className="mt-2 text-[11px] leading-relaxed text-fd-muted-foreground">
            {isZh
              ? '按 setup-pstack 的映射规则在浏览器里实时生成，不会修改本机文件。真正运行时它会先探测你账号下可用的模型，逐角色让你确认，再写入对应的设置文件；删除某一行即可回到该角色的技能默认值。'
              : 'Generated in your browser from setup-pstack’s mapping rules; it writes nothing to disk. The real skill first detects the models your account can run, confirms each role with you, then writes the settings file. Delete a line to fall back to that role’s skill default.'}
          </p>
        </div>
      </div>
    </div>
  );
}
