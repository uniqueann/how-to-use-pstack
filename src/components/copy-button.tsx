'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

export interface CopyButtonProps {
  text: string;
  lang?: 'zh' | 'en';
  /** 可访问标签前缀，如「复制命令」 */
  what?: string;
  className?: string;
  showLabel?: boolean;
}

async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // 退回到 execCommand 路径
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function CopyButton({
  text,
  lang = 'zh',
  what,
  className = '',
  showLabel = true,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isZh = lang === 'zh';

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const handleCopy = async () => {
    const ok = await writeClipboard(text);
    if (!ok) return;
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  const actionLabel = what ?? (isZh ? '复制' : 'Copy');
  const stateLabel = copied
    ? isZh
      ? '已复制'
      : 'Copied'
    : actionLabel;

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`${stateLabel}：${text.slice(0, 60)}`}
      title={stateLabel}
      className={`ps-press inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${className}`}
      data-copied={copied ? 'true' : 'false'}
    >
      {copied ? (
        <Check className="size-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <Copy className="size-3.5 shrink-0" aria-hidden="true" />
      )}
      {showLabel ? <span>{stateLabel}</span> : null}
    </button>
  );
}
