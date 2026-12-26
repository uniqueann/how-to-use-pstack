import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PstackLogo } from '@/components/pstack-logo';
import { BASE_PATH } from '@/lib/site';

export default function RootEntryPage() {
  const redirectScript = `(function(){try{var l=(navigator.language||'zh').toLowerCase().indexOf('zh')===0?'zh':'en';var b=${JSON.stringify(BASE_PATH)};window.location.replace(b+'/'+l+'/');}catch(e){}})();`;

  return (
    <main className="ps-paper-glow ps-hero-glow flex min-h-screen flex-1 flex-col items-center justify-center px-6 py-16">
      <script dangerouslySetInnerHTML={{ __html: redirectScript }} />

      <div className="ps-card w-full max-w-lg p-8 text-center">
        <div className="mb-4 inline-flex items-center justify-center rounded-2xl border border-fd-border bg-fd-muted/60 p-3">
          <PstackLogo className="size-11" />
        </div>

        <p className="ps-title mb-2 text-xs font-bold tracking-[0.16em] text-fd-primary uppercase">
          Unofficial Community Guide · 非官方社区教程
        </p>
        <h1 className="ps-display mb-3 text-3xl text-fd-foreground sm:text-4xl">
          How to Use pstack
        </h1>
        <p className="mb-8 text-sm leading-relaxed text-fd-muted-foreground">
          正在为你匹配语言环境… 如果浏览器未自动跳转，请手动选择中文或英文教程。
          <br />
          Redirecting to your preferred language… Choose a track below if automatic redirect is disabled.
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          <Link
            href="/zh/"
            className="ps-press inline-flex items-center justify-center gap-2 rounded-xl bg-[#2A58C0] px-4 py-3 text-sm font-semibold text-white hover:bg-[#21479E]"
          >
            进入中文教程
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="/en/"
            className="ps-press inline-flex items-center justify-center gap-2 rounded-xl border border-fd-border bg-fd-card px-4 py-3 text-sm font-semibold text-fd-foreground hover:border-fd-primary/50 hover:text-fd-primary"
          >
            Enter English Guide
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
