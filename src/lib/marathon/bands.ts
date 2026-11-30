import type { MarathonListEvent } from '@/types/marathon';

/**
 * 대회 목록의 시점 밴드.
 *
 * 목록이 날짜 오름차순 하나로 정렬돼 있어 8월 방문자에게 3월에 끝난 대회가 먼저 보였다.
 * 밴드가 정렬을 대체한다 — 밴드 순서가 시의성이고, 밴드 안에서만 날짜순이다.
 *
 * **날짜가 수동 status를 이긴다.** status는 사람이 관리하는 값이라 시간이 지나면 틀려지지만
 * (접수 마감일이 지났는데 '접수중'인 채로 남는 식), 날짜 비교는 항상 오늘 기준으로 맞다.
 *
 * `today`를 인자로 받는 이유: 이 사이트는 `output: export` SSG라 모듈 안에서 `Date.now()`를
 * 부르면 **빌드 시점이 정적 HTML에 굳는다.** 호출자가 넘기게 해서 서버(빌드 시점)와
 * 클라이언트(진짜 오늘) 양쪽에서 같은 함수를 쓸 수 있게 한다.
 */

export type BandId = 'open' | 'upcoming' | 'closed' | 'entry-checking' | 'checking' | 'past';

export type Band = {
  id: BandId;
  label: string;
  events: MarathonListEvent[];
};

const BAND_ORDER: { id: BandId; label: string }[] = [
  { id: 'open', label: '지금 접수중' },
  { id: 'upcoming', label: '곧 열림' },
  { id: 'closed', label: '접수 마감 · 대회는 열림' },
  { id: 'entry-checking', label: '접수 확인 필요' },
  { id: 'checking', label: '일정 확인 필요' },
  { id: 'past', label: '지난 대회' },
];

const DAY = 86_400_000;

/** 'YYYY-MM-DD' 두 개의 날짜 차이(일). 문자열을 UTC로 파싱해 타임존 영향을 없앤다. */
export function daysUntil(dateStr: string, today: string): number {
  const a = Date.parse(`${dateStr}T00:00:00Z`);
  const b = Date.parse(`${today}T00:00:00Z`);
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.round((a - b) / DAY);
}

/**
 * 대회일이 지났는가 — 밴드와 validate 가 같은 판정을 쓴다.
 * 연기(postponed)·공식 일정 미대조는 날짜가 지나도 '지난 대회'로 확정하지 않는다.
 */
export function isPast(event: Pick<MarathonListEvent, 'date' | 'postponed' | 'scheduleUnverified'>, today: string): boolean {
  return event.date < today && !event.postponed && !event.scheduleUnverified;
}

/**
 * 화면에 보일 접수 상태 — **날짜가 수동 status 를 이긴다**(목록 행·대회 상세 배지 공통).
 * 마감일이 지났는데 status 가 아직 접수중·접수예정이면 '마감'. 연기는 status 보다 먼저 알린다.
 * 2026-10-23 전까지 목록 행은 status 원문을 그대로 찍어 "접수 마감" 밴드 안에 "접수중" 행이 생겼다(가민런).
 */
export function displayStatusOf(event: MarathonListEvent, today: string, now?: number): string {
  if (event.scheduleUnverified) return '일정 확인 필요';
  if (event.postponed) return '일정 연기';
  const band = bandOf(event, today, now);
  if (band === 'entry-checking') return '접수 확인 필요';
  if (band === 'past' && event.registrationStatusUnverified) return '대회종료';
  if (band === 'closed' && (event.status === '접수중' || event.status === '접수예정')) return '마감';
  return event.status;
}

/** 목록 행 상태 칸 — 마감 전이면 D-day, 아니면 displayStatusOf. */
export function rowStateLabel(event: MarathonListEvent, today: string, now?: number): { text: string; dday: boolean } {
  if (event.scheduleUnverified) return { text: '일정 확인 필요', dday: false };
  if (event.postponed) return { text: '일정 연기', dday: false };
  const band = bandOf(event, today, now);
  if (band === 'entry-checking') return { text: '접수 확인 필요', dday: false };
  if (event.registrationEnd && (band === 'open' || band === 'upcoming')) {
    const left = daysUntil(event.registrationEnd, today);
    if (left >= 0) return { text: `D-${left} 마감`, dday: true };
  }
  return { text: displayStatusOf(event, today, now), dday: false };
}

/** 대회일 배지 — 'D-N' · '오늘 개최' · '대회 종료'. 연기면 표시하지 않는다(null). */
export function raceDayBadge(event: Pick<MarathonListEvent, 'date' | 'postponed' | 'scheduleUnverified'>, today: string): { kind: 'dday' | 'today' | 'past'; text: string } | null {
  if (event.scheduleUnverified) return null;
  const left = daysUntil(event.date, today);
  if (left > 0) return { kind: 'dday', text: `D-${left}` };
  if (left === 0) return { kind: 'today', text: '오늘 개최' };
  return event.postponed ? null : { kind: 'past', text: '대회 종료' };
}

/** 일정 미대조를 구분한 뒤 past, 접수 기간, 수동 status 순으로 판정한다. */
export function bandOf(event: MarathonListEvent, today: string, now?: number): BandId {
  if (event.scheduleUnverified) return 'checking';
  // 1. 지난 대회 — 날짜만 본다. 유일하게 100% 자동 판정되는 밴드다.
  //    단 연기(새 날짜 미정)는 원래 날짜가 지나도 past가 아니다 — 접수 기간·status로 내려간다.
  if (isPast(event, today)) return 'past';
  if (event.registrationStatusUnverified) return 'entry-checking';

  // 2. 접수 기간이 있으면 그걸 믿는다(수동 status보다 최신).
  if (event.registrationEnd && (event.registrationEnd < today ||
    (now !== undefined && event.registrationEndTime && now >= Date.parse(`${event.registrationEnd}T${event.registrationEndTime}:00+09:00`)))) {
    return 'closed';
  }
  if (event.registrationStart && event.registrationStart > today) return 'upcoming';

  // 3. 접수 기간이 없으면 수동 status.
  //    '대회종료'인데 날짜가 미래인 경우는 데이터 모순이라 closed로 둔다
  //    (past는 날짜로만 판정한다는 규칙을 지킨다).
  switch (event.status) {
    case '마감':
    case '대회종료':
      return 'closed';
    case '접수예정':
      return 'upcoming';
    case '접수중':
    default:
      return 'open';
  }
}

/** 기존 4개 밴드와, 대상이 있을 때만 확인 필요 밴드를 반환한다. */
export function groupIntoBands(events: readonly MarathonListEvent[], today: string, now?: number): Band[] {
  const buckets: Record<BandId, MarathonListEvent[]> = {
    open: [], upcoming: [], closed: [], 'entry-checking': [], checking: [], past: [],
  };
  for (const e of events) buckets[bandOf(e, today, now)].push(e);

  for (const id of Object.keys(buckets) as BandId[]) {
    buckets[id].sort((a, b) => a.date.localeCompare(b.date));
  }

  return BAND_ORDER
    .filter(({ id }) => (id !== 'checking' && id !== 'entry-checking') || buckets[id].length > 0)
    .map(({ id, label }) => ({ id, label, events: buckets[id] }));
}
