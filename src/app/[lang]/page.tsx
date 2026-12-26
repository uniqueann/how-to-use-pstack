import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  GitBranch,
  ListChecks,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  Terminal,
  Users,
  Wand2,
} from 'lucide-react';
import { CopyBlock } from '@/components/copy-block';
import { CopyButton } from '@/components/copy-button';
import { FaqAccordion } from '@/components/landing/faq-accordion';
import { HeroCollage } from '@/components/landing/hero-collage';
import { LandingNavbar } from '@/components/landing/landing-navbar';
import { PstackLogo } from '@/components/pstack-logo';
import { HarnessInstallGenerator } from '@/components/interactive/harness-install-generator';
import { ScenarioSkillPicker } from '@/components/interactive/scenario-skill-picker';
import { SetupBudgetSimulator } from '@/components/interactive/setup-budget-simulator';
import { PLAYBOOK_COUNT } from '@/data/playbooks';
import {
  FAMILIES,
  FAMILY_ORDER,
  PRINCIPLE_COUNT,
  SKILL_COUNT,
  skillsByFamily,
} from '@/data/skills';
import { TONE_SOLID, TONE_TAG, type Tone } from '@/data/tone';
import {
  INSTALL_COMMAND,
  LAST_UPDATED,
  LICENSE_URL,
  REPO_URL,
  SITE_URL,
  SOURCE_COMMIT,
  SOURCE_DATE,
  SOURCE_REPO_URL,
  UPSTREAM_URL,
} from '@/lib/site';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const zh = lang !== 'en';

  const title = zh
    ? 'How to Use pstack · pstack 中英双语实战教程'
    : 'How to Use pstack · Bilingual Field Guide';
  const description = zh
    ? '非官方社区教程：从安装、/setup-pstack 预算、/poteto-mode 与 22 个 playbook，到 60 个技能、24 条原则与多模型评审，中英双语带你严谨地用 pstack。'
    : 'Unofficial community guide to pstack: install, /setup-pstack budgets, /poteto-mode and 22 playbooks, all 60 skills, 24 principles, and multi-model review — in Chinese and English.';

  return {
    title,
    description,
    alternates: {
      canonical: `/${zh ? 'zh' : 'en'}/`,
      languages: { 'zh-CN': '/zh/', en: '/en/' },
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${zh ? 'zh' : 'en'}/`,
      siteName: 'How to Use pstack',
      locale: zh ? 'zh_CN' : 'en_US',
      type: 'website',
      images: [
        {
          url: '/og.png',
          width: 1200,
          height: 630,
          alt: zh ? 'How to Use pstack · 中英双语实战教程' : 'How to Use pstack · Bilingual Field Guide',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og.png'],
    },
  };
}

const MARQUEE_ITEMS = [
  '/poteto-mode',
  '/how',
  '/why',
  '/teach',
  '/architect',
  '/sharpen',
  '/arena',
  '/interrogate',
  '/swarm',
  '/tdd',
  '/unslop',
  '/no-comments',
  '/prove-it-works',
  '/benchmark-checklist',
  '/create-verification-skill',
  '/show-me-your-work',
  '/reflect',
  '/correct',
];

const DARK_TONE_SET = new Set(['blue', 'green', 'purple', 'ink']);

function chipClass(tone: Tone) {
  return DARK_TONE_SET.has(tone)
    ? 'border-white/20 bg-white/12 text-white'
    : 'border-[#1B1B1B]/15 bg-[#1B1B1B]/10 text-[#1B1B1B]';
}

export default async function LangLandingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: 'zh' | 'en' = lang === 'en' ? 'en' : 'zh';
  const isZh = locale === 'zh';

  const step3Prompt = isZh
    ? '/poteto-mode 导出在重试途中会写重复行。先复现，再修复并验证。\n完成标准：60k 行的夹具完整导出、无重复行；给我看修复前后的行数。'
    : '/poteto-mode the csv export drops its last row since yesterday’s deploy. failing job id is 4812. repro first, then fix.\ndone means the 60k-row fixture exports every row. show me the row counts before and after.';

  const steps = [
    {
      id: 'step-install',
      num: '1',
      tone: 'blue' as const,
      zhTitle: '安装到你的 harness',
      enTitle: 'Install into your harness',
      zhDesc:
        'Cursor 里一条 `/add-plugin pstack`；Claude Code 走插件市场；其余大多数 harness 用 skills CLI。选你的 harness，直接复制生成的命令。',
      enDesc:
        'One `/add-plugin pstack` in Cursor, the plugin marketplace in Claude Code, or the skills CLI almost everywhere else. Pick your harness and copy the generated commands.',
    },
    {
      id: 'step-budget',
      num: '2',
      tone: 'purple' as const,
      zhTitle: '跑 /setup-pstack，定模型与推理预算',
      enTitle: 'Run /setup-pstack to pick models and budget',
      zhDesc:
        '它会探测你可用的模型、问你选 large / medium / small 预算，再把 9 个角色的模型映射写成规则文件。下面的模拟器实时演示不同预算会写出什么。',
      enDesc:
        'It detects the models you can run, asks for a large / medium / small budget, then writes the model mapping for 9 roles. The simulator below shows what each budget writes.',
    },
    {
      id: 'step-prompt',
      num: '3',
      tone: 'coral' as const,
      zhTitle: '用 /poteto-mode 说出目标与验收标准',
      enTitle: 'State the goal and finish condition with /poteto-mode',
      zhDesc:
        '不用列技能名。一个能通过或失败的完成标准，加上你已知的线索与真实约束就够——playbook 会补齐剩下的步骤。',
      enDesc:
        'Don’t list skills. A checkable finish condition plus what you already know and your real constraints is enough — the playbook supplies the rest of the steps.',
    },
    {
      id: 'step-proof',
      num: '4',
      tone: 'green' as const,
      zhTitle: '看证据，并把这次教训留下',
      enTitle: 'Read the evidence, then keep the lesson',
      zhDesc:
        '交付时看真实产物；离开或跑长任务前，把验证和记录都交给技能；收工后把教训写回技能与仓库。',
      enDesc:
        'Read the real artifact at handoff. Before stepping away, let skills keep the proof and the decision trail. After the task, write the lesson back into skills and the repo.',
    },
  ];

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-fd-background text-fd-foreground">
      <LandingNavbar lang={locale} />

      <main className="flex-1">
        {/* ───────── Hero ───────── */}
        <section className="ps-paper-glow relative overflow-hidden border-b border-fd-border">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-18 lg:grid-cols-[1.06fr_0.94fr] lg:gap-6 lg:pt-18 lg:pb-22">
            <div className="relative z-10">
              <h1 className="ps-display ps-balance text-[clamp(2.55rem,7.2vw,4.5rem)] text-fd-foreground">
                {isZh ? (
                  <>
                    少写代码，
                    <br />
                    写
                    <span className="ps-underline text-[#2A58C0] dark:text-[#9DB8FF]">
                      对的代码
                    </span>
                    。
                  </>
                ) : (
                  <>
                    Write less.
                    <br />
                    Prove{' '}
                    <span className="ps-underline text-[#2A58C0] dark:text-[#9DB8FF]">
                      it works
                    </span>
                    .
                  </>
                )}
              </h1>

              <p className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-fd-muted-foreground sm:text-base">
                {isZh ? (
                  <>
                    pstack 把{' '}
                    <strong className="font-semibold text-fd-foreground">
                      {SKILL_COUNT} 个工程技能、{PLAYBOOK_COUNT} 个 playbook 与{' '}
                      {PRINCIPLE_COUNT} 条原则
                    </strong>{' '}
                    装进 Cursor、Claude Code、Codex 等 harness。一条命令安装；用{' '}
                    <code className="rounded-md border border-fd-border bg-fd-card px-1.5 py-0.5 font-mono text-[0.9em] text-fd-foreground">
                      /poteto-mode
                    </code>{' '}
                    把「说清目标 + 验收标准」变成可验证的工程交付。
                  </>
                ) : (
                  <>
                    pstack packs{' '}
                    <strong className="font-semibold text-fd-foreground">
                      {SKILL_COUNT} engineering skills, {PLAYBOOK_COUNT} playbooks, and{' '}
                      {PRINCIPLE_COUNT} principles
                    </strong>{' '}
                    into Cursor, Claude Code, Codex, and other harnesses. Install with one
                    command; under{' '}
                    <code className="rounded-md border border-fd-border bg-fd-card px-1.5 py-0.5 font-mono text-[0.9em] text-fd-foreground">
                      /poteto-mode
                    </code>
                    , “state the goal and finish condition” becomes verifiable engineering
                    work.
                  </>
                )}
              </p>

              {/* 一键安装命令 */}
              <div className="mt-7 max-w-xl">
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1B1B1B] text-[#F8F6F2] shadow-[0_24px_44px_-26px_rgba(27,27,27,0.65)]">
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-2">
                    <span className="font-mono text-[11px] text-white/60">
                      {isZh
                        ? '终端里先跑这一条 · skills CLI 会列出全部技能让你勾选'
                        : 'Start here in your terminal · the skills CLI lists every skill to pick'}
                    </span>
                    <span className="flex shrink-0 gap-1" aria-hidden="true">
                      <i className="size-2 rounded-full bg-[#F4B63F]" />
                      <i className="size-2 rounded-full bg-[#EC6A52]" />
                      <i className="size-2 rounded-full bg-[#35A374]" />
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 px-4 py-3">
                    <span className="font-mono text-sm font-semibold text-[#F6C862]" aria-hidden="true">
                      $
                    </span>
                    <code className="min-w-0 flex-1 overflow-x-auto font-mono text-[13px] whitespace-nowrap sm:text-sm">
                      {INSTALL_COMMAND}
                    </code>
                    <CopyButton
                      text={INSTALL_COMMAND}
                      lang={locale}
                      what={isZh ? '复制' : 'Copy'}
                      className="shrink-0 border border-white/20 bg-white/10 text-[#F8F6F2] hover:bg-white/20"
                    />
                  </div>
                </div>

                <p className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-fd-muted-foreground">
                  <span>{isZh ? 'Cursor 里也可以直接发' : 'In Cursor you can also send'}</span>
                  <code className="rounded-md border border-fd-border bg-fd-card px-1.5 py-0.5 font-mono text-[11.5px] text-fd-foreground">
                    /add-plugin pstack
                  </code>
                  <span className="text-fd-border" aria-hidden="true">·</span>
                  <a href="#start" className="font-semibold text-fd-primary hover:underline">
                    {isZh ? '8 种 harness 安装方式 ↓' : '8 harness install routes ↓'}
                  </a>
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#start"
                  className="ps-press inline-flex items-center justify-center gap-2 rounded-xl bg-[#2A58C0] px-5 py-3 text-sm font-semibold text-white hover:bg-[#21479E]"
                >
                  <span>{isZh ? '四步上手' : 'Start in 4 steps'}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <Link
                  href={`/${locale}/docs/`}
                  className="ps-press inline-flex items-center justify-center gap-2 rounded-xl border border-fd-border bg-fd-card px-5 py-3 text-sm font-semibold text-fd-foreground hover:border-fd-primary/50 hover:text-fd-primary"
                >
                  <BookOpen className="size-4 text-fd-primary" aria-hidden="true" />
                  <span>{isZh ? '读文档总览' : 'Read the docs'}</span>
                </Link>
                <a
                  href="#picker"
                  className="inline-flex items-center justify-center gap-1.5 px-2 py-2 text-sm font-semibold text-fd-foreground underline decoration-[#F4B63F] decoration-2 underline-offset-4 hover:text-fd-primary"
                >
                  {isZh ? '我该用哪个 skill？' : 'Which skill do I use?'}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-fd-muted-foreground">
                <span className="inline-flex items-baseline gap-1.5">
                  <strong className="font-mono text-sm font-bold text-fd-foreground">{SKILL_COUNT}</strong>
                  {isZh ? '个技能' : 'skills'}
                </span>
                <span className="inline-flex items-baseline gap-1.5">
                  <strong className="font-mono text-sm font-bold text-fd-foreground">{PLAYBOOK_COUNT}</strong>
                  playbooks
                </span>
                <span className="inline-flex items-baseline gap-1.5">
                  <strong className="font-mono text-sm font-bold text-fd-foreground">{PRINCIPLE_COUNT}</strong>
                  {isZh ? '条原则' : 'principles'}
                </span>
                <span className="inline-flex items-baseline gap-1.5">
                  <strong className="font-mono text-sm font-bold text-fd-foreground">10</strong>
                  {isZh ? '章官方指南中英对照' : 'guide chapters, bilingual'}
                </span>
              </div>

              <p className="mt-3 max-w-xl text-[11.5px] leading-relaxed text-fd-muted-foreground">
                <span className="me-2 inline-flex items-center rounded-full border border-[#A8720F]/30 bg-[#F4B63F]/20 px-2 py-0.5 font-semibold text-[#7A5207] dark:border-[#F6C862]/35 dark:bg-[#F6C862]/15 dark:text-[#F9D98A]">
                  {isZh ? '非官方社区教程' : 'Unofficial community guide'}
                </span>
                {isZh
                  ? `与 backnotprop/pstack 作者及 Cursor 无隶属关系。内容整理自源仓库 @${SOURCE_COMMIT}（${SOURCE_DATE}），本站同步于 ${LAST_UPDATED}。`
                  : `Not affiliated with the backnotprop/pstack authors or Cursor. Compiled from the source repo @${SOURCE_COMMIT} (${SOURCE_DATE}); this site synced ${LAST_UPDATED}.`}
              </p>
            </div>

            <HeroCollage lang={locale} />
          </div>
        </section>

        {/* ───────── 跑马灯技能带 ───────── */}
        <div className="ps-marquee overflow-hidden border-b border-fd-border bg-[#2A58C0] py-2.5 text-white" aria-hidden="true">
          <div className="ps-marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {MARQUEE_ITEMS.map((item) => (
                  <span
                    key={`${copy}-${item}`}
                    className="inline-flex items-center gap-5 px-3 font-mono text-xs font-semibold tracking-wide sm:text-[13px]"
                  >
                    <span>{item}</span>
                    <span className="size-1.5 rotate-45 bg-[#F4B63F]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ───────── 为什么 pstack ───────── */}
        <section id="why" className="scroll-mt-20 border-b border-fd-border bg-fd-background">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <div className="mb-9 max-w-3xl">
              <h2 className="ps-display ps-balance text-[clamp(1.9rem,4.3vw,2.9rem)] text-fd-foreground">
                {isZh ? '为什么是 pstack？' : 'Why pstack?'}
              </h2>
              <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-fd-muted-foreground sm:text-base">
                {isZh
                  ? 'AI 写得多很容易，难的是写完敢让人看。pstack 是 Poteto 在 Cursor 每天用来交付高质量代码的同一套技能——目标不是写更多行，而是写更少、但每一行都被证明过。'
                  : 'AI can write a lot easily. Writing code you’re glad to put in front of a reviewer is the hard part. pstack is the same skill set Poteto uses daily at Cursor to ship high-quality code — the goal isn’t more lines, it’s fewer lines, each one proven.'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
              {/* 反 slop（蓝，大卡） */}
              <article className="relative overflow-hidden rounded-3xl bg-[#2A58C0] p-6 text-white shadow-[0_26px_50px_-32px_rgba(42,88,192,0.75)] md:col-span-7 sm:p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-white/25 bg-white/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold">
                    {isZh ? '反 slop' : 'Anti-slop'}
                  </span>
                  {['/unslop', '/no-comments', '/no-prose'].map((cmd) => (
                    <code key={cmd} className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                      {cmd}
                    </code>
                  ))}
                </div>
                <h3 className="ps-display mt-4 max-w-[20ch] text-[clamp(1.7rem,3.4vw,2.35rem)] text-white">
                  {isZh ? '写得更少，每一行都站得住。' : 'Less code. Every line earns its place.'}
                </h3>
                <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-white/88">
                  {isZh
                    ? '吞吐量高、质量差不是目标。pstack 把「能删就不加」「先删再加」「测行为不测实现」「只留会改变决策的文字」这些纪律做成了可执行、可复查的技能。'
                    : 'Throughput without quality is not the goal. pstack turns “delete before you add”, “test behavior, not implementation”, and “keep only prose that changes a decision” into skills an agent actually executes.'}
                </p>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-white/90">
                  {(isZh
                    ? [
                        '`/unslop` 去掉文案、提交信息与 PR 描述里的 AI 腔',
                        '`/no-comments` 让没写过这段代码的审阅者清理注释，`/no-prose` 把规则里能编码成检查的文字删掉',
                        '原则「懒惰协议」「先减后加」：能删就不加，先删再加',
                      ]
                    : [
                        '`/unslop` cuts AI tells from prose, commit messages, and PR descriptions',
                        '`/no-comments` has a reviewer who didn’t write the code clean up comments; `/no-prose` deletes rules that code can enforce',
                        'Laziness Protocol & Subtract Before You Add: delete first, then build on the simpler base',
                      ]
                  ).map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <span className="mt-1 size-1.5 shrink-0 rounded-full bg-[#F4B63F]" aria-hidden="true" />
                      <span>{line.replaceAll('`', '')}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/15 pt-4 text-xs font-semibold">
                  <Link href={`/${locale}/docs/skills/build-and-clean/`} className="inline-flex items-center gap-1 text-white hover:text-[#F4B63F]">
                    <span>{isZh ? '实现与清理技能详解' : 'Build & clean skills'}</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                  <Link href={`/${locale}/docs/principles/`} className="inline-flex items-center gap-1 text-white/85 hover:text-[#F4B63F]">
                    <span>{isZh ? '24 条原则' : '24 principles'}</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {/* 总调度（黄） */}
              <article className="relative overflow-hidden rounded-3xl bg-[#F4B63F] p-6 text-[#1B1B1B] shadow-[0_26px_50px_-32px_rgba(160,110,20,0.65)] md:col-span-5 sm:p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <code className="rounded-full border border-[#1B1B1B]/15 bg-[#1B1B1B]/10 px-2.5 py-0.5 font-mono text-[11px] font-bold">
                    /poteto-mode
                  </code>
                  <span className="text-[11px] font-semibold text-[#1B1B1B]/70">
                    {isZh ? `${PLAYBOOK_COUNT} 个 playbook` : `${PLAYBOOK_COUNT} playbooks`}
                  </span>
                </div>
                <h3 className="ps-display mt-4 text-[clamp(1.65rem,3.2vw,2.15rem)] text-[#1B1B1B]">
                  {isZh ? '一个入口，22 条工程路线。' : 'One front door. 22 engineering routes.'}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#1B1B1B]/80">
                  {isZh
                    ? '说清目标与验收标准，它把任务匹配到一个 playbook，把步骤抄进待办清单，再按步骤需要调用其他技能。你不用背技能名。'
                    : 'State the goal and finish condition. It matches a playbook, copies its steps into the todo list, and calls the other skills as each step fires. No skill names to memorize.'}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {['bug-fix', 'feature', 'investigation', 'refactoring', 'prototype', 'babysit', 'shipping', 'hillclimb', 'opening-a-pr'].map((p) => (
                    <span
                      key={p}
                      className="rounded-lg border border-[#1B1B1B]/15 bg-[#FFF7E4]/60 px-2 py-0.5 font-mono text-[11px] font-semibold"
                    >
                      {p}
                    </span>
                  ))}
                  <span className="rounded-lg border border-[#1B1B1B]/15 bg-[#1B1B1B]/10 px-2 py-0.5 font-mono text-[11px] font-semibold">
                    +13
                  </span>
                </div>
                <div className="mt-5 border-t border-[#1B1B1B]/15 pt-4 text-xs font-semibold">
                  <Link href={`/${locale}/docs/core/poteto-mode/`} className="inline-flex items-center gap-1 text-[#1B1B1B] hover:underline">
                    <span>{isZh ? '读 /poteto-mode 指南' : 'Read the /poteto-mode guide'}</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {/* 多模型评审（绿） */}
              <article className="relative overflow-hidden rounded-3xl bg-[#1F7A58] p-6 text-white shadow-[0_26px_50px_-32px_rgba(20,90,65,0.7)] md:col-span-4">
                <div className="flex items-center gap-2">
                  <Users className="size-4 text-white/85" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-semibold text-white/85">/arena · /interrogate · /swarm</span>
                </div>
                <h3 className="ps-display mt-3 text-[clamp(1.45rem,2.8vw,1.9rem)] text-white">
                  {isZh ? '不靠一个模型的声音。' : 'Not one model’s opinion.'}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/88">
                  {isZh
                    ? '评审面板让不同厂商的模型各自运行去打破改动，只留能复现的发现；/arena 让多个候选同题竞争，再融合最好的部分。'
                    : 'Review panels send different vendors’ models to break the change with real runs; only reproducible findings survive. /arena races candidates on one brief, then grafts the best parts.'}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {[
                    { l: 'F', n: 'Fable 5.2', c: '#EC6A52' },
                    { l: 'O', n: 'Opus 5.5', c: '#7A9BF5' },
                    { l: 'G', n: 'Gemini 4 Neon', c: '#A58FF5' },
                  ].map((m) => (
                    <span key={m.n} className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 py-0.5 ps-1 pe-2 text-[11px] font-semibold">
                      <span className="flex size-5 items-center justify-center rounded-full font-mono text-[10px] font-bold text-[#1B1B1B]" style={{ backgroundColor: m.c }}>{m.l}</span>
                      {m.n}
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-[11px] text-white/70">
                  {isZh ? '默认面板，可在 /setup-pstack 改' : 'Default panel; change it in /setup-pstack'}
                </p>
                <div className="mt-4 border-t border-white/15 pt-3.5 text-xs font-semibold">
                  <Link href={`/${locale}/docs/skills/verify-and-review/`} className="inline-flex items-center gap-1 text-white hover:text-[#F4B63F]">
                    <span>{isZh ? '验证与评审技能' : 'Verify & review skills'}</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {/* 真实验证（珊瑚） */}
              <article className="relative overflow-hidden rounded-3xl bg-[#EC6A52] p-6 text-[#1B1B1B] shadow-[0_26px_50px_-32px_rgba(180,70,45,0.65)] md:col-span-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-[#1B1B1B]/80" aria-hidden="true" />
                  <code className="rounded-full border border-[#1B1B1B]/15 bg-[#1B1B1B]/10 px-2.5 py-0.5 font-mono text-[11px] font-bold">
                    /prove-it-works
                  </code>
                </div>
                <h3 className="ps-display mt-3 text-[clamp(1.45rem,2.8vw,1.9rem)] text-[#1B1B1B]">
                  {isZh ? '先证明，再交付。' : 'Prove it before you ship it.'}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#1B1B1B]/80">
                  {isZh
                    ? '「能编译」不算证据。跑真实流程、读实际写进去的值才算。/create-verification-skill 让 agent 像用户一样驱动 app；/benchmark-checklist 在相信任何一个数字前先过 7 问。'
                    : '“It compiles” is not evidence. Running the real flow and reading the written value is. /create-verification-skill lets agents drive the app like a user; /benchmark-checklist vets any measured number with seven questions.'}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {['/create-verification-skill', '/create-formal-verification-skill', '/benchmark-checklist'].map((c) => (
                    <code key={c} className="rounded-lg border border-[#1B1B1B]/15 bg-[#FFF1EC]/55 px-2 py-0.5 font-mono text-[10.5px] font-semibold">
                      {c}
                    </code>
                  ))}
                </div>
                <div className="mt-4 border-t border-[#1B1B1B]/15 pt-3.5 text-xs font-semibold">
                  <Link href={`/${locale}/docs/skills/verify-and-review/`} className="inline-flex items-center gap-1 text-[#1B1B1B] hover:underline">
                    <span>{isZh ? '看验证技能怎么落地' : 'How verification skills work'}</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {/* 把教训留下（粉） */}
              <article className="relative overflow-hidden rounded-3xl bg-[#EC6FA7] p-6 text-[#1B1B1B] shadow-[0_26px_50px_-32px_rgba(180,70,120,0.6)] md:col-span-4">
                <div className="flex items-center gap-2">
                  <GitBranch className="size-4 text-[#1B1B1B]/80" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-semibold text-[#1B1B1B]/75">/reflect · /correct</span>
                </div>
                <h3 className="ps-display mt-3 text-[clamp(1.45rem,2.8vw,1.9rem)] text-[#1B1B1B]">
                  {isZh ? '把教训留在仓库里。' : 'Leave the lesson in the repo.'}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#1B1B1B]/80">
                  {isZh
                    ? '同一个错误不该纠正第二遍。/reflect 把一次会话的经验落到技能修改上；/correct 把反复出现的错误变成架构、类型、lint 或测试，让下一轮 agent 犯不了。'
                    : 'The same mistake shouldn’t need a second correction. /reflect turns a session’s lessons into skill edits; /correct encodes repeated mistakes as architecture, types, lints, or tests so the next run can’t repeat them.'}
                </p>
                <div className="mt-4 border-t border-[#1B1B1B]/15 pt-3.5 text-xs font-semibold">
                  <Link href={`/${locale}/docs/skills/reflect-and-improve/`} className="inline-flex items-center gap-1 text-[#1B1B1B] hover:underline">
                    <span>{isZh ? '复盘与改进技能' : 'Reflect & improve skills'}</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ───────── 四步上手 ───────── */}
        <section id="start" className="scroll-mt-20 border-b border-fd-border bg-[#EFEAE1]/75 dark:bg-fd-muted/30">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <div className="mb-9 max-w-3xl">
              <h2 className="ps-display ps-balance text-[clamp(1.9rem,4.3vw,2.9rem)] text-fd-foreground">
                {isZh ? '四步，把 pstack 用起来。' : 'Four steps to working pstack.'}
              </h2>
              <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-fd-muted-foreground sm:text-base">
                {isZh
                  ? '安装只需要一分钟；真正改变工作方式的是第 3 步——把「验收标准」说出口。每一步都有可复制的命令或交互式工具。'
                  : 'Install takes a minute. Step 3 is what changes how you work: saying the finish condition out loud. Every step has a copyable command or an interactive tool.'}
              </p>
            </div>

            <ol className="space-y-5">
              {steps.map((step) => (
                <li key={step.id} id={step.id} className="ps-card scroll-mt-24 p-5 sm:p-6 lg:p-7">
                  <div className="flex items-start gap-4">
                    <span
                      className={`ps-title flex size-10 shrink-0 items-center justify-center rounded-2xl text-lg font-extrabold ${TONE_SOLID[step.tone]}`}
                      aria-hidden="true"
                    >
                      {step.num}
                    </span>
                    <div className="min-w-0">
                      <h3 className="ps-title text-lg font-bold text-fd-foreground sm:text-xl">
                        {isZh ? step.zhTitle : step.enTitle}
                      </h3>
                      <p className="mt-1.5 max-w-[68ch] text-sm leading-relaxed text-fd-muted-foreground">
                        {isZh ? step.zhDesc : step.enDesc}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 lg:ms-14">
                    {step.id === 'step-install' ? (
                      <HarnessInstallGenerator lang={locale} />
                    ) : null}

                    {step.id === 'step-budget' ? (
                      <div className="space-y-3">
                        <SetupBudgetSimulator lang={locale} compact />
                        <p className="text-xs text-fd-muted-foreground">
                          <Link
                            href={`/${locale}/docs/getting-started/setup-pstack/`}
                            className="inline-flex items-center gap-1 font-semibold text-fd-primary hover:underline"
                          >
                            <span>{isZh ? '读完整 /setup-pstack 指南（9 个角色、重跑与旧规则替换）' : 'Full /setup-pstack guide (9 roles, reruns, legacy cleanup)'}</span>
                            <ArrowRight className="size-3.5" aria-hidden="true" />
                          </Link>
                        </p>
                      </div>
                    ) : null}

                    {step.id === 'step-prompt' ? (
                      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                        <div className="min-w-0 space-y-2">
                          <CopyBlock
                            text={step3Prompt}
                            lang={locale}
                            prompt={false}
                            tone="ink"
                            title={isZh ? '一条好 prompt（目标 + 验收标准）' : 'A good prompt (goal + finish condition)'}
                            what={isZh ? '复制 prompt' : 'Copy prompt'}
                          />
                          <p className="rounded-xl border border-[#C24B33]/25 bg-[#EC6A52]/10 px-3.5 py-2.5 text-xs leading-relaxed text-fd-foreground">
                            <span className="font-semibold">{isZh ? '留白：' : 'Leave out: '}</span>
                            {isZh
                              ? '先别写「怎么做」，也先别急着说你的原因猜测。让 agent 先复述问题；原因猜偏了会把搜索范围缩到你指的那一个点。'
                              : 'Skip the “how”, and hold your theory of the cause at first. Let the agent restate the problem; a wrong hunch narrows the search to where you pointed.'}
                          </p>
                        </div>

                        <div className="rounded-xl border border-fd-border bg-fd-card p-4">
                          <div className="text-sm font-semibold text-fd-foreground">
                            {isZh ? '一条好 prompt 的五件事' : 'Five things in a good prompt'}
                          </div>
                          <ul className="mt-3 space-y-2.5">
                            {[
                              {
                                icon: Target,
                                zh: ['目标', '说清哪里不对，或你想要什么'],
                                en: ['Goal', 'What’s wrong, or what you want'],
                              },
                              {
                                icon: CheckCircle2,
                                zh: ['验收标准', '一个能通过或失败的检查'],
                                en: ['Done check', 'Something that can pass or fail'],
                              },
                              {
                                icon: ListChecks,
                                zh: ['证据', '想看到的真实输出、写进去的值、截图或视频'],
                                en: ['Proof', 'Real output, stored value, screenshot, or video'],
                              },
                              {
                                icon: Sparkles,
                                zh: ['已知信息', '症状、复现步骤、日志行、链接'],
                                en: ['What you know', 'Symptom, repro step, log line, link'],
                              },
                              {
                                icon: Scale,
                                zh: ['真实约束', '「先复现」「先别改代码」「零行为变化」'],
                                en: ['Real constraints', '“repro first”, “don’t change code yet”, “zero behavior change”'],
                              },
                            ].map((row) => {
                              const Icon = row.icon;
                              const [label, desc] = isZh ? row.zh : row.en;
                              return (
                                <li key={label} className="flex items-start gap-2.5">
                                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg border border-fd-border bg-fd-muted/60 text-fd-primary">
                                    <Icon className="size-3.5" aria-hidden="true" />
                                  </span>
                                  <span className="text-xs leading-relaxed text-fd-muted-foreground">
                                    <strong className="font-semibold text-fd-foreground">{label}</strong> · {desc}
                                  </span>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    ) : null}

                    {step.id === 'step-proof' ? (
                      <div className="grid gap-3.5 md:grid-cols-3">
                        {[
                          {
                            tone: 'coral' as const,
                            zhTitle: '验证结果',
                            enTitle: 'Verify the result',
                            zhDesc: '/prove-it-works 对真实产物验证；/create-verification-skill 让 agent 像用户一样驱动 app，交付前自己证明一次。',
                            enDesc: '/prove-it-works checks the real artifact; /create-verification-skill gives agents a scripted way to drive the app and prove behavior.',
                            href: `/${locale}/docs/skills/verify-and-review/`,
                            zhLink: '验证与评审',
                            enLink: 'Verify & review',
                          },
                          {
                            tone: 'purple' as const,
                            zhTitle: '长任务与过夜',
                            enTitle: 'Long runs & overnight',
                            zhDesc: '/figure-it-out 设计可审计的运行；/show-me-your-work 把每次决定写入决策日志，早上用 /ketchup 快速补看。',
                            enDesc: '/figure-it-out designs an auditable run; /show-me-your-work logs each decision, and /ketchup catches you up in the morning.',
                            href: `/${locale}/docs/practice/overnight/`,
                            zhLink: '过夜运行',
                            enLink: 'Overnight runs',
                          },
                          {
                            tone: 'pink' as const,
                            zhTitle: '复盘与不再重犯',
                            enTitle: 'Reflect & stop repeating',
                            zhDesc: '/reflect 从一次会话提炼技能修改；/correct 把重复错误变成架构、类型、lint 或测试。',
                            enDesc: '/reflect turns a session into skill edits; /correct makes recurring mistakes impossible with architecture, types, lints, or tests.',
                            href: `/${locale}/docs/skills/reflect-and-improve/`,
                            zhLink: '复盘与改进',
                            enLink: 'Reflect & improve',
                          },
                        ].map((card) => (
                          <Link
                            key={card.zhTitle}
                            href={card.href}
                            className="group ps-lift block rounded-2xl border border-fd-border bg-fd-card p-4"
                          >
                            <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${TONE_TAG[card.tone]}`}>
                              {isZh ? card.zhTitle : card.enTitle}
                            </span>
                            <p className="mt-2.5 text-[13px] leading-relaxed text-fd-muted-foreground">
                              {isZh ? card.zhDesc : card.enDesc}
                            </p>
                            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-fd-primary">
                              {isZh ? card.zhLink : card.enLink}
                              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                            </span>
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── 技能地图 ───────── */}
        <section id="map" className="scroll-mt-20 border-b border-fd-border bg-fd-background">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <h2 className="ps-display ps-balance text-[clamp(1.9rem,4.3vw,2.9rem)] text-fd-foreground">
                  {isZh
                    ? `${SKILL_COUNT} 个技能，按你此刻要做的事分组。`
                    : `${SKILL_COUNT} skills, grouped by what you’re doing right now.`}
                </h2>
                <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-fd-muted-foreground sm:text-base">
                  {isZh
                    ? '不用一次记住全部。先看六类场景技能和 24 条原则；需要查某个命令时，去全量目录里搜索或筛选。'
                    : 'You don’t need to memorize them. Start with the six situation families and the 24 principles; when you need a command, search or filter the full catalog.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/${locale}/docs/reference/skills-catalog/`}
                  className="ps-press inline-flex items-center gap-1.5 rounded-xl border border-fd-border bg-fd-card px-3.5 py-2 text-xs font-semibold text-fd-foreground hover:border-fd-primary/50 hover:text-fd-primary"
                >
                  <span>{isZh ? '全量技能目录（可搜索）' : 'Full skills catalog (searchable)'}</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href={`/${locale}/docs/reference/playbook-cheatsheet/`}
                  className="ps-press inline-flex items-center gap-1.5 rounded-xl border border-fd-border bg-fd-card px-3.5 py-2 text-xs font-semibold text-fd-foreground hover:border-fd-primary/50 hover:text-fd-primary"
                >
                  <span>{isZh ? `Playbook 速查（${PLAYBOOK_COUNT}）` : `Playbook cheatsheet (${PLAYBOOK_COUNT})`}</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FAMILY_ORDER.map((familyId) => {
                const meta = FAMILIES[familyId];
                const count = skillsByFamily(familyId).length;
                const href = `/${locale}/docs/${meta.doc}/`;
                return (
                  <Link
                    key={familyId}
                    href={href}
                    className={`group ps-lift relative flex min-h-[228px] flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6 ${TONE_SOLID[meta.tone]}`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-[28px] leading-none font-extrabold tracking-tight sm:text-[32px]">
                            {count}
                          </span>
                          <span className="text-xs font-semibold opacity-80">
                            {isZh ? (familyId === 'principles' ? '条原则' : '个技能') : familyId === 'principles' ? 'principles' : 'skills'}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="size-5 shrink-0 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="ps-title mt-3 text-xl font-extrabold sm:text-[22px]">
                        {isZh ? meta.zh : meta.en}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed opacity-85">
                        {isZh ? meta.zhBlurb : meta.enBlurb}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {meta.samples.map((sample) => (
                        <code
                          key={sample}
                          className={`rounded-md border px-1.5 py-0.5 font-mono text-[10.5px] font-semibold ${chipClass(meta.tone)}`}
                        >
                          /{sample}
                        </code>
                      ))}
                    </div>
                  </Link>
                );
              })}

              {/* 一张「直接查」卡片，补齐网格 */}
              <div className="flex min-h-[228px] flex-col justify-between rounded-3xl border border-dashed border-fd-border bg-fd-card p-5 sm:p-6">
                <div>
                  <div className="flex items-center gap-2">
                    <Terminal className="size-5 text-fd-primary" aria-hidden="true" />
                    <span className="font-mono text-xs font-semibold text-fd-muted-foreground">
                      {isZh ? '三种交互速查' : 'Three interactive lookups'}
                    </span>
                  </div>
                  <h3 className="ps-title mt-3 text-xl font-extrabold text-fd-foreground">
                    {isZh ? '不用记，按场景查。' : 'Don’t memorize. Look it up.'}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-fd-muted-foreground">
                    {isZh
                      ? '按处境选技能、按 harness 生成安装命令、按预算实时预览 pstack-models.md。'
                      : 'Pick a skill by situation, generate install commands per harness, or preview pstack-models.md per budget.'}
                  </p>
                </div>
                <div className="mt-4 flex flex-col gap-1.5 text-xs font-semibold">
                  <a href="#picker" className="inline-flex items-center gap-1.5 text-fd-primary hover:underline">
                    <Wand2 className="size-3.5" aria-hidden="true" />
                    <span>{isZh ? '场景选技能' : 'Scenario router'}</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </a>
                  <a href="#step-install" className="inline-flex items-center gap-1.5 text-fd-primary hover:underline">
                    <Terminal className="size-3.5" aria-hidden="true" />
                    <span>{isZh ? '安装命令生成器' : 'Install command generator'}</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </a>
                  <a href="#step-budget" className="inline-flex items-center gap-1.5 text-fd-primary hover:underline">
                    <Sparkles className="size-3.5" aria-hidden="true" />
                    <span>{isZh ? '预算可视化' : 'Budget simulator'}</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── 场景选技能（交互） ───────── */}
        <section id="picker" className="scroll-mt-20 border-b border-fd-border bg-[#F4B63F]/[0.15] dark:bg-[#F4B63F]/[0.06]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <div className="mb-8 max-w-3xl">
              <h2 className="ps-display ps-balance text-[clamp(1.9rem,4.3vw,2.9rem)] text-fd-foreground">
                {isZh ? '不知道用哪个 skill？点一下你的场景。' : 'Not sure which skill? Tap your situation.'}
              </h2>
              <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-fd-muted-foreground sm:text-base">
                {isZh
                  ? '这是 /poteto-help 路由表的交互版：点一个最接近的处境，直接拿到推荐技能、带示例 prompt 的复制按钮和完整用法入口。'
                  : 'An interactive version of the /poteto-help routing table: pick the closest situation and get the skill, a copyable example prompt, and a link to the full guide.'}
              </p>
            </div>
            <ScenarioSkillPicker lang={locale} variant="landing" />
          </div>
        </section>

        {/* ───────── FAQ ───────── */}
        <section id="faq" className="scroll-mt-20 border-b border-fd-border bg-fd-background">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <h2 className="ps-display ps-balance text-[clamp(1.9rem,4.3vw,2.9rem)] text-fd-foreground">
                  {isZh ? '常见问题' : 'Frequently asked'}
                </h2>
                <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-fd-muted-foreground sm:text-base">
                  {isZh
                    ? '第一次用 pstack 最常卡住的几件事：要不要 Cursor、花不花 token、为什么模式消失了、模型设置为什么不生效。'
                    : 'The things people hit first: do you need Cursor, what it costs in tokens, why the mode faded, and why model settings didn’t apply.'}
                </p>
              </div>
              <Link
                href={`/${locale}/docs/reference/scenario-router/`}
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-fd-primary hover:underline"
              >
                <span>{isZh ? '跑歪了？看 8 条排错对照' : 'Run went wrong? 8 fixes'}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <FaqAccordion lang={locale} />
          </div>
        </section>
      </main>

      {/* ───────── Footer ───────── */}
      <footer className="bg-[#1B1B1B] text-[#F8F6F2]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_1.85fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <PstackLogo className="size-9" />
                <div>
                  <div className="ps-title text-lg leading-tight font-extrabold">
                    {isZh ? 'pstack 实战指南' : 'pstack Field Guide'}
                  </div>
                  <div className="font-mono text-[11px] text-white/55">
                    how-to-use-pstack.pages.dev
                  </div>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/72">
                {isZh
                  ? '少写代码，写对的代码——并且证明它有效。一份中英双语的 pstack 非官方社区教程。'
                  : 'Write less. Prove it works. An unofficial bilingual community guide to pstack.'}
              </p>

              <div className="mt-4 flex max-w-sm items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2">
                <code className="min-w-0 flex-1 overflow-x-auto font-mono text-xs whitespace-nowrap text-white/85">
                  $ {INSTALL_COMMAND}
                </code>
                <CopyButton
                  text={INSTALL_COMMAND}
                  lang={locale}
                  what={isZh ? '复制安装命令' : 'Copy install command'}
                  showLabel={false}
                  className="shrink-0 border border-white/20 bg-white/10 text-[#F8F6F2] hover:bg-white/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              <div>
                <div className="text-xs font-bold tracking-wide text-white/50 uppercase">
                  {isZh ? '学习路径' : 'Curriculum'}
                </div>
                <ul className="mt-3 space-y-2 text-sm text-white/78">
                  {[
                    [`/${locale}/docs/`, isZh ? '文档总览' : 'Docs overview'],
                    [`/${locale}/docs/getting-started/what-is-pstack/`, isZh ? 'pstack 是什么' : 'What is pstack'],
                    [`/${locale}/docs/getting-started/install-and-harness/`, isZh ? '安装与 harness 适配' : 'Install & harnesses'],
                    [`/${locale}/docs/getting-started/setup-pstack/`, isZh ? '模型与预算' : 'Models & budget'],
                    [`/${locale}/docs/core/poteto-mode/`, isZh ? '/poteto-mode 核心' : '/poteto-mode core'],
                    [`/${locale}/docs/principles/`, isZh ? '24 条原则' : '24 principles'],
                    [`/${locale}/docs/practice/recipes-and-pitfalls/`, isZh ? '配方与避坑' : 'Recipes & pitfalls'],
                  ].map(([href, label]) => (
                    <li key={href}>
                      <Link href={href} className="transition-colors hover:text-[#F4B63F]">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-xs font-bold tracking-wide text-white/50 uppercase">
                  {isZh ? '技能详解' : 'Skill guides'}
                </div>
                <ul className="mt-3 space-y-2 text-sm text-white/78">
                  {[
                    [`/${locale}/docs/skills/understand/`, isZh ? '理解与表达' : 'Understand & explain'],
                    [`/${locale}/docs/skills/design-and-plan/`, isZh ? '设计与规划' : 'Design & plan'],
                    [`/${locale}/docs/skills/build-and-clean/`, isZh ? '实现与清理' : 'Build & clean'],
                    [`/${locale}/docs/skills/verify-and-review/`, isZh ? '验证与评审' : 'Verify & review'],
                    [`/${locale}/docs/skills/reflect-and-improve/`, isZh ? '复盘与改进' : 'Reflect & improve'],
                    [`/${locale}/docs/practice/overnight/`, isZh ? '过夜运行与自主' : 'Overnight & autonomy'],
                    [`/${locale}/docs/practice/multi-phase-plan/`, isZh ? '多阶段计划' : 'Multi-phase plans'],
                  ].map(([href, label]) => (
                    <li key={href}>
                      <Link href={href} className="transition-colors hover:text-[#F4B63F]">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-xs font-bold tracking-wide text-white/50 uppercase">
                  {isZh ? '交互速查与项目' : 'Lookups & project'}
                </div>
                <ul className="mt-3 space-y-2 text-sm text-white/78">
                  <li>
                    <Link href={`/${locale}/docs/reference/scenario-router/`} className="transition-colors hover:text-[#F4B63F]">
                      {isZh ? '场景选技能（36 场景）' : 'Scenario router (36)'}
                    </Link>
                  </li>
                  <li>
                    <Link href={`/${locale}/docs/reference/skills-catalog/`} className="transition-colors hover:text-[#F4B63F]">
                      {isZh ? '全量技能目录（60）' : 'Skills catalog (60)'}
                    </Link>
                  </li>
                  <li>
                    <Link href={`/${locale}/docs/reference/playbook-cheatsheet/`} className="transition-colors hover:text-[#F4B63F]">
                      {isZh ? 'Playbook 速查（22）' : 'Playbook cheatsheet (22)'}
                    </Link>
                  </li>
                  <li>
                    <a href={SOURCE_REPO_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition-colors hover:text-[#F4B63F]">
                      {isZh ? '源仓库 backnotprop/pstack' : 'Source backnotprop/pstack'}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a href={UPSTREAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition-colors hover:text-[#F4B63F]">
                      {isZh ? '上游 cursor/plugins' : 'Upstream cursor/plugins'}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition-colors hover:text-[#F4B63F]">
                      {isZh ? '本站仓库 how-to-use-pstack' : 'This site on GitHub'}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a href={LICENSE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-mono text-xs transition-colors hover:text-[#F4B63F]">
                      MIT License
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 space-y-3 border-t border-white/12 pt-6 text-[11.5px] leading-relaxed text-white/55">
            <p>
              <strong className="font-semibold text-white/75">
                {isZh ? '非官方社区教程（Unofficial Community Guide）。' : 'Unofficial Community Guide. '}
              </strong>
              {isZh
                ? `本站与 backnotprop/pstack 作者及 Cursor 无任何隶属关系；pstack 技能库以 MIT 协议开源。内容整理自源仓库 10 章官方指南、README、docs/harness/* 与 60 个技能的 SKILL.md（同步提交 ${SOURCE_COMMIT}，${SOURCE_DATE}），来源链接已放在每篇文档与每张技能卡上。`
                : `This site is not affiliated with the backnotprop/pstack authors or Cursor. pstack’s skills are MIT licensed. Content is compiled from the source repo’s 10 guide chapters, README, docs/harness/*, and the 60 SKILL.md files (synced commit ${SOURCE_COMMIT}, ${SOURCE_DATE}), with source links on every guide and skill card.`}
            </p>
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <span>
                Built with Next.js 16 + Fumadocs · Static export on Cloudflare Pages ·{' '}
                {isZh ? `本站更新于 ${LAST_UPDATED}` : `Site updated ${LAST_UPDATED}`}
              </span>
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Link href="/zh/" className="hover:text-[#F4B63F]">
                  中文
                </Link>
                <Link href="/en/" className="hover:text-[#F4B63F]">
                  English
                </Link>
                <a href={SOURCE_REPO_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#F4B63F]">
                  backnotprop/pstack @{SOURCE_COMMIT}
                </a>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
