'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  PLAYBOOKS,
  PLAYBOOK_GROUPS,
  type PlaybookGroup,
} from '@/data/playbooks';
import { TONE_DOT, TONE_TAG } from '@/data/tone';
import { sourcePlaybookUrl } from '@/lib/site';

export interface PlaybookCheatsheetProps {
  lang?: 'zh' | 'en';
}

type Filter = 'all' | PlaybookGroup;

export function PlaybookCheatsheet({ lang = 'zh' }: PlaybookCheatsheetProps) {
  const isZh = lang === 'zh';
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<Filter>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PLAYBOOKS.filter((p) => {
      if (group !== 'all' && p.group !== group) return false;
      if (!q) return true;
      const haystack = [
        p.id,
        p.zhTitle,
        p.enTitle,
        p.zhTrigger,
        p.enTrigger,
        p.zhWhat,
        p.enWhat,
        ...p.zhSteps,
        ...p.enSteps,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [group, query]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: PLAYBOOKS.length };
    for (const g of PLAYBOOK_GROUPS) {
      map[g.id] = PLAYBOOKS.filter((p) => p.group === g.id).length;
    }
    return map;
  }, []);

  const reset = () => {
    setQuery('');
    setGroup('all');
  };

  return (
    <div className="not-prose space-y-4">
      <div className="ps-card p-4 sm:p-5">
        <div className="flex flex-col gap-3">
          <label className="relative block">
            <span className="sr-only">
              {isZh ? '搜索 22 个 playbook' : 'Search 22 playbooks'}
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
                  ? '搜 playbook、触发语或步骤，如「babysit」「overnight」「原型」'
                  : 'Search playbooks, triggers, or steps, e.g. “babysit”, “overnight”, “prototype”'
              }
              className="h-10 w-full rounded-xl border border-fd-border bg-fd-card ps-9 pe-3 text-sm text-fd-foreground placeholder:text-fd-muted-foreground focus:border-fd-primary/60 focus:outline-none"
            />
          </label>

          <div
            role="group"
            aria-label={isZh ? '按分组筛选 playbook' : 'Filter playbooks by group'}
            className="flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              onClick={() => setGroup('all')}
              aria-pressed={group === 'all'}
              className={`ps-press cursor-pointer rounded-full border px-2.5 py-1 text-xs font-semibold ${
                group === 'all'
                  ? 'border-fd-primary bg-fd-primary text-white dark:text-[#101010]'
                  : 'border-fd-border bg-fd-card text-fd-muted-foreground hover:text-fd-foreground'
              }`}
            >
              {isZh ? '全部' : 'All'} · {counts.all}
            </button>
            {PLAYBOOK_GROUPS.map((g) => {
              const active = group === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGroup(g.id)}
                  aria-pressed={active}
                  className={`ps-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${
                    active
                      ? 'border-fd-primary bg-fd-accent text-fd-primary'
                      : 'border-fd-border bg-fd-card text-fd-muted-foreground hover:text-fd-foreground'
                  }`}
                >
                  <span className={`size-1.5 rounded-full ${TONE_DOT[g.tone]}`} aria-hidden="true" />
                  {isZh ? g.zh : g.en} · {counts[g.id]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-fd-muted-foreground">
          <span>
            {isZh
              ? `显示 ${filtered.length} / ${PLAYBOOKS.length} 个 playbook · 在 /poteto-mode 里说清目标，它自动选；也可直接说触发语`
              : `Showing ${filtered.length} / ${PLAYBOOKS.length} playbooks · state a goal under /poteto-mode and it picks one, or say a trigger phrase`}
          </span>
          {query || group !== 'all' ? (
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
            {isZh ? '没有匹配的 playbook' : 'No playbooks match'}
          </p>
          <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-fd-muted-foreground">
            {isZh
              ? '换个关键词试试。没有 playbook 适配的大型 / 跨切面任务，会路由到 /figure-it-out。'
              : 'Try another keyword. Large or cross-cutting work that no playbook fits routes to /figure-it-out.'}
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
        <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2 lg:items-start">
          {filtered.map((playbook) => {
            const groupMeta = PLAYBOOK_GROUPS.find((g) => g.id === playbook.group)!;
            return (
              <details
                key={playbook.id}
                id={playbook.id}
                className="group ps-card scroll-mt-28 overflow-hidden"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-3 p-4 select-none hover:bg-fd-accent/40 sm:p-5 [&::-webkit-details-marker]:hidden">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${TONE_TAG[groupMeta.tone]}`}
                      >
                        <span className={`size-1.5 rounded-full ${TONE_DOT[groupMeta.tone]}`} aria-hidden="true" />
                        {isZh ? groupMeta.zh : groupMeta.en}
                      </span>
                      <code className="font-mono text-[10.5px] text-fd-muted-foreground">
                        playbooks/{playbook.file}
                      </code>
                    </div>
                    <h3 className="ps-title mt-2 text-base font-bold text-fd-foreground">
                      {isZh ? playbook.zhTitle : playbook.enTitle}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-fd-muted-foreground">
                      {isZh ? playbook.zhWhat : playbook.enWhat}
                    </p>
                    <p className="mt-2 text-[11.5px] leading-relaxed text-fd-foreground">
                      <span className="font-semibold">{isZh ? '怎么触发：' : 'Trigger: '}</span>
                      <span className="text-fd-muted-foreground">
                        {isZh ? playbook.zhTrigger : playbook.enTrigger}
                      </span>
                    </p>
                  </div>
                  <ChevronDown
                    className="mt-1 size-4 shrink-0 text-fd-muted-foreground transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>

                <div className="border-t border-fd-border bg-fd-muted/20 p-4 sm:p-5">
                  <div className="mb-1.5 font-mono text-[10.5px] font-semibold tracking-wide text-fd-muted-foreground uppercase">
                    {isZh ? `步骤（${playbook.zhSteps.length}）` : `Steps (${playbook.enSteps.length})`}
                  </div>
                  <ol className="space-y-2 ps-4 text-[13px] leading-relaxed text-fd-foreground [list-style:decimal] marker:font-mono marker:text-[11px] marker:font-semibold marker:text-fd-primary">
                    {(isZh ? playbook.zhSteps : playbook.enSteps).map((step, index) => (
                      <li key={index} className="ps-1">
                        {step}
                      </li>
                    ))}
                  </ol>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-fd-border pt-3 text-xs font-semibold">
                    <Link
                      href={`/${lang}/docs/core/poteto-mode/#playbooks`}
                      className="inline-flex items-center gap-1 text-fd-primary hover:underline"
                    >
                      <span>{isZh ? '在 /poteto-mode 指南里看用法' : 'How /poteto-mode uses it'}</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                    <a
                      href={sourcePlaybookUrl(playbook.file)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-fd-muted-foreground hover:text-fd-foreground"
                    >
                      <span>{isZh ? '源 playbook' : 'Source playbook'}</span>
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </details>
            );
          })}
        </div>
      )}
    </div>
  );
}
