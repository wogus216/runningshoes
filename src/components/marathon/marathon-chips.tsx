'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { EVENT_DISTANCES, type EventDistance } from '@/types/marathon';
import { REGION_GROUPS, type RegionGroupId, type MarathonFilterState } from '@/hooks/useMarathonFilters';
import styles from './marathon-list.module.css';

export function MarathonChips({
  filters,
  counts,
  activeFilterCount,
  setSearchQuery,
  toggleRegionGroup,
  toggleDistance,
  toggleMajorOnly,
  toggleOpenOnly,
  resetFilters,
}: {
  filters: MarathonFilterState;
  counts: {
    regionGroups: Record<RegionGroupId, number>;
    distances: Record<string, number>;
    majorOnly: number;
    all: number;
  };
  activeFilterCount: number;
  setSearchQuery: (q: string) => void;
  toggleRegionGroup: (id: RegionGroupId) => void;
  toggleDistance: (d: EventDistance) => void;
  toggleMajorOnly: () => void;
  toggleOpenOnly: () => void;
  resetFilters: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const detailCount = filters.regionGroups.length + filters.distances.length + Number(filters.majorOnly);

  return (
    <div className={styles.chips}>
      <div className={styles.chipRow}>
        <input
          type="search"
          className={styles.search}
          value={filters.searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="대회명, 장소 검색"
          aria-label="대회 검색"
        />
        <button type="button" className={styles.chip} aria-pressed={filters.openOnly} onClick={toggleOpenOnly}>
          접수 중
        </button>
        {activeFilterCount > 0 && (
          <button type="button" className={styles.reset} onClick={resetFilters}>필터 초기화</button>
        )}
      </div>
      <button
        type="button"
        className="flex min-h-11 w-full items-center justify-between border border-border bg-surface px-3 text-sm text-primary md:hidden"
        aria-expanded={expanded}
        aria-controls="marathon-extra-filters"
        onClick={() => setExpanded(open => !open)}
      >
        지역·거리 필터{detailCount > 0 && ` (${detailCount})`}
        <ChevronDown aria-hidden="true" size={16} className={expanded ? 'rotate-180' : undefined} />
      </button>
      <div id="marathon-extra-filters" className={`${expanded ? 'flex' : 'hidden'} flex-col gap-2.5 md:flex`}>
        <div className={styles.chipRow}>
          <span className={styles.chipLabel}>지역</span>
          {REGION_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              className={styles.chip}
              aria-pressed={filters.regionGroups.includes(g.id)}
              onClick={() => toggleRegionGroup(g.id)}
            >
              {g.id} <span className={styles.chipN}>{counts.regionGroups[g.id] ?? 0}</span>
            </button>
          ))}
        </div>

        <div className={styles.chipRow}>
          <span className={styles.chipLabel}>거리</span>
          {EVENT_DISTANCES.map((d) => (
            <button
              key={d}
              type="button"
              className={styles.chip}
              aria-pressed={filters.distances.includes(d)}
              onClick={() => toggleDistance(d)}
            >
              {d} <span className={styles.chipN}>{counts.distances[d] ?? 0}</span>
            </button>
          ))}
        </div>

        <div className={styles.chipRow}>
          <span className={styles.chipLabel} />
          <button
            type="button"
            className={styles.chip}
            aria-pressed={filters.majorOnly}
            onClick={toggleMajorOnly}
          >
            메이저만 <span className={styles.chipN}>{counts.majorOnly}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
