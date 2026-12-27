'use client';

import { useMemo } from 'react';
import type { MarathonListEvent } from '@/types/marathon';
import { useMarathonFilters } from '@/hooks/useMarathonFilters';
import { groupIntoBands } from '@/lib/marathon/bands';
import { formatDateKo } from '@/lib/format';
import { useKstClock } from '@/hooks/useKstClock';
import { MarathonChips } from './marathon-chips';
import { MarathonBand } from './marathon-band';
import styles from './marathon-list.module.css';

/** 접수중 밴드 아래 고정. 상태는 사람이 확인한 값이라 재확인을 유도한다. */
const VERIFY_NOTE =
  '접수 상태는 공식 발표를 수동 확인한 값입니다. 신청 전 공식 페이지에서 다시 확인하세요.';

interface MarathonContentProps {
  events: MarathonListEvent[];
  buildTime: number;
  /** 가장 최근에 공식 공지를 대조한 날(YYYY-MM-DD). 없으면 빈 문자열 */
  latestVerified: string;
}

export function MarathonContent({ events, buildTime, latestVerified }: MarathonContentProps) {
  const { today, now } = useKstClock(buildTime);

  const {
    filters,
    filteredEvents,
    counts,
    activeFilterCount,
    setSearchQuery,
    toggleRegionGroup,
    toggleDistance,
    toggleMajorOnly,
    toggleOpenOnly,
    resetFilters,
  } = useMarathonFilters(events);

  const bands = useMemo(() => groupIntoBands(filteredEvents, today, now), [filteredEvents, today, now]);
  // 요약은 필터와 무관하게 전체 목록 기준
  const summary = useMemo(() => ({
    upcoming: events.filter(event => event.date >= today && !event.postponed).length,
    open: groupIntoBands(events, today, now).find(band => band.id === 'open')?.events.length ?? 0,
  }), [events, today, now]);
  const visibleBands = filters.openOnly ? bands.filter(band => band.id === 'open') : bands;
  const hasAny = visibleBands.some(band => band.events.length > 0);

  return (
    <div>
      <p className="mb-4 text-sm text-secondary">
        앞으로 열리는 대회 {summary.upcoming}개 가운데 {summary.open}개가 접수 중입니다.
        {latestVerified && ` 공식 공지를 가장 최근에 대조한 날은 ${formatDateKo(latestVerified)}입니다.`}
      </p>

      <MarathonChips
        filters={filters}
        counts={counts}
        activeFilterCount={activeFilterCount}
        setSearchQuery={setSearchQuery}
        toggleRegionGroup={toggleRegionGroup}
        toggleDistance={toggleDistance}
        toggleMajorOnly={toggleMajorOnly}
        toggleOpenOnly={toggleOpenOnly}
        resetFilters={resetFilters}
      />

      {!hasAny ? (
        <p className={styles.empty}>
          조건에 맞는 대회가 없습니다.{' '}
          <button type="button" className={styles.reset} onClick={resetFilters}>
            필터 초기화
          </button>
        </p>
      ) : (
        visibleBands.map((band) => (
          <MarathonBand
            key={band.id}
            band={band}
            today={today}
            now={now}
            defaultOpen={band.id === 'open' || band.id === 'upcoming' || band.id === 'checking' || band.id === 'entry-checking'}
            note={band.id === 'open' ? VERIFY_NOTE : undefined}
          />
        ))
      )}
    </div>
  );
}
