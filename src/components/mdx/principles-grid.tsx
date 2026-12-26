import { ExternalLink, Wand2 } from 'lucide-react';
import { PRINCIPLE_GROUPS, SKILLS } from '@/data/skills';
import { TONE_DOT, TONE_TAG } from '@/data/tone';
import { SOURCE_TREE_URL } from '@/lib/site';

export interface PrinciplesGridProps {
  lang?: 'zh' | 'en';
}

/**
 * 24 条原则分组网格：按「核心 / 架构 / 验证 / 委派 / 元」排布，每条给一句掌舵说法。
 */
export function PrinciplesGrid({ lang = 'zh' }: PrinciplesGridProps) {
  const isZh = lang === 'zh';
  const principles = SKILLS.filter((s) => s.family === 'principles');

  return (
    <div className="not-prose my-6 space-y-8">
      {PRINCIPLE_GROUPS.map((group) => {
        const items = principles.filter((p) => p.principleGroup === group.id);
        return (
          <section key={group.id} aria-labelledby={`principle-group-${group.id}`}>
            <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h3
                  id={`principle-group-${group.id}`}
                  className="ps-title flex items-center gap-2 text-base font-bold text-fd-foreground sm:text-lg"
                >
                  <span
                    className={`inline-flex size-6 items-center justify-center rounded-lg border ${TONE_TAG[group.tone]}`}
                  >
                    <span className={`size-2 rounded-full ${TONE_DOT[group.tone]}`} aria-hidden="true" />
                  </span>
                  {isZh ? group.zh : group.en}
                  <span className="rounded-full border border-fd-border bg-fd-muted/60 px-2 py-0.5 font-mono text-[10.5px] font-medium text-fd-muted-foreground">
                    {items.length}
                  </span>
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-fd-muted-foreground sm:text-[13px]">
                  {isZh ? group.zhIntro : group.enIntro}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {items.map((p) => (
                <article
                  key={p.id}
                  id={p.id}
                  className="ps-card scroll-mt-28 p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <h4 className="ps-title text-[15px] font-bold text-fd-foreground">
                          {isZh ? p.zhTitle : p.enTitle}
                        </h4>
                        <span className="font-mono text-[11px] text-fd-muted-foreground">
                          {isZh ? p.enTitle : p.zhTitle}
                        </span>
                      </div>
                      <code className="mt-1 inline-block font-mono text-[10.5px] break-all text-fd-muted-foreground">
                        /{p.name}
                      </code>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${TONE_TAG[group.tone]}`}
                    >
                      {isZh ? p.zhTitle : p.enTitle}
                    </span>
                  </div>

                  <p className="mt-2.5 text-[13px] leading-relaxed text-fd-muted-foreground">
                    {isZh ? p.zhSummary : p.enSummary}
                  </p>

                  <div className="mt-3 rounded-lg border border-fd-border bg-fd-muted/40 px-3 py-2">
                    <div className="flex items-start gap-1.5 text-[12px] leading-relaxed text-fd-foreground">
                      <Wand2 className="mt-0.5 size-3.5 shrink-0 text-fd-primary" aria-hidden="true" />
                      <span>
                        <span className="font-semibold">
                          {isZh ? '掌舵：' : 'Steer: '}
                        </span>
                        {isZh ? p.zhSteer : p.enSteer}
                      </span>
                    </div>
                  </div>

                  <a
                    href={`${SOURCE_TREE_URL}/skills/${p.id}/SKILL.md`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1 text-[11.5px] font-semibold text-fd-primary hover:underline"
                  >
                    <span>{isZh ? '源 SKILL.md' : 'Source SKILL.md'}</span>
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
