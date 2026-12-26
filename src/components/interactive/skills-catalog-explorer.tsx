'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  Search,
} from 'lucide-react';
import { CopyButton } from '@/components/copy-button';
import {
  FAMILIES,
  FAMILY_ORDER,
  PRINCIPLE_GROUPS,
  SKILLS,
  type SkillFamily,
} from '@/data/skills';
import { TONE_DOT, TONE_TAG } from '@/data/tone';

export interface SkillsCatalogExplorerProps {
  lang?: 'zh' | 'en';
}

type Filter = 'all' | SkillFamily;

export function SkillsCatalogExplorer({ lang = 'zh' }: SkillsCatalogExplorerProps) {
  const isZh = lang === 'zh';
  const [query, setQuery] = useState('');
  const [family, setFamily] = useState<Filter>('all');
  const [standaloneOnly, setStandaloneOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SKILLS.filter((skill) => {
      if (family !== 'all' && skill.family !== family) return false;
      if (standaloneOnly && !skill.standalone) return false;
      if (!q) return true;
      const groupLabel =
        skill.principleGroup
          ? PRINCIPLE_GROUPS.find((g) => g.id === skill.principleGroup)
          : undefined;
      const haystack = [
        skill.id,
        skill.name,
        skill.zhTitle,
        skill.enTitle,
        skill.zhSummary,
        skill.enSummary,
        skill.zhExample,
        skill.enExample,
        skill.zhSteer,
        skill.enSteer,
        groupLabel?.zh,
        groupLabel?.en,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [family, query, standaloneOnly]);

  const standaloneCount = useMemo(
    () => SKILLS.filter((s) => s.standalone).length,
    [],
  );

  const reset = () => {
    setQuery('');
    setFamily('all');
    setStandaloneOnly(false);
  };

  const familyCounts = useMemo(() => {
    const counts: Record<string, number> = { all: SKILLS.length };
    for (const f of FAMILY_ORDER) {
      counts[f] = SKILLS.filter((s) => s.family === f).length;
    }
    return counts;
  }, []);

  return (
    <div className="not-prose space-y-4">
      <div className="ps-card p-4 sm:p-5">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <label className="relative block min-w-0 flex-1">
              <span className="sr-only">
                {isZh ? '搜索 60 个技能' : 'Search 60 skills'}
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
                    ? '搜技能名、用途或命令，如「评审」「root cause」「/tdd」'
                    : 'Search a skill, purpose, or command, e.g. “review”, “root cause”, “/tdd”'
                }
                className="h-10 w-full rounded-xl border border-fd-border bg-fd-card ps-9 pe-3 text-sm text-fd-foreground placeholder:text-fd-muted-foreground focus:border-fd-primary/60 focus:outline-none"
              />
            </label>

            <button
              type="button"
              onClick={() => setStandaloneOnly((prev) => !prev)}
              aria-pressed={standaloneOnly}
              className={`ps-press inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-semibold ${
                standaloneOnly
                  ? 'border-fd-primary bg-fd-primary text-white dark:text-[#101010]'
                  : 'border-fd-border bg-fd-card text-fd-muted-foreground hover:border-fd-primary/45 hover:text-fd-foreground'
              }`}
            >
              <CheckCircle2 className="size-3.5" aria-hidden="true" />
              <span>
                {isZh ? `只看可单独安装 · ${standaloneCount}` : `Standalone only · ${standaloneCount}`}
              </span>
            </button>
          </div>

          <div
            role="group"
            aria-label={isZh ? '按技能分组筛选' : 'Filter skills by family'}
            className="flex flex-wrap gap-1.5"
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
              {isZh ? '全部' : 'All'} · {familyCounts.all}
            </button>
            {FAMILY_ORDER.map((f) => {
              const meta = FAMILIES[f];
              const active = family === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFamily(f)}
                  aria-pressed={active}
                  className={`ps-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${
                    active
                      ? 'border-fd-primary bg-fd-accent text-fd-primary'
                      : 'border-fd-border bg-fd-card text-fd-muted-foreground hover:text-fd-foreground'
                  }`}
                >
                  <span className={`size-1.5 rounded-full ${TONE_DOT[meta.tone]}`} aria-hidden="true" />
                  {isZh ? meta.zh : meta.en} · {familyCounts[f]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-fd-muted-foreground">
          <span>
            {isZh
              ? `显示 ${filtered.length} / ${SKILLS.length} 个技能 · 共 60 个技能目录（含 24 条原则）`
              : `Showing ${filtered.length} / ${SKILLS.length} skills · 60 skill directories (including 24 principles)`}
          </span>
          {query || family !== 'all' || standaloneOnly ? (
            <button
              type="button"
              onClick={reset}
              className="ps-press inline-flex cursor-pointer items-center gap-1 rounded-lg border border-fd-border bg-fd-card px-2 py-1 text-[11px] font-semibold text-fd-foreground hover:border-fd-primary/45 hover:text-fd-primary"
            >
              <RotateCcw className="size-3" aria-hidden="true" />
              {isZh ? '清除筛选' : 'Clear'}
            </button>
          ) : null}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="ps-card p-6 text-center">
          <p className="text-sm font-semibold text-fd-foreground">
            {isZh ? '没有符合条件的技能' : 'No skills match'}
          </p>
          <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-fd-muted-foreground">
            {isZh
              ? '换个关键词，或关掉「只看可单独安装」；也可以直接看场景路由器，按处境找技能。'
              : 'Try another keyword or turn off the standalone filter, or use the scenario router to pick by situation.'}
          </p>
          <button
            type="button"
            onClick={reset}
            className="ps-press mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-fd-border bg-fd-card px-3 py-1.5 text-xs font-semibold text-fd-foreground hover:border-fd-primary/45 hover:text-fd-primary"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            {isZh ? '清除筛选' : 'Clear filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {filtered.map((skill) => {
            const fam = FAMILIES[skill.family];
            const group = skill.principleGroup
              ? PRINCIPLE_GROUPS.find((g) => g.id === skill.principleGroup)
              : undefined;
            const docHref = `/${lang}/docs/${skill.doc}/${
              skill.family === 'entry' ? '' : `#${skill.id}`
            }`;
            return (
              <article
                key={skill.id}
                id={skill.id}
                className="ps-card scroll-mt-28 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                    <code
                      className={`inline-flex items-center rounded-lg border px-2 py-0.5 font-mono text-xs font-bold ${TONE_TAG[fam.tone]}`}
                    >
                      /{skill.name}
                    </code>
                    <span className="rounded-full border border-fd-border bg-fd-muted/65 px-2 py-0.5 text-[10.5px] font-medium text-fd-muted-foreground">
                      {group
                        ? isZh
                          ? `${group.zh.split(' · ')[0]}原则`
                          : `${group.en.split(' · ')[0]} principle`
                        : isZh
                          ? fam.zh
                          : fam.en}
                    </span>
                    {skill.standalone ? (
                      <span className="rounded-full border border-[#1F7A58]/25 bg-[#1F7A58]/10 px-2 py-0.5 text-[10.5px] font-medium text-[#155C41] dark:border-[#5BC495]/35 dark:bg-[#5BC495]/15 dark:text-[#93DDBB]">
                        {isZh ? '可单独使用' : 'Standalone'}
                      </span>
                    ) : null}
                  </div>
                  <CopyButton
                    text={`/${skill.name}`}
                    lang={lang}
                    what={isZh ? '复制调用命令' : 'Copy command'}
                    showLabel={false}
                    className="shrink-0 border border-fd-border bg-fd-card text-fd-muted-foreground hover:border-fd-primary/45 hover:text-fd-primary"
                  />
                </div>

                <h3 className="mt-2.5 text-[15px] font-bold tracking-tight text-fd-foreground">
                  {isZh ? skill.zhTitle : skill.enTitle}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-fd-muted-foreground">
                  {isZh ? skill.zhSummary : skill.enSummary}
                </p>

                {skill.zhSteer || skill.enSteer ? (
                  <p className="mt-2 rounded-lg border border-fd-border bg-fd-muted/40 px-2.5 py-1.5 text-[11.5px] leading-relaxed text-fd-muted-foreground">
                    <span className="font-semibold text-fd-foreground">
                      {isZh ? '掌舵说法：' : 'Steer phrase: '}
                    </span>
                    {isZh ? skill.zhSteer : skill.enSteer}
                  </p>
                ) : skill.zhExample || skill.enExample ? (
                  <code className="mt-2 block rounded-lg border border-fd-border bg-fd-muted/40 px-2.5 py-1.5 font-mono text-[11.5px] leading-relaxed break-words whitespace-pre-wrap text-fd-foreground">
                    {isZh ? skill.zhExample : skill.enExample}
                  </code>
                ) : null}

                {skill.requires && skill.requires.length > 0 ? (
                  <p className="mt-2 text-[11px] leading-relaxed text-fd-muted-foreground">
                    <span className="font-semibold text-fd-foreground">
                      {isZh ? '一起装：' : 'Install with: '}
                    </span>
                    {skill.requires.join(isZh ? '、' : ', ')}
                  </p>
                ) : null}

                <div className="mt-3 border-t border-fd-border pt-2.5">
                  <Link
                    href={docHref}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-fd-primary hover:underline"
                  >
                    <BookOpen className="size-3.5" aria-hidden="true" />
                    <span>{isZh ? '查看用法详解' : 'Read the usage guide'}</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
