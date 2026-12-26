import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FAQS } from '@/data/faq';

export interface FaqAccordionProps {
  lang: 'zh' | 'en';
}

export function FaqAccordion({ lang }: FaqAccordionProps) {
  const isZh = lang === 'zh';

  return (
    <div className="grid grid-cols-1 items-start gap-3.5 md:grid-cols-2">
      {FAQS.map((item, index) => (
        <details
          key={item.id}
          id={item.id}
          open={index === 0}
          className="group ps-card scroll-mt-24 overflow-hidden"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-3 px-4 py-4 select-none hover:bg-fd-accent/35 sm:px-5 [&::-webkit-details-marker]:hidden">
            <span className="ps-title text-[15px] leading-snug font-bold text-fd-foreground">
              {isZh ? item.zhQ : item.enQ}
            </span>
            <ChevronDown
              className="mt-0.5 size-4 shrink-0 text-fd-muted-foreground transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="border-t border-fd-border bg-fd-muted/25 px-4 py-3.5 sm:px-5">
            <p className="text-[13px] leading-relaxed text-fd-muted-foreground">
              {isZh ? item.zhA : item.enA}
            </p>
            {item.doc ? (
              <Link
                href={item.doc === 'index' ? `/${lang}/docs/` : `/${lang}/docs/${item.doc}/`}
                className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-fd-primary hover:underline"
              >
                <span>{isZh ? '展开阅读' : 'Read more'}</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        </details>
      ))}
    </div>
  );
}
