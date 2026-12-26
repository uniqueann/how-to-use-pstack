'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import { CopyBlock } from '@/components/copy-block';
import { SCENARIOS, TROUBLESHOOTING } from '@/data/scenarios';
import {
  FAMILIES,
  FAMILY_ORDER,
  getSkill,
  type SkillFamily,
} from '@/data/skills';
import { TONE_DOT, TONE_TAG } from '@/data/tone';
import { SOURCE_TREE_URL } from '@/lib/site';

export interface ScenarioSkillPickerProps {
  lang?: 'zh' | 'en';
  variant?: 'full' | 'landing';
}

const LANDING_IDS = [
  's-rigor',
  's-how',
  's-teach',
  's-architect',
  's-interrogate',
  's-tdd',
  's-benchmark',
  's-correct',
];

type Filter = 'all' | SkillFamily;

export function ScenarioSkillPicker({
  lang = 'zh',
  variant = 'full',
}: ScenarioSkillPickerProps) {
  const isZh = lang === 'zh';
  const isLanding = variant === 'landing';

  const [family, setFamily] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState('s-rigor');

  const baseList = useMemo(
    () => (isLanding ? SCENARIOS.filter((s) => LANDING_IDS.includes(s.id)) : SCENARIOS),
    [isLanding],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return baseList.filter((s) => {
      if (family !== 'all' && s.family !== family) return false;
      if (!q) return true;
      const skill = getSkill(s.skillId);
      const haystack = [
        s.zhSituation,
        s.enSituation,
        s.zhPrompt,
        s.enPrompt,
        skill?.name,
        skill?.zhTitle,
        skill?.enTitle,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [baseList, family, query]);

  const active = visible.find((s) => s.id === selectedId) ?? visible[0] ?? null;
  const activeSkill = active ? getSkill(active.skillId) : undefined;
  const activeFamily = activeSkill ? FAMILIES[activeSkill.family] : null;

  const familiesInBase = useMemo(() => {
    const present = new Set(baseList.map((s) => s.family));
    return FAMILY_ORDER.filter((f) => present.has(f));
  }, [baseList]);

  const resetFilters = () => {
    setFamily('all');
    setQuery('');
  };

  const skillHref = (doc: string, skillId: string, anchor: boolean) =>
    `/${lang}/docs/${doc}/${anchor ? `#${skillId}` : ''}`;

  const detail = active && activeSkill && activeFamily ? (
    <div className="ps-card overflow-hidden">
      <div className="border-b border-fd-border bg-fd-muted/40 px-4 py-4 sm:px-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold tracking-wide text-fd-primary uppercase">
            <Sparkles className="size-3.5" aria-hidden="true" />
            {isZh ? '推荐技能' : 'Recommended skill'}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${TONE_TAG[activeFamily.tone]}`}
          >
            <span className={`size-1.5 rounded-full ${TONE_DOT[activeFamily.tone]}`} aria-hidden="true" />
            {isZh ? activeFamily.zh : activeFamily.en}
          </span>
        </div>

        <div className="mt-2.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <code className="font-mono text-base font-bold text-fd-primary sm:text-lg">
            /{activeSkill.name}
          </code>
          <h3 className="ps-title text-lg font-bold text-fd-foreground sm:text-xl">
            {isZh ? activeSkill.zhTitle : activeSkill.enTitle}
          </h3>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">
          {isZh ? activeSkill.zhSummary : activeSkill.enSummary}
        </p>
      </div>

      <div className="space-y-3.5 p-4 sm:p-5">
        <div>
          <div className="mb-1.5 text-xs font-semibold text-fd-foreground">
            {isZh ? '直接发这条 prompt' : 'Send this prompt'}
          </div>
          <CopyBlock
            text={isZh ? active.zhPrompt : active.enPrompt}
            lang={lang}
            prompt={false}
            tone="ink"
            title={isZh ? '示例 prompt' : 'Example prompt'}
            what={isZh ? '复制 prompt' : 'Copy prompt'}
          />
        </div>

        {(isZh ? active.zhNote : active.enNote) ? (
          <p className="rounded-lg border border-fd-border bg-fd-muted/40 px-3 py-2 text-xs leading-relaxed text-fd-muted-foreground">
            {isZh ? active.zhNote : active.enNote}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-fd-border pt-3.5 text-xs font-semibold">
          <Link
            href={skillHref(
              activeSkill.doc,
              activeSkill.id,
              activeSkill.family !== 'entry',
            )}
            className="inline-flex items-center gap-1 text-fd-primary hover:underline"
          >
            <BookOpen className="size-3.5" aria-hidden="true" />
            <span>{isZh ? '查看完整用法' : 'Read the full guide'}</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
          <a
            href={`${SOURCE_TREE_URL}/skills/${activeSkill.id}/SKILL.md`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-fd-muted-foreground hover:text-fd-foreground"
          >
            <span>{isZh ? '源 SKILL.md' : 'Source SKILL.md'}</span>
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  ) : null;

  const searchBox = (
    <label className="relative block">
      <span className="sr-only">
        {isZh ? '搜索场景或技能名' : 'Search scenarios or skill names'}
      </span>
      <Search
        className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-fd-muted-foreground"
        aria-hidden="true"
      />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={
          isZh
            ? '搜场景或技能名，如「评审」「性能」「/how」'
            : 'Search a situation or skill, e.g. “review”, “perf”, “/how”'
        }
        className="h-10 w-full rounded-xl border border-fd-border bg-fd-card ps-9 pe-3 text-sm text-fd-foreground placeholder:text-fd-muted-foreground focus:border-fd-primary/60 focus:outline-none"
      />
    </label>
  );

  // 落地页版本：精选 8 个场景的紧凑选择器
  if (isLanding) {
    return (
      <div className="not-prose space-y-4">
        <div
          role="group"
          aria-label={isZh ? '精选使用场景' : 'Common scenarios'}
          className="flex flex-wrap gap-2"
        >
          {baseList.map((scenario) => {
            const skill = getSkill(scenario.skillId);
            const fam = FAMILIES[scenario.family];
            const isActive = active?.id === scenario.id;
            return (
              <button
                key={scenario.id}
                type="button"
                onClick={() => setSelectedId(scenario.id)}
                aria-pressed={isActive}
                className={`ps-press inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-left text-xs font-semibold sm:text-[13px] ${
                  isActive
                    ? 'border-fd-primary bg-fd-primary text-white dark:text-[#101010]'
                    : 'border-fd-border bg-fd-card text-fd-foreground hover:border-fd-primary/45'
                }`}
              >
                <span
                  className={`size-2 shrink-0 rounded-full ${isActive ? 'bg-white/85 dark:bg-[#101010]/70' : TONE_DOT[fam.tone]}`}
                  aria-hidden="true"
                />
                <span>{isZh ? scenario.zhSituation : scenario.enSituation}</span>
                {skill ? (
                  <code
                    className={`font-mono text-[11px] ${
                      isActive ? 'opacity-80' : 'text-fd-muted-foreground'
                    }`}
                  >
                    /{skill.name}
                  </code>
                ) : null}
              </button>
            );
          })}
        </div>

        {detail}

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-fd-muted-foreground">
            {isZh
              ? '全部 36 个场景、分组筛选与 8 条排错对照在「交互速查」。'
              : 'All 36 scenarios, family filters, and 8 troubleshooting fixes live in the interactive reference.'}
          </span>
          <Link
            href={`/${lang}/docs/reference/scenario-router/`}
            className="inline-flex items-center gap-1 font-semibold text-fd-primary hover:underline"
          >
            <span>{isZh ? '打开完整场景选择器' : 'Open the full scenario router'}</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  // 完整版
  return (
    <div className="not-prose space-y-4">
      <div className="ps-card p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          {searchBox}
          <div
            role="group"
            aria-label={isZh ? '按技能分组筛选场景' : 'Filter scenarios by family'}
            className="flex flex-wrap gap-1.5 md:justify-end"
          >
            <button
              type="button"
              onClick={() => setFamily('all')}
              aria-pressed={family === 'all'}
              className={`ps-press cursor-pointer rounded-full border px-2.5 py-1 text-xs font-semibold ${
                family === 'all'
                  ? 'border-fd-primary bg-fd-primary text-white dark:text-[#101010]'
                  : 'border-fd-border bg-fd-card text-fd-muted-foreground hover:text-fd-foreground'
              }`}
            >
              {isZh ? '全部' : 'All'} · {baseList.length}
            </button>
            {familiesInBase.map((f) => {
              const meta = FAMILIES[f];
              const count = baseList.filter((s) => s.family === f).length;
              const activeFilter = family === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFamily(f)}
                  aria-pressed={activeFilter}
                  className={`ps-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${
                    activeFilter
                      ? 'border-fd-primary bg-fd-accent text-fd-primary'
                      : 'border-fd-border bg-fd-card text-fd-muted-foreground hover:text-fd-foreground'
                  }`}
                >
                  <span className={`size-1.5 rounded-full ${TONE_DOT[meta.tone]}`} aria-hidden="true" />
                  {isZh ? meta.zh : meta.en} · {count}
                </button>
              );
            })}
          </div>
        </div>
        <p className="mt-2.5 text-xs leading-relaxed text-fd-muted-foreground">
          {isZh
            ? '选一个此刻最接近的场景，右侧会给出推荐技能、可复制的示例 prompt 与完整用法入口。路由表来自 poteto-help 与官方指南。'
            : 'Pick the situation closest to yours; the right side shows the recommended skill, a copyable example prompt, and a link to the full guide. Routing follows poteto-help and the official guide.'}
        </p>
      </div>

      {visible.length === 0 ? (
        <div className="ps-card p-6 text-center">
          <p className="text-sm font-semibold text-fd-foreground">
            {isZh ? '没有匹配的场景' : 'No matching scenarios'}
          </p>
          <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-fd-muted-foreground">
            {isZh
              ? '换个关键词或分组试试。也可以直接问 /poteto-help，它会给出该用的技能、一条 prompt 和来源链接。'
              : 'Try another keyword or family. Or ask /poteto-help: it answers with the skill, a prompt to send, and a link to the source.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="ps-press mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-fd-border bg-fd-card px-3 py-1.5 text-xs font-semibold text-fd-foreground hover:border-fd-primary/45 hover:text-fd-primary"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            {isZh ? '清除筛选' : 'Clear filters'}
          </button>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1 text-[11px] font-medium text-fd-muted-foreground">
              <span>
                {isZh ? `匹配 ${visible.length} / ${baseList.length} 个场景` : `${visible.length} / ${baseList.length} scenarios`}
              </span>
              <span>{isZh ? '点击查看推荐' : 'Click to inspect'}</span>
            </div>
            <div
              role="list"
              aria-label={isZh ? '场景列表' : 'Scenarios'}
              className="max-h-[620px] space-y-1.5 overflow-y-auto pe-1"
            >
              {visible.map((scenario) => {
                const skill = getSkill(scenario.skillId);
                const fam = FAMILIES[scenario.family];
                const isActive = active?.id === scenario.id;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    role="listitem"
                    onClick={() => setSelectedId(scenario.id)}
                    aria-pressed={isActive}
                    className={`ps-press flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl border px-3.5 py-3 text-left ${
                      isActive
                        ? 'border-fd-primary/60 bg-fd-accent shadow-xs'
                        : 'border-fd-border bg-fd-card hover:border-fd-primary/35'
                    }`}
                  >
                    <span className="flex min-w-0 items-start gap-2.5">
                      <span
                        className={`mt-1.5 size-2 shrink-0 rounded-full ${TONE_DOT[fam.tone]}`}
                        aria-hidden="true"
                      />
                      <span className="min-w-0">
                        <span className="block text-[13px] leading-snug font-semibold text-fd-foreground">
                          {isZh ? scenario.zhSituation : scenario.enSituation}
                        </span>
                        <span className="mt-1 block text-[11px] text-fd-muted-foreground">
                          {isZh ? fam.zh : fam.en}
                        </span>
                      </span>
                    </span>
                    {skill ? (
                      <code
                        className={`shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[11px] font-semibold ${TONE_TAG[fam.tone]}`}
                      >
                        /{skill.name}
                      </code>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:sticky lg:top-24">{detail}</div>
        </div>
      )}

      <div className="ps-card p-4 sm:p-5">
        <h3 className="ps-title text-base font-bold text-fd-foreground">
          {isZh ? '跑歪了？8 个常见症状的修法' : 'A run went wrong? 8 symptom fixes'}
        </h3>
        <dl className="mt-3 divide-y divide-fd-border">
          {TROUBLESHOOTING.map((row) => (
            <div key={row.enSymptom} className="grid gap-1 py-2.5 sm:grid-cols-[0.9fr_1.1fr] sm:gap-4">
              <dt className="text-xs font-semibold text-fd-foreground">
                {isZh ? row.zhSymptom : row.enSymptom}
              </dt>
              <dd className="text-xs leading-relaxed text-fd-muted-foreground">
                {isZh ? row.zhFix : row.enFix}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
