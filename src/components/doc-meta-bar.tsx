import { BookOpen, Calendar, GitCommitHorizontal, Sparkles } from 'lucide-react';
import {
  LAST_UPDATED,
  SOURCE_COMMIT,
  SOURCE_DATE,
  SOURCE_REPO_URL,
} from '@/lib/site';

export interface DocMetaBarProps {
  lang: 'zh' | 'en' | string;
  updatedAt?: string;
  readingTime?: string;
}

export function DocMetaBar({
  lang,
  updatedAt = LAST_UPDATED,
  readingTime,
}: DocMetaBarProps) {
  const isZh = lang === 'zh';

  return (
    <div className="mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 rounded-xl border border-fd-border bg-fd-card/85 px-3.5 py-2.5 text-xs text-fd-muted-foreground">
      <a
        href={SOURCE_REPO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 font-mono text-fd-foreground hover:text-fd-primary"
        title={isZh ? `源仓库同步提交 ${SOURCE_COMMIT}（${SOURCE_DATE}）` : `Synced from source commit ${SOURCE_COMMIT} (${SOURCE_DATE})`}
      >
        <GitCommitHorizontal className="size-3.5 text-fd-primary" aria-hidden="true" />
        backnotprop/pstack @ {SOURCE_COMMIT}
      </a>

      <span aria-hidden="true" className="text-fd-border">
        ·
      </span>

      <span className="inline-flex items-center gap-1.5 font-mono">
        <Calendar className="size-3.5" aria-hidden="true" />
        {isZh ? `更新于 ${updatedAt}` : `Updated ${updatedAt}`}
      </span>

      {readingTime ? (
        <>
          <span aria-hidden="true" className="text-fd-border">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="size-3.5" aria-hidden="true" />
            {readingTime}
          </span>
        </>
      ) : null}

      {sourceDateLabel(isZh)}
    </div>
  );
}

function sourceDateLabel(isZh: boolean) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-fd-border bg-fd-secondary/80 px-2.5 py-0.5 font-medium text-fd-foreground sm:ms-auto">
      <Sparkles className="size-3 text-fd-primary" aria-hidden="true" />
      {isZh ? '非官方社区教程' : 'Unofficial community guide'}
    </span>
  );
}
