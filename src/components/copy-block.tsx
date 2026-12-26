import type { ReactNode } from 'react';
import { CopyButton } from '@/components/copy-button';

export interface CopyBlockProps {
  text: string;
  lang?: 'zh' | 'en';
  title?: ReactNode;
  /** 是否显示终端提示符 */
  prompt?: boolean;
  tone?: 'paper' | 'ink' | 'blue';
  className?: string;
  what?: string;
}

const TONE: Record<NonNullable<CopyBlockProps['tone']>, string> = {
  paper:
    'border-fd-border bg-fd-card text-fd-foreground',
  ink: 'border-white/15 bg-[#1B1B1B] text-[#F8F6F2]',
  blue: 'border-[#2A58C0]/30 bg-[#2A58C0] text-white',
};

const BUTTON_TONE: Record<NonNullable<CopyBlockProps['tone']>, string> = {
  paper:
    'border border-fd-border bg-fd-muted/70 text-fd-foreground hover:border-fd-primary/45 hover:text-fd-primary',
  ink: 'border border-white/20 bg-white/10 text-[#F8F6F2] hover:bg-white/20',
  blue: 'border border-white/25 bg-white/15 text-white hover:bg-white/25',
};

const PROMPT_TONE: Record<NonNullable<CopyBlockProps['tone']>, string> = {
  paper: 'text-fd-primary',
  ink: 'text-[#F6C862]',
  blue: 'text-[#F8D58C]',
};

/**
 * 可一键复制的代码 / 命令块。
 */
export function CopyBlock({
  text,
  lang = 'zh',
  title,
  prompt = true,
  tone = 'paper',
  className = '',
  what,
}: CopyBlockProps) {
  const lines = text.split('\n');

  return (
    <div className={`overflow-hidden rounded-xl border ${TONE[tone]} ${className}`}>
      <div className="flex items-center justify-between gap-3 border-b border-current/10 px-3.5 py-2">
        <span
          className={`truncate font-mono text-[11px] font-medium ${
            tone === 'paper' ? 'text-fd-muted-foreground' : 'opacity-80'
          }`}
        >
          {title ?? (prompt ? (lang === 'zh' ? '终端' : 'Terminal') : 'code')}
        </span>
        <CopyButton
          text={text}
          lang={lang}
          what={what ?? (lang === 'zh' ? '复制代码' : 'Copy code')}
          className={BUTTON_TONE[tone]}
        />
      </div>
      <pre className="overflow-x-auto px-3.5 py-3 font-mono text-[12.5px] leading-relaxed sm:text-[13px]">
        <code>
          {lines.map((line, index) => (
            <span key={`${index}-${line}`} className="block whitespace-pre-wrap break-words">
              {prompt && !line.startsWith('/') ? (
                <span className={PROMPT_TONE[tone]} aria-hidden="true">
                  ${' '}
                </span>
              ) : null}
              {line}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
