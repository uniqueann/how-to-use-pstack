import type { Metadata } from 'next';
import { Bricolage_Grotesque, Geist, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { withBasePath } from '@/lib/site';
import './global.css';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
});

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://how-to-use-pstack.pages.dev'),
  title: {
    default: 'How to Use pstack · pstack 中英双语实战教程',
    template: '%s | How to Use pstack',
  },
  description:
    'Unofficial bilingual (中文 / English) community field guide to pstack: 60 skills, 22 playbooks, 24 principles, interactive setup budget preview, harness install generator, and scenario router.',
  icons: {
    icon: withBasePath('/icon.svg'),
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${bricolage.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
