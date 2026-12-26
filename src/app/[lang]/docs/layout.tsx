import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import {
  BookOpen,
  Compass,
  ExternalLink,
  Home,
  Layers,
  Terminal,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { PstackLogo } from '@/components/pstack-logo';
import { REPO_URL, SOURCE_REPO_URL } from '@/lib/site';
import { source } from '@/lib/source';

export default async function DocsRootLayout({
  params,
  children,
}: {
  params: Promise<{ lang: string }>;
  children: ReactNode;
}) {
  const { lang } = await params;
  const isZh = lang === 'zh';

  return (
    <DocsLayout
      tree={source.getPageTree(lang)}
      i18n={{ defaultLanguage: 'zh', languages: ['zh', 'en'] }}
      githubUrl={REPO_URL}
      nav={{
        title: (
          <span className="inline-flex items-center gap-2 font-semibold">
            <PstackLogo className="size-6" />
            <span>{isZh ? 'pstack 实战指南' : 'pstack Field Guide'}</span>
          </span>
        ),
        url: `/${lang}/`,
      }}
      links={[
        {
          text: isZh ? '首页' : 'Home',
          url: `/${lang}/`,
          icon: <Home className="size-4" />,
          active: 'url',
        },
        {
          text: isZh ? '文档总览' : 'Docs',
          url: `/${lang}/docs/`,
          icon: <BookOpen className="size-4" />,
          active: 'nested-url',
        },
        {
          text: isZh ? '场景选技能' : 'Skill Router',
          url: `/${lang}/docs/reference/scenario-router/`,
          icon: <Compass className="size-4" />,
          active: 'nested-url',
        },
        {
          text: isZh ? '全量技能目录' : 'Skills Catalog',
          url: `/${lang}/docs/reference/skills-catalog/`,
          icon: <Layers className="size-4" />,
          active: 'nested-url',
        },
        {
          text: isZh ? 'Playbook 速查' : 'Playbook Cheatsheet',
          url: `/${lang}/docs/reference/playbook-cheatsheet/`,
          icon: <Terminal className="size-4" />,
          active: 'nested-url',
        },
        {
          text: isZh ? 'pstack 源仓库' : 'pstack source',
          url: SOURCE_REPO_URL,
          icon: <ExternalLink className="size-4" />,
          external: true,
        },
      ]}
    >
      {children}
    </DocsLayout>
  );
}
