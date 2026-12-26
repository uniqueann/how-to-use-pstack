import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  EditOnGitHub,
} from 'fumadocs-ui/layouts/docs/page';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocMetaBar } from '@/components/doc-meta-bar';
import { REPO_URL, SITE_URL } from '@/lib/site';
import { source } from '@/lib/source';
import { getMDXComponents } from '@/mdx-components';

export const dynamicParams = false;

export function generateStaticParams() {
  return source.generateParams('slug', 'lang');
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug?: string[] }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const page = source.getPage(slug, lang);
  if (!page) notFound();

  const isZh = lang === 'zh';
  const suffix = slug && slug.length > 0 ? `${slug.join('/')}/` : '';
  const path = `/${isZh ? 'zh' : 'en'}/docs/${suffix}`;

  return {
    title: page.data.title,
    description: page.data.description,
    alternates: {
      canonical: path,
      languages: {
        'zh-CN': `/zh/docs/${suffix}`,
        en: `/en/docs/${suffix}`,
      },
    },
    openGraph: {
      title: page.data.title,
      description: page.data.description,
      url: `${SITE_URL}${path}`,
      siteName: 'How to Use pstack',
      locale: isZh ? 'zh_CN' : 'en_US',
      type: 'article',
      images: [
        {
          url: '/og.png',
          width: 1200,
          height: 630,
          alt: isZh ? 'How to Use pstack · 中英双语实战教程' : 'How to Use pstack · Bilingual Field Guide',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.data.title,
      description: page.data.description,
      images: ['/og.png'],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string; slug?: string[] }>;
}) {
  const { lang, slug } = await params;
  const page = source.getPage(slug, lang);
  if (!page) notFound();

  const MDX = page.data.body;

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      footer={{
        children: (
          <div className="mt-4 flex items-center justify-between gap-4 border-t border-fd-border pt-4">
            <EditOnGitHub
              href={`${REPO_URL}/edit/main/content/docs/${page.path}`}
            />
          </div>
        ),
      }}
    >
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-4">{page.data.description}</DocsDescription>
      <DocMetaBar
        lang={lang}
        updatedAt={page.data.updatedAt}
        readingTime={page.data.readingTime}
      />
      <DocsBody>
        <MDX
          components={getMDXComponents({
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}
