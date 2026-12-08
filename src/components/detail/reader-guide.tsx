import type { ReactNode } from 'react';
import Link from 'next/link';
import type { Shoe, ShoeReaderGuide, ReaderGuidePoint } from '@/types/shoe';
import type { SimilarShoeInfo } from '@/lib/data/shoes';
import { brandLabelMap } from '@/lib/shoe-search';
import { DotTrack, LegendAverage, LegendDot, Refs, formatMeasure } from '@/components/reading/dot-plot';

/**
 * 신발 상세 독자용 읽기 구조(시범).
 * 위: 맞는 러너 / 다시 생각할 경우 → 평균 대비 실측. (그다음 페이지가 본문 중간 광고를 둔다)
 * 아래: 사양 표기 vs 실측 → 매장에서 확인할 곳 → 리뷰어 의견(접힘) → 한국 판매 → 비교 후보 → 출처(접힘).
 */

function CheckIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-primary">
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-signal-dark">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5.5" />
      <path d="M12 16.5h.01" />
    </svg>
  );
}

function PointList({ title, points, icon }: { title: string; points: ReaderGuidePoint[]; icon: 'check' | 'alert' }) {
  return (
    <section className="section-card space-y-3 p-5">
      <h2 className="text-lg font-extrabold tracking-tight text-primary">{title}</h2>
      <ul className="divide-y divide-[var(--border)]">
        {points.map((p) => (
          <li key={p.title} className="flex gap-3 py-3 first:pt-0 last:pb-0">
            {icon === 'check' ? <CheckIcon /> : <AlertIcon />}
            <div className="min-w-0 space-y-0.5">
              <p className="text-[15px] font-bold leading-snug text-primary">{p.title}</p>
              <p className="text-[13px] leading-relaxed text-secondary">
                {p.detail}
                <Refs refs={p.refs} />
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Fold({ summary, children, id }: { summary: string; children: ReactNode; id?: string }) {
  return (
    <details id={id} className="group rounded-xl border border-border bg-surface">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-[15px] font-bold text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
        {summary}
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 transition-transform group-open:rotate-180">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </summary>
      <div className="space-y-3 border-t border-border px-4 pb-4 pt-3">{children}</div>
    </details>
  );
}

export function ReaderGuideTop({ shoe, guide }: { shoe: Shoe; guide: ShoeReaderGuide }) {
  const hasAverage = guide.metrics.some((m) => m.average !== undefined);
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        <PointList title="이런 러너에게 맞을 가능성이 커요" points={guide.fitFor} icon="check" />
        <PointList title="이런 경우엔 다시 생각해 보세요" points={guide.reconsider} icon="alert" />
      </div>

      <section className="section-card space-y-4 p-5">
        <div className="space-y-1.5">
          <h2 className="text-lg font-extrabold tracking-tight text-primary">
            {hasAverage ? '실험실 수치, 평균과 비교' : '실험실 수치'}
          </h2>
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-secondary">
            <LegendDot tone="ink" label={shoe.name} />
            {hasAverage && <LegendAverage />}
          </div>
        </div>
        <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
          {guide.metrics.map((m) => (
            <div key={m.label} className="flex min-w-0 flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[15px] font-bold text-primary">{m.label}</span>
                <span className="text-sm font-bold text-primary">{formatMeasure(m.value, m.decimals, m.unit)}</span>
              </div>
              <DotTrack dots={[{ value: m.value, tone: 'ink' }]} average={m.average} range={m.range} decimals={m.decimals} unit={m.unit} />
              <p className="text-[13px] leading-relaxed text-secondary">
                {m.average !== undefined && `평균 ${formatMeasure(m.average, m.decimals, m.unit)} · `}
                {m.note}
              </p>
            </div>
          ))}
        </div>
        <p className="text-xs leading-relaxed text-secondary">
          {guide.metricsNote}
          <Refs refs={guide.metricsRefs} />
        </p>
      </section>
    </>
  );
}

export function ReaderGuideDetails({
  shoe,
  guide,
  similarShoes,
}: {
  shoe: Shoe;
  guide: ShoeReaderGuide;
  similarShoes: SimilarShoeInfo[];
}) {
  // 비교글을 따로 적지 않았으면 신발 데이터에 연결된 첫 「vs」 글을 쓴다
  const comparePost = guide.comparePost ?? shoe.relatedPosts?.find((p) => p.slug.includes('-vs-'));
  return (
    <>
      {guide.specVsLab && (
        <section className="section-card space-y-3 p-5">
          <h2 className="text-lg font-extrabold tracking-tight text-primary">사양 표기와 실측이 달라요</h2>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full border-collapse text-[13px] tabular-nums md:text-sm">
              <thead className="bg-[var(--surface-strong)]">
                <tr>
                  <th scope="col" className="px-3 py-2.5 text-left font-bold text-primary">항목</th>
                  <th scope="col" className="whitespace-nowrap px-3 py-2.5 text-right font-bold text-primary">
                    {guide.specVsLab.listedLabel}
                    <Refs refs={guide.specVsLab.listedRef ? [guide.specVsLab.listedRef] : undefined} />
                  </th>
                  <th scope="col" className="whitespace-nowrap px-3 py-2.5 text-right font-bold text-primary">
                    {guide.specVsLab.measuredLabel}
                    <Refs refs={guide.specVsLab.measuredRef ? [guide.specVsLab.measuredRef] : undefined} />
                  </th>
                </tr>
              </thead>
              <tbody>
                {guide.specVsLab.rows.map((r) => (
                  <tr key={r.label} className="border-t border-border">
                    <th scope="row" className="px-3 py-2.5 text-left font-medium text-primary">{r.label}</th>
                    <td className="px-3 py-2.5 text-right text-secondary">{r.listed}</td>
                    <td className="px-3 py-2.5 text-right font-bold text-primary">{r.measured}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[13px] leading-relaxed text-secondary">{guide.specVsLab.note}</p>
        </section>
      )}

      <div className={guide.sale ? 'grid gap-4 md:grid-cols-2' : 'grid gap-4'}>
        <section className="section-card space-y-3 p-5">
          <h2 className="text-lg font-extrabold tracking-tight text-primary">매장에서 확인할 {guide.fitChecklist.length}곳</h2>
          <ol className="divide-y divide-[var(--border)]">
            {guide.fitChecklist.map((p, i) => (
              <li key={p.title} className="flex gap-3 py-3 first:pt-0 last:pb-0">
                <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-background">
                  {i + 1}
                </span>
                <div className="min-w-0 space-y-0.5">
                  <p className="text-[15px] font-bold leading-snug text-primary">{p.title}</p>
                  <p className="text-[13px] leading-relaxed text-secondary">
                    {p.detail}
                    <Refs refs={p.refs} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
          {guide.fitNote && (
            <p className="border-t border-border pt-3 text-[13px] leading-relaxed text-secondary">
              {guide.fitNote.text}
              <Refs refs={guide.fitNote.refs} />
            </p>
          )}
        </section>

        {guide.sale && (
        <section className="section-card space-y-3 p-5">
          <h2 className="text-lg font-extrabold tracking-tight text-primary">{guide.sale.title}</h2>
          <div className="overflow-hidden rounded-xl border border-border">
            <table className="w-full border-collapse text-[13px] tabular-nums">
              <tbody>
                {guide.sale.rows.map((r, i) => (
                  <tr key={r.label} className={i > 0 ? 'border-t border-border' : undefined}>
                    <th scope="row" className="w-[30%] px-3 py-2.5 text-left font-medium text-primary">{r.label}</th>
                    <td className="px-3 py-2.5 text-right text-primary">{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs leading-relaxed text-secondary">
            {guide.sale.note}
            <Refs refs={guide.sale.refs} />
          </p>
          {guide.sale.link && (
            <a
              href={guide.sale.link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-center rounded-xl bg-primary px-4 text-[15px] font-bold text-background no-underline transition-opacity hover:opacity-90"
            >
              {guide.sale.link.label}
            </a>
          )}
        </section>
        )}
      </div>

      {guide.reviewers && (
        <section className="section-card space-y-3 p-5">
          <h2 className="text-lg font-extrabold tracking-tight text-primary">리뷰어가 달린 조건</h2>
          <p className="text-sm leading-relaxed text-primary">
            {guide.reviewers.intro}
            <Refs refs={guide.reviewers.refs} />
          </p>
          <Fold summary={`리뷰어별 의견 보기 · ${guide.reviewers.items.length}건`}>
            <div className="grid gap-4 md:grid-cols-2">
              {guide.reviewers.items.map((r) => (
                <div key={r.name} className="space-y-1">
                  <p className="text-sm font-bold text-primary">
                    {r.name} <span className="font-medium text-secondary">{r.condition}</span>
                  </p>
                  <p className="text-[13px] leading-relaxed text-secondary">{r.summary}</p>
                </div>
              ))}
            </div>
          </Fold>
        </section>
      )}

      {(comparePost || similarShoes.length > 0) && (
        <section className="section-card space-y-3 p-5">
          <h2 className="text-lg font-extrabold tracking-tight text-primary">함께 비교해 볼 신발</h2>
          {comparePost && (
            <Link
              href={`/blog/${comparePost.slug}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-accent bg-[var(--accent-soft)] p-4 no-underline"
            >
              <span className="min-w-0 space-y-0.5">
                <span className="block text-xs font-bold text-signal-dark">비교 글</span>
                <span className="block text-[15px] font-bold leading-snug text-primary">{comparePost.title}</span>
              </span>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-primary">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </Link>
          )}
          {similarShoes.length > 0 && (
            <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
              {similarShoes.map((s) => (
                <Link
                  key={s.slug}
                  href={`/shoes/${s.slug}`}
                  className="flex min-w-0 flex-col gap-0.5 rounded-xl border border-border bg-surface p-3 no-underline transition-colors hover:border-primary"
                >
                  <span className="text-xs text-secondary">{brandLabelMap[s.brand] ?? s.brand}</span>
                  <span className="text-sm font-bold leading-snug text-primary">{s.name}</span>
                  <span className="text-xs text-secondary">
                    {s.price ? `${s.price.toLocaleString('ko-KR')}원` : '국내 정가 미확인'}
                    {s.specs?.weight ? ` · ${s.specs.weight}g` : ''}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      )}

      <section className="space-y-2">
        <Fold id="sources" summary={`출처와 확인 범위 · ${guide.sources.length}곳`}>
          <ol className="list-decimal space-y-1.5 pl-5 text-[13px] leading-relaxed text-secondary">
            {guide.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-2">
                  {s.label}
                </a>
                {s.note && ` · ${s.note}`}
              </li>
            ))}
          </ol>
          <ul className="list-disc space-y-1 pl-5 text-[13px] leading-relaxed text-secondary">
            {guide.limitations.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          {shoe.verification && (
            <div className="space-y-1.5 rounded-lg bg-[var(--surface-strong)] p-3 text-xs leading-relaxed text-secondary">
              <p className="font-bold text-primary">검증 메모 · {shoe.verification.checkedAt} 원문 재확인</p>
              <p>{shoe.verification.scope}</p>
              <ul className="list-disc space-y-1 pl-4">
                {shoe.verification.limitations.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          )}
        </Fold>
        <p className="px-1 text-xs text-secondary">확인일 {guide.checkedAt} · 이 사이트는 신발을 직접 신어 평가하지 않습니다.</p>
      </section>
    </>
  );
}
