import Link from 'next/link';
import type { MarathonListEvent } from '@/types/marathon';
import { rowStateLabel } from '@/lib/marathon/bands';
import { formatDateShortKo } from '@/lib/format';
import styles from './marathon-list.module.css';

export function MarathonRow({
  event,
  today,
  now,
  folded = false,
}: {
  event: MarathonListEvent;
  today: string;
  now?: number;
  /**
   * 아직 펼치지 않은 행. **렌더는 하되 숨긴다** — 잘라내면 대회 링크가 정적 HTML에서
   * 사라져 검색엔진이 못 찾는다(첫 시도에서 100개 중 80개만 남았다).
   */
  folded?: boolean;
}) {
  const state = rowStateLabel(event, today, now);
  return (
    <Link className={styles.row} href={`/marathon/${event.id}`} hidden={folded}>
      <span className={styles.date}>{formatDateShortKo(event.date)}</span>
      <span className={styles.name}>
        {event.name}
        {event.isMajor && <span className={styles.major}>MAJOR</span>}
      </span>
      <span className={styles.region}>{event.region}</span>
      {/* 거리는 원문 그대로 — 11K를 10K로 바꿔 적지 않는다(필터만 매핑한다) */}
      <span className={styles.dist}>{event.distances.join(' · ')}</span>
      <span className={`${styles.state} ${state.dday ? styles.dday : ''}`}>
        {(state.dday || (state.text === '마감' && event.registrationEndTime)) && event.registrationEnd
          ? `${event.registrationPhaseLabel ?? '접수'} 마감 ${event.registrationEnd.slice(5).replace('-', '.')}${event.registrationEndTime ? ` ${event.registrationEndTime}` : ''}`
          : state.text}
      </span>
    </Link>
  );
}
