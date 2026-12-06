import Image from 'next/image';
import Link from 'next/link';
import { getShoeBySlug } from '@/lib/data/shoes';
import { img } from '@/lib/image';
import type { ComparisonGuide as ComparisonGuideData } from '@/types/blog';
import { DotTrack, LegendAverage, LegendDot, Refs, formatMeasure, type DotTone } from '@/components/reading/dot-plot';

const TONES: [DotTone, DotTone] = ['ink', 'accent'];

function PickChip({ pick, names, label }: { pick: 0 | 1 | 'both'; names: [string, string]; label?: string }) {
  if (pick === 'both') {
    return (
      <span className="shrink-0 whitespace-nowrap rounded-full border border-border bg-[var(--surface-strong)] px-2.5 py-1 text-[13px] font-bold text-primary">
        {label ?? '둘 다 시착'}
      </span>
    );
  }
  return pick === 0 ? (
    <span className="shrink-0 whitespace-nowrap rounded-full border border-primary bg-primary px-2.5 py-1 text-[13px] font-bold text-background">
      {names[0]}
    </span>
  ) : (
    <span className="shrink-0 whitespace-nowrap rounded-full border border-accent bg-[var(--accent-soft)] px-2.5 py-1 text-[13px] font-bold text-primary">
      {names[1]}
    </span>
  );
}

/**
 * 비교글 상단: 신발 카드 → 상황별 결론 카드 → 차이 나는 수치(평균 대비 점 그래프).
 * 근거 문장·전체 표·출처는 본문(content)에 남겨 접어 둔다.
 */
export function ComparisonGuide({ guide }: { guide: ComparisonGuideData }) {
  const names: [string, string] = [guide.shoes[0].name, guide.shoes[1].name];
  const hasAverage = guide.metrics.some((m) => m.average !== undefined);

  return (
    <div className="mb-10 space-y-8">
      <div className="grid grid-cols-2 gap-2.5">
        {guide.shoes.map((s, i) => {
          const shoe = getShoeBySlug(s.slug);
          const body = (
            <>
              {shoe?.image && (
                <div className="relative h-24 sm:h-32">
                  <Image src={img(shoe.image)} alt={`${s.name} 측면`} fill sizes="(max-width: 640px) 45vw, 360px" className="object-contain" />
                </div>
              )}
              <span className="flex items-center gap-1.5 text-[15px] font-bold leading-snug text-primary">
                <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full ${TONES[i] === 'ink' ? 'bg-primary' : 'bg-accent'}`} />
                {s.name}
              </span>
              <span className="text-xs leading-relaxed text-secondary">{s.meta}</span>
              <span className="text-[13px] font-bold text-primary">{s.price}</span>
              {s.note && <span className="text-xs leading-relaxed text-signal-dark">{s.note}</span>}
            </>
          );
          const cardClass = 'flex min-w-0 flex-col gap-2 rounded-2xl border border-border bg-surface p-3 no-underline sm:p-4';
          // 신발 DB에 없는 모델(예: 미등록 신형)은 404로 보내지 않고 링크 없는 카드로 둔다
          if (!shoe) return <div key={s.slug} className={cardClass}>{body}</div>;
          return (
            <Link key={s.slug} href={`/shoes/${s.slug}`} className={`${cardClass} transition-colors hover:border-primary`}>
              {body}
            </Link>
          );
        })}
      </div>

      <section aria-labelledby="guide-decisions" className="space-y-3">
        <h2 id="guide-decisions" className="text-[1.2rem] font-extrabold tracking-tight text-primary">
          어떤 러너에게 어느 쪽?
        </h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {guide.decisions.map((d) => (
            <div key={d.situation} className="flex flex-col gap-1.5 rounded-xl border border-border bg-surface p-3.5">
              <div className="flex items-start justify-between gap-2.5">
                <span className="text-[15px] font-bold leading-snug text-primary">{d.situation}</span>
                <PickChip pick={d.pick} names={names} label={d.pickLabel} />
              </div>
              <p className="text-[13px] leading-relaxed text-secondary">
                {d.reason}
                <Refs refs={d.refs} />
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="guide-metrics" className="space-y-3">
        <div className="space-y-1.5">
          <h2 id="guide-metrics" className="text-[1.2rem] font-extrabold tracking-tight text-primary">
            차이가 큰 수치 {guide.metrics.length}개
          </h2>
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-secondary">
            <LegendDot tone="ink" label={names[0]} />
            <LegendDot tone="accent" label={names[1]} />
            {hasAverage && <LegendAverage />}
          </div>
        </div>
        <div className="grid gap-x-10 gap-y-6 rounded-2xl border border-border bg-surface p-4 sm:grid-cols-2 sm:p-6">
          {guide.metrics.map((m) => (
            <div key={m.label} className="flex min-w-0 flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[15px] font-bold text-primary">{m.label}</span>
                <span className="text-xs text-secondary">{m.hint}</span>
              </div>
              <DotTrack
                dots={[
                  { value: m.values[0], tone: 'ink' },
                  { value: m.values[1], tone: 'accent' },
                ]}
                average={m.average}
                range={m.range}
                decimals={m.decimals}
                unit={m.unit}
              />
              <p className="text-[13px] leading-relaxed text-primary">
                <strong>{formatMeasure(m.values[0], m.decimals, m.unit)}</strong>
                {' vs '}
                <strong className="text-signal-dark">{formatMeasure(m.values[1], m.decimals, m.unit)}</strong>
                <span className="text-secondary">
                  {m.average !== undefined && ` · 평균 ${formatMeasure(m.average, m.decimals, m.unit)}`}
                  {` · ${m.note}`}
                </span>
              </p>
            </div>
          ))}
          <p className="text-xs leading-relaxed text-secondary sm:col-span-2">
            {guide.metricsNote}
            <Refs refs={guide.metricsRefs} />
          </p>
        </div>
      </section>
    </div>
  );
}
