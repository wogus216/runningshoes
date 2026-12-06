/**
 * 실측값을 평균과 함께 보여주는 점 그래프.
 *
 * 0부터 그리는 막대는 92.0 vs 95.2mm 같은 작은 차이를 지우고, 중간부터 그리는 막대는
 * 차이를 부풀린다. 점 그래프는 축 양끝 값을 적어 두면 어느 쪽으로도 왜곡하지 않는다.
 * 수치는 그래프 아래 문장에 따로 적으므로 그래프 자체는 스크린리더에서 숨긴다.
 */

export type DotTone = 'ink' | 'accent';

export function toPosition(value: number, range: [number, number]): number {
  const [min, max] = range;
  if (max <= min) return 50;
  const pct = ((value - min) / (max - min)) * 100;
  return Math.min(100, Math.max(0, pct));
}

export function formatMeasure(value: number, decimals: number, unit: string): string {
  return `${value.toLocaleString('ko-KR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${unit}`;
}

/** 축 양끝이 둘 다 정수면 소수점을 붙이지 않는다 (10N, 88mm). 한쪽이라도 소수면 같은 자릿수로 맞춘다 (0.30 · 1.00) */
function formatAxis(value: number, range: [number, number], decimals: number, unit: string): string {
  const bothInteger = Number.isInteger(range[0]) && Number.isInteger(range[1]);
  return formatMeasure(value, bothInteger ? 0 : decimals, unit);
}

interface DotTrackProps {
  dots: { value: number; tone: DotTone }[];
  average?: number;
  range: [number, number];
  decimals: number;
  unit: string;
}

export function DotTrack({ dots, average, range, decimals, unit }: DotTrackProps) {
  return (
    <div className="relative h-9" aria-hidden="true">
      <div className="absolute inset-x-0 top-[11px] h-0.5 rounded bg-[var(--border)]" />
      {average !== undefined && (
        <div
          className="absolute top-1 -ml-px h-4 w-0.5 bg-secondary"
          style={{ left: `${toPosition(average, range)}%` }}
        />
      )}
      {dots.map((dot, i) => (
        <div
          key={i}
          className={`absolute top-1 -ml-2 h-4 w-4 rounded-full ring-2 ring-[var(--surface)] ${dot.tone === 'ink' ? 'bg-primary' : 'bg-accent'}`}
          style={{ left: `${toPosition(dot.value, range)}%` }}
        />
      ))}
      <span className="absolute left-0 top-[22px] text-[11px] text-secondary">{formatAxis(range[0], range, decimals, unit)}</span>
      <span className="absolute right-0 top-[22px] text-[11px] text-secondary">{formatAxis(range[1], range, decimals, unit)}</span>
    </div>
  );
}

/** 본문 끝 `#sources` 목록 번호로 가는 각주. 여러 개면 쉼표로 나눠 「123」처럼 붙어 읽히지 않게 한다 */
export function Refs({ refs }: { refs?: number[] }) {
  if (!refs || refs.length === 0) return null;
  return (
    <sup className="ml-0.5 text-[10px] font-bold leading-none text-signal-dark">
      {refs.map((n, i) => (
        <span key={n}>
          {i > 0 && ','}
          <a href="#sources" className="text-signal-dark no-underline" aria-label={`출처 ${n}`}>
            {n}
          </a>
        </span>
      ))}
    </sup>
  );
}

export function LegendDot({ tone, label }: { tone: DotTone; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${tone === 'ink' ? 'bg-primary' : 'bg-accent'}`} />
      {label}
    </span>
  );
}

export function LegendAverage() {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span aria-hidden="true" className="h-3 w-0.5 bg-secondary" />
      시험한 신발 평균
    </span>
  );
}
