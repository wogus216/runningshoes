import Image from 'next/image';
import Link from 'next/link';
import type { Route } from 'next';
import { getShoeBySlug } from '@/lib/data/shoes';
import { img } from '@/lib/image';
import type { EntryGuide as EntryGuideData } from '@/types/blog';
import { Refs } from '@/components/reading/dot-plot';

function Pick({ label, href, primary }: { label: string; href?: string; primary: boolean }) {
  const cls = primary
    ? 'border-primary bg-primary text-background'
    : 'border-border bg-[var(--surface-strong)] text-primary';
  const base = `inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-1 text-[13px] font-bold no-underline ${cls}`;
  if (!href) return <span className={base}>{label}</span>;
  return (
    <Link href={href as Route} className={`${base} transition-opacity hover:opacity-80`}>
      {label}
      <span aria-hidden="true" className="ml-1">→</span>
    </Link>
  );
}

/**
 * 리뷰·라인업·가이드 글 상단: (신발 사진 카드) → 상황별 갈림길 카드.
 * 근거 문장·전체 표·출처는 본문(content)에 남긴다.
 */
export function EntryGuide({ guide }: { guide: EntryGuideData }) {
  const shoes = guide.shoes ?? [];

  return (
    <div className="mb-10 space-y-6">
      {shoes.length > 0 && (
        <div className={`grid gap-2.5 ${shoes.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
          {shoes.map((s) => {
            const shoe = getShoeBySlug(s.slug);
            return (
              <Link
                key={s.slug}
                href={`/shoes/${s.slug}`}
                className={`flex min-w-0 gap-3 rounded-2xl border border-border bg-surface p-3 no-underline transition-colors hover:border-primary sm:p-4 ${shoes.length === 1 ? 'flex-row items-center' : 'flex-col'}`}
              >
                {shoe?.image && (
                  <div className={`relative shrink-0 ${shoes.length === 1 ? 'h-24 w-36 sm:h-28 sm:w-44' : 'h-24 sm:h-32'}`}>
                    <Image src={img(shoe.image)} alt={`${s.name} 측면`} fill sizes="(max-width: 640px) 45vw, 360px" className="object-contain" />
                  </div>
                )}
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="text-[15px] font-bold leading-snug text-primary">{s.name}</span>
                  <span className="text-xs leading-relaxed text-secondary">{s.meta}</span>
                  <span className="text-[13px] font-bold text-primary">{s.price}</span>
                  {s.note && <span className="text-xs leading-relaxed text-signal-dark">{s.note}</span>}
                </span>
              </Link>
            );
          })}
        </div>
      )}

      <section aria-labelledby="entry-guide" className="space-y-3">
        <h2 id="entry-guide" className="text-[1.2rem] font-extrabold tracking-tight text-primary">
          {guide.heading}
        </h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {guide.cards.map((c) => (
            <div key={c.situation} className="flex flex-col gap-2 rounded-xl border border-border bg-surface p-3.5">
              <span className="text-[15px] font-bold leading-snug text-primary">{c.situation}</span>
              <p className="text-[13px] leading-relaxed text-secondary">
                {c.reason}
                <Refs refs={c.refs} />
              </p>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-0.5">
                {c.picks.map((p, i) => (
                  <Pick key={p.label} label={p.label} href={p.href} primary={i === 0} />
                ))}
              </div>
            </div>
          ))}
        </div>
        {guide.note && (
          <p className="text-xs leading-relaxed text-secondary">
            {guide.note}
            <Refs refs={guide.noteRefs} />
          </p>
        )}
      </section>
    </div>
  );
}
