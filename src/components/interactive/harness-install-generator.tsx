'use client';

import { useMemo, useState } from 'react';
import { Check, ExternalLink, Terminal } from 'lucide-react';
import { CopyButton } from '@/components/copy-button';
import { HARNESSES } from '@/data/harness';
import { TONE_DOT, TONE_TAG } from '@/data/tone';
import { SOURCE_TREE_URL } from '@/lib/site';

export interface HarnessInstallGeneratorProps {
  lang?: 'zh' | 'en';
}

export function HarnessInstallGenerator({ lang = 'zh' }: HarnessInstallGeneratorProps) {
  const isZh = lang === 'zh';
  const [harnessId, setHarnessId] = useState('cursor');
  const [methodByHarness, setMethodByHarness] = useState<Record<string, string>>({});

  const harness = useMemo(
    () => HARNESSES.find((h) => h.id === harnessId) ?? HARNESSES[0],
    [harnessId],
  );

  const selectedMethodId =
    methodByHarness[harness.id] ?? harness.methods[0]?.id ?? '';
  const method =
    harness.methods.find((m) => m.id === selectedMethodId) ?? harness.methods[0];

  const chooseHarness = (id: string) => {
    setHarnessId(id);
  };

  const chooseMethod = (id: string) => {
    setMethodByHarness((prev) => ({ ...prev, [harness.id]: id }));
  };

  const invokeLabel = isZh ? '调用写法' : 'Invoke as';
  const settingsLabel = isZh ? '模型设置文件' : 'Model settings file';

  return (
    <div className="ps-card not-prose overflow-hidden">
      <div className="border-b border-fd-border bg-fd-muted/45 px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-2">
          <Terminal className="size-4 shrink-0 text-fd-primary" aria-hidden="true" />
          <span className="text-sm font-semibold text-fd-foreground">
            {isZh ? '按你的 harness 生成安装命令' : 'Generate install commands for your harness'}
          </span>
        </div>

        <div
          role="group"
          aria-label={isZh ? '选择 harness' : 'Choose your harness'}
          className="mt-3 flex flex-wrap gap-1.5"
        >
          {HARNESSES.map((h) => {
            const active = h.id === harness.id;
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => chooseHarness(h.id)}
                aria-pressed={active}
                className={`ps-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
                  active
                    ? 'border-fd-primary bg-fd-primary text-[#ffffff] dark:text-[#101010]'
                    : 'border-fd-border bg-fd-card text-fd-foreground hover:border-fd-primary/45 hover:text-fd-primary'
                }`}
              >
                <span
                  className={`size-1.5 rounded-full ${active ? 'bg-white/85 dark:bg-[#101010]/70' : TONE_DOT[h.tone]}`}
                  aria-hidden="true"
                />
                {h.name}
              </button>
            );
          })}
        </div>

        {harness.methods.length > 1 ? (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-medium tracking-wide text-fd-muted-foreground uppercase">
              {isZh ? '安装方式' : 'Install via'}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {harness.methods.map((m) => {
                const active = m.id === method?.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => chooseMethod(m.id)}
                    aria-pressed={active}
                    className={`ps-press inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium ${
                      active
                        ? 'border-fd-primary/40 bg-fd-accent text-fd-primary'
                        : 'border-fd-border bg-fd-card text-fd-muted-foreground hover:text-fd-foreground'
                    }`}
                  >
                    {active ? <Check className="size-3" aria-hidden="true" /> : null}
                    {isZh ? m.zhLabel : m.enLabel}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>

      {method ? (
        <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${TONE_TAG[harness.tone]}`}>
                {harness.name}
              </span>
              <span className="text-xs leading-relaxed text-fd-muted-foreground">
                {isZh ? harness.zhTagline : harness.enTagline}
              </span>
            </div>

            <p className="mb-3 text-sm leading-relaxed text-fd-foreground">
              {isZh ? method.zhDesc : method.enDesc}
            </p>

            <div className="space-y-2">
              {method.commands.map((command, index) => (
                <div
                  key={command}
                  className="flex items-center gap-2 overflow-hidden rounded-xl border border-white/10 bg-[#1B1B1B] px-3 py-2.5 text-[#F8F6F2]"
                >
                  <span className="shrink-0 font-mono text-xs text-[#F6C862] select-none" aria-hidden="true">
                    {method.commands.length > 1 ? `${index + 1}.` : '$'}
                  </span>
                  <code className="min-w-0 flex-1 overflow-x-auto font-mono text-[12px] leading-relaxed whitespace-nowrap sm:text-[13px]">
                    {command}
                  </code>
                  <CopyButton
                    text={command}
                    lang={lang}
                    what={isZh ? '复制命令' : 'Copy command'}
                    showLabel={false}
                    className="shrink-0 border border-white/20 bg-white/10 text-[#F8F6F2] hover:bg-white/20"
                  />
                </div>
              ))}
            </div>

            {method.zhNote || method.enNote ? (
              <p className="mt-3 rounded-lg border border-[#A8720F]/25 bg-[#F4B63F]/[0.14] px-3 py-2 text-xs leading-relaxed text-fd-foreground">
                {isZh ? method.zhNote : method.enNote}
              </p>
            ) : null}
          </div>

          <div className="min-w-0 space-y-2.5 rounded-xl border border-fd-border bg-fd-muted/35 p-3.5">
            <div>
              <div className="font-mono text-[11px] font-medium tracking-wide text-fd-muted-foreground uppercase">
                {invokeLabel}
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-1.5">
                <code className="rounded-md border border-fd-border bg-fd-card px-2 py-1 font-mono text-xs font-semibold text-fd-foreground">
                  {harness.invoke.replace('poteto-mode', '<skill>')}
                </code>
                <span className="text-xs text-fd-muted-foreground">
                  {isZh ? '例：' : 'e.g.'}{' '}
                  <code className="font-mono text-fd-foreground">
                    {harness.invoke}
                  </code>
                </span>
              </div>
            </div>

            <div>
              <div className="font-mono text-[11px] font-medium tracking-wide text-fd-muted-foreground uppercase">
                {settingsLabel}
              </div>
              <code className="mt-1 inline-block max-w-full overflow-x-auto rounded-md border border-fd-border bg-fd-card px-2 py-1 font-mono text-xs text-fd-foreground">
                {harness.settingsPath}
              </code>
            </div>

            <p className="text-xs leading-relaxed text-fd-muted-foreground">
              {isZh ? harness.zhNote : harness.enNote}
            </p>

            {harness.adapterDoc ? (
              <a
                href={`${SOURCE_TREE_URL}/docs/harness/${harness.adapterDoc}.md`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-fd-primary hover:underline"
              >
                {isZh ? '阅读官方 harness 适配说明' : 'Read the harness adapter doc'}
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
