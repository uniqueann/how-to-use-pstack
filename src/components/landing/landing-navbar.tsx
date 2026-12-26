'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Menu, Search, X } from 'lucide-react';
import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { ThemeSwitch } from 'fumadocs-ui/layouts/shared/slots/theme-switch';
import { PstackLogo } from '@/components/pstack-logo';
import { SOURCE_REPO_URL } from '@/lib/site';

export interface LandingNavbarProps {
  lang: 'zh' | 'en';
}

function GitHubIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function LandingNavbar({ lang }: LandingNavbarProps) {
  const isZh = lang === 'zh';
  const { setOpenSearch } = useSearchContext();
  const [mobileOpen, setMobileOpen] = useState(false);

  const sectionLinks = [
    { href: '#why', label: isZh ? '为什么' : 'Why' },
    { href: '#start', label: isZh ? '四步上手' : '4 Steps' },
    { href: '#map', label: isZh ? '技能地图' : 'Skill Map' },
    { href: '#picker', label: isZh ? '选技能' : 'Router' },
    { href: '#faq', label: isZh ? 'FAQ' : 'FAQ' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-fd-border bg-fd-background/88 backdrop-blur-md">
      <div className="mx-auto flex h-15 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href={`/${lang}/`}
          className="inline-flex shrink-0 items-center gap-2 font-semibold tracking-tight text-fd-foreground transition-opacity hover:opacity-85"
        >
          <PstackLogo className="size-7 shrink-0" />
          <span className="ps-title whitespace-nowrap text-[15px] font-extrabold sm:text-base">
            {isZh ? 'pstack 实战指南' : 'pstack Field Guide'}
          </span>
          <span className="hidden rounded-full border border-fd-border bg-fd-card px-2 py-0.5 font-mono text-[10px] font-medium text-fd-muted-foreground lg:inline-block">
            非官方 · Unofficial
          </span>
        </Link>

        <nav
          aria-label={isZh ? '落地页导航' : 'Landing navigation'}
          className="hidden items-center gap-0.5 lg:flex"
        >
          {sectionLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-foreground"
            >
              {item.label}
            </a>
          ))}
          <Link
            href={`/${lang}/docs/`}
            className="rounded-lg px-2.5 py-1.5 text-[13px] font-semibold text-fd-primary transition-colors hover:bg-fd-accent"
          >
            {isZh ? '文档' : 'Docs'}
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => setOpenSearch(true)}
            title={isZh ? '搜索教程与技能 (⌘K)' : 'Search guides & skills (⌘K)'}
            aria-label={isZh ? '搜索教程与技能' : 'Search guides and skills'}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-fd-border bg-fd-card px-2.5 text-xs text-fd-muted-foreground transition-colors hover:border-fd-primary/45 hover:text-fd-foreground"
          >
            <Search className="size-3.5 shrink-0 text-fd-primary" aria-hidden="true" />
            <kbd className="hidden font-mono text-[10px] xl:inline-block">⌘K</kbd>
          </button>

          <div
            role="group"
            aria-label={isZh ? '语言切换' : 'Language switcher'}
            className="hidden h-9 items-center rounded-lg border border-fd-border bg-fd-card p-0.5 text-xs sm:inline-flex"
          >
            <Link
              href="/zh/"
              className={`rounded-md px-2 py-1 font-semibold transition-colors ${
                isZh ? 'bg-fd-primary text-white dark:text-[#101010]' : 'text-fd-muted-foreground hover:text-fd-foreground'
              }`}
            >
              中文
            </Link>
            <Link
              href="/en/"
              className={`rounded-md px-2 py-1 font-semibold transition-colors ${
                !isZh ? 'bg-fd-primary text-white dark:text-[#101010]' : 'text-fd-muted-foreground hover:text-fd-foreground'
              }`}
            >
              EN
            </Link>
          </div>

          <ThemeSwitch mode="light-dark" className="border-fd-border bg-fd-card" />

          <a
            href={SOURCE_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={isZh ? 'pstack 源仓库（GitHub）' : 'pstack source repository on GitHub'}
            className="hidden size-9 items-center justify-center rounded-lg border border-fd-border bg-fd-card text-fd-muted-foreground transition-colors hover:border-fd-primary/45 hover:text-fd-foreground sm:inline-flex"
          >
            <GitHubIcon className="size-4" />
          </a>

          <Link
            href="#start"
            className="ps-press hidden h-9 items-center gap-1.5 rounded-lg bg-[#2A58C0] px-3.5 text-xs font-semibold text-white hover:bg-[#21479E] md:inline-flex"
          >
            <span>{isZh ? '开始上手' : 'Start'}</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={isZh ? '展开导航菜单' : 'Toggle navigation menu'}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border border-fd-border bg-fd-card text-fd-muted-foreground lg:hidden"
          >
            {mobileOpen ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-fd-border bg-fd-background px-4 py-3 lg:hidden">
          <nav aria-label={isZh ? '移动端导航' : 'Mobile navigation'} className="grid grid-cols-2 gap-1.5">
            {sectionLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
              >
                {item.label}
              </a>
            ))}
            <Link
              href={`/${lang}/docs/`}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-fd-primary transition-colors hover:bg-fd-accent"
            >
              {isZh ? '文档总览' : 'Docs'}
            </Link>
            <Link
              href={isZh ? '/en/' : '/zh/'}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
            >
              {isZh ? 'Switch to English' : '切换至中文'}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
