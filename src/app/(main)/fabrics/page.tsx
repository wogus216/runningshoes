import type { Metadata } from 'next';
import Link from 'next/link';
import { getFabrics, groupFabricsByType } from '@/lib/data/fabrics';
import { fabricTypeMeta, fabricTypeOrder, evidenceGradeLabels, evidenceGradeOrder } from '@/types/fabric';
import { SITE_URL } from '@/lib/constants';
import { breadcrumbJsonLd } from '@/lib/seo/breadcrumb';
import { EvidenceBadge, RichText } from '@/components/fabric/fabric-sections';

export function generateMetadata(): Metadata {
  // 카운트는 데이터에서 산출한다 — 메타에 하드코딩하면 페이지가 늘고 줄 때 조용히 틀려진다
  const count = getFabrics().length;

  return {
    title: '러닝복 원단 사전 | 소재·브랜드 상표·시험 규격을 근거와 함께',
    description:
      `러닝 의류 원단 ${count}개 주제를 1차 소스로 정리했습니다. 폴리에스터 수분율, Dri-FIT의 실제 조성, ` +
      'ISO 11092 증발저항, 한국소비자원 러닝 재킷 8종 실측까지. 모든 주장에 실명 출처와 근거 등급을 답니다.',
    keywords:
      '러닝복 원단, 기능성 의류 소재, 흡한속건, 폴리에스터, Dri-FIT, AEROREADY, 러닝 재킷 비교, 한국소비자원 러닝 재킷',
    alternates: { canonical: '/fabrics' },
  };
}

export default function FabricsPage() {
  const all = getFabrics();
  const grouped = groupFabricsByType(all);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: '러닝복 원단 사전',
    description: `러닝 의류 원단 ${all.length}개 주제를 1차 소스 근거와 함께 정리`,
    url: `${SITE_URL}/fabrics`,
    hasPart: all.map((f) => ({
      '@type': 'Article',
      headline: f.name,
      description: f.summary,
      url: `${SITE_URL}/fabrics/${f.slug}`,
    })),
  };

  return (
    <div className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: '원단', path: '/fabrics' }])) }}
      />

      <header className="space-y-4">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">러닝복 원단 사전</h1>
        <p className="max-w-3xl text-[15px] leading-relaxed text-slate-700 sm:text-base">
          러닝복의 소재와 브랜드 기술, 시험 자료를 출처와 함께 찾아보세요.
        </p>
        <nav aria-label="원단 사전 목차" className="flex flex-wrap gap-2">
          {fabricTypeOrder.filter(type => grouped[type].length > 0).map(type => (
            <a key={type} href={`#section-${type}`} className="inline-flex min-h-11 items-center rounded border border-border px-3 text-sm font-semibold hover:border-accent">
              {fabricTypeMeta[type].label}
            </a>
          ))}
        </nav>
        <p className="text-sm text-secondary">
          자주 보는 소재 · <Link href="/fabrics/polyester" className="underline underline-offset-4">폴리에스터</Link>
          {' · '}<Link href="/fabrics/merino-wool" className="underline underline-offset-4">메리노 울</Link>
        </p>
      </header>

      <details id="grade-legend" className="scroll-mt-24 rounded border border-slate-200 bg-slate-50 p-4 sm:p-5">
        <summary className="cursor-pointer text-base font-bold text-slate-800">근거 등급 읽는 법</summary>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-700">
          소재 성능은 공개된 실측과 공식 설명의 범위에서 다룹니다. 각 주장에 확인한 출처와 등급을 표시합니다.
        </p>
        <dl className="mt-3 space-y-2 sm:space-y-3">
          {evidenceGradeOrder.map((g) => (
            <div key={g} className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
              <dt className="shrink-0">
                <EvidenceBadge grade={g} />
              </dt>
              <dd className="break-keep text-xs leading-relaxed text-slate-700 sm:text-sm">{evidenceGradeLabels[g].desc}</dd>
            </div>
          ))}
        </dl>
      </details>

      {fabricTypeOrder.map((type) => {
        const items = grouped[type];
        if (items.length === 0) return null;
        const meta = fabricTypeMeta[type];

        return (
          <section key={type} aria-labelledby={`section-${type}`} className="space-y-4">
            <div>
              <h2 id={`section-${type}`} className="scroll-mt-24 text-xl font-bold text-slate-900 sm:text-2xl">
                <span aria-hidden="true">{meta.emoji}</span> {meta.label}
              </h2>
              <p className="mt-1 text-sm text-slate-600">{meta.desc}</p>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {items.map((fabric) => (
                <li key={fabric.slug}>
                  <Link
                    href={{ pathname: `/fabrics/${fabric.slug}` }}
                    className="flex h-full flex-col rounded-[4px] border border-slate-200 bg-white p-5 transition-colors hover:border-slate-400"
                  >
                    <h3 className="text-lg font-bold text-slate-900">{fabric.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-700">
                      <RichText text={fabric.summary} />
                    </p>
                    <p className="mt-3 text-xs text-slate-500">
                      근거 {fabric.claims.length}건 · 확인 못 한 것 {fabric.unknowns.length}건
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <section className="rounded-[4px] border border-slate-300 bg-slate-50 p-5">
        <h2 className="text-base font-bold text-slate-800">이 섹션이 하지 않는 것</h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
          <li>· 시착·자체 랩 테스트를 하지 않습니다. 여기 있는 수치는 전부 남이 잰 것이고, 잰 사람의 이름을 답니다.</li>
          <li>· 실사용 후기를 수집하지 않습니다. 따라서 &ldquo;후기가 많다&rdquo;를 근거로 쓰지 않습니다.</li>
          <li>· 출처를 못 찾은 수치는 싣지 않습니다. 대신 「확인하지 못한 것」에 적어 둡니다.</li>
        </ul>
      </section>
    </div>
  );
}
