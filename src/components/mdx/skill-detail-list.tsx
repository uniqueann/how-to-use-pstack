import { ExternalLink, Terminal } from 'lucide-react';
import { CopyBlock } from '@/components/copy-block';
import { CopyButton } from '@/components/copy-button';
import { FAMILIES, getSkill } from '@/data/skills';
import { TONE_DOT, TONE_TAG } from '@/data/tone';
import { SOURCE_TREE_URL } from '@/lib/site';

export interface SkillDetailListProps {
  ids: string[];
  lang?: 'zh' | 'en';
}

/**
 * 文档里的技能速览卡：直接由 src/data/skills.ts 驱动，保证与速查目录同源。
 */
export function SkillDetailList({ ids, lang = 'zh' }: SkillDetailListProps) {
  const isZh = lang === 'zh';
  const skills = ids.map((id) => getSkill(id)).filter(Boolean);

  return (
    <div className="not-prose my-6 grid gap-4">
      {skills.map((skill) => {
        if (!skill) return null;
        const fam = FAMILIES[skill.family];
        const prompt = isZh ? skill.zhExample : skill.enExample;
        return (
          <article
            key={skill.id}
            id={skill.id}
            className="scroll-mt-28 overflow-hidden rounded-2xl border border-fd-border bg-fd-card"
          >
            <div className="border-b border-fd-border bg-fd-muted/30 px-4 py-3.5 sm:px-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                  <code
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-0.5 font-mono text-xs font-bold ${TONE_TAG[fam.tone]}`}
                  >
                    <Terminal className="size-3" aria-hidden="true" />
                    /{skill.name}
                  </code>
                  <span className="inline-flex items-center gap-1 rounded-full border border-fd-border bg-fd-card px-2 py-0.5 text-[10.5px] font-medium text-fd-muted-foreground">
                    <span className={`size-1.5 rounded-full ${TONE_DOT[fam.tone]}`} aria-hidden="true" />
                    {isZh ? fam.zh : fam.en}
                  </span>
                  {skill.standalone ? (
                    <span className="rounded-full border border-[#1F7A58]/25 bg-[#1F7A58]/10 px-2 py-0.5 text-[10.5px] font-medium text-[#155C41] dark:border-[#5BC495]/35 dark:bg-[#5BC495]/15 dark:text-[#93DDBB]">
                      {isZh ? '可单独使用' : 'Standalone'}
                    </span>
                  ) : skill.family !== 'entry' ? (
                    <span className="rounded-full border border-fd-border bg-fd-muted/60 px-2 py-0.5 text-[10.5px] font-medium text-fd-muted-foreground">
                      {isZh ? '由 /poteto-mode 按步骤调用' : 'Called by /poteto-mode at steps'}
                    </span>
                  ) : null}
                </div>

                <CopyButton
                  text={`/${skill.name}`}
                  lang={lang}
                  what={isZh ? '复制调用命令' : 'Copy command'}
                  className="shrink-0 border border-fd-border bg-fd-card text-fd-muted-foreground hover:border-fd-primary/45 hover:text-fd-primary"
                />
              </div>

              <h3 className="ps-title mt-2.5 text-lg font-bold text-fd-foreground sm:text-xl">
                {isZh ? skill.zhTitle : skill.enTitle}
              </h3>
            </div>

            <div className="space-y-3 px-4 py-4 sm:px-5">
              <p className="text-sm leading-relaxed text-fd-muted-foreground">
                {isZh ? skill.zhSummary : skill.enSummary}
              </p>

              {prompt ? (
                <CopyBlock
                  text={prompt}
                  lang={lang}
                  prompt={false}
                  title={isZh ? '示例 prompt' : 'Example prompt'}
                  what={isZh ? '复制 prompt' : 'Copy prompt'}
                  tone="paper"
                />
              ) : null}

              {skill.requires && skill.requires.length > 0 ? (
                <p className="text-xs leading-relaxed text-fd-muted-foreground">
                  <span className="font-semibold text-fd-foreground">
                    {isZh ? '依赖（一起安装）：' : 'Install alongside: '}
                  </span>
                  {skill.requires.map((r) => `/${r.replace(/^\/?/, '')}`).join(isZh ? '、' : ', ')}
                </p>
              ) : null}

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-fd-border pt-3 text-xs font-semibold">
                <a
                  href={`${SOURCE_TREE_URL}/skills/${skill.id}/SKILL.md`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-fd-primary hover:underline"
                >
                  <span>{isZh ? '源 SKILL.md' : 'Source SKILL.md'}</span>
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
                <a
                  href={`${SOURCE_TREE_URL}/skills/${skill.id}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-fd-muted-foreground hover:text-fd-foreground"
                >
                  <span>{isZh ? '技能目录（含 references / scripts）' : 'Skill folder (references / scripts)'}</span>
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
