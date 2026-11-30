'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import type { MarathonListEvent, EventRegion, EventDistance } from '@/types/marathon';
import { EVENT_DISTANCES } from '@/types/marathon';
import { matchesDistanceFilter } from '@/lib/marathon/distance';
import { useDebounce } from './useDebounce';

/**
 * 대회 목록 필터.
 *
 * 축을 셋으로 줄였다 — 권역·거리·메이저.
 * 접수 중 보기는 기본 일정에서 신청 가능한 대회만 추린다.
 * 정렬 옵션도 없앴다 — 밴드 순서가 곧 시의성 정렬이다.
 *
 * 시·도 17개를 그대로 칩으로 깔면 필터가 목록보다 커진다. 기존 필터 패널이 쓰던
 * 권역 그룹 6개를 그대로 가져왔다.
 */
export type RegionGroupId = '수도권' | '강원' | '충청' | '전라' | '경상' | '제주' | '해외';

export const REGION_GROUPS: { id: RegionGroupId; regions: EventRegion[] }[] = [
  { id: '수도권', regions: ['서울', '경기', '인천'] },
  { id: '강원', regions: ['강원'] },
  { id: '충청', regions: ['충북', '충남', '대전', '세종'] },
  { id: '전라', regions: ['전북', '전남', '광주'] },
  { id: '경상', regions: ['경북', '경남', '대구', '울산', '부산'] },
  { id: '제주', regions: ['제주'] },
  { id: '해외', regions: ['오사카', '교토', '도쿄'] },
];

const REGION_TO_GROUP = new Map<EventRegion, RegionGroupId>(
  REGION_GROUPS.flatMap((g) => g.regions.map((r) => [r, g.id] as const)),
);

export type MarathonFilterState = {
  regionGroups: RegionGroupId[];
  distances: EventDistance[];
  majorOnly: boolean;
  openOnly: boolean;
  searchQuery: string;
};

const initialFilters: MarathonFilterState = {
  regionGroups: [],
  distances: [],
  majorOnly: false,
  openOnly: false,
  searchQuery: '',
};

function matchesSearch(event: MarathonListEvent, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  return (
    event.name.toLowerCase().includes(q) ||
    event.location.toLowerCase().includes(q) ||
    (event.description?.toLowerCase().includes(q) ?? false)
  );
}

export function useMarathonFilters(events: MarathonListEvent[]) {
  const [filters, setFilters] = useState<MarathonFilterState>(initialFilters);
  const [urlReady, setUrlReady] = useState(false);
  useEffect(() => {
    const read = () => {
      const params = new URLSearchParams(window.location.search);
      setFilters({
        regionGroups: REGION_GROUPS.filter(g => params.getAll('region').includes(g.id)).map(g => g.id),
        distances: EVENT_DISTANCES.filter(d => params.getAll('distance').includes(d)),
        majorOnly: params.get('major') === '1',
        openOnly: params.get('status') === '접수중',
        searchQuery: params.get('q') ?? '',
      });
    };
    read();
    setUrlReady(true);
    window.addEventListener('popstate', read);
    return () => window.removeEventListener('popstate', read);
  }, []);
  useEffect(() => {
    if (!urlReady) return;
    const url = new URL(window.location.href);
    for (const key of ['region', 'distance', 'major', 'q', 'status']) url.searchParams.delete(key);
    filters.regionGroups.forEach(v => url.searchParams.append('region', v));
    filters.distances.forEach(v => url.searchParams.append('distance', v));
    if (filters.majorOnly) url.searchParams.set('major', '1');
    if (filters.openOnly) url.searchParams.set('status', '접수중');
    if (filters.searchQuery) url.searchParams.set('q', filters.searchQuery);
    if (url.href !== window.location.href) window.history.replaceState(window.history.state, '', url);
  }, [filters, urlReady]);
  const debouncedSearchQuery = useDebounce(filters.searchQuery, 300);

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      if (!matchesSearch(event, debouncedSearchQuery)) return false;

      if (filters.regionGroups.length > 0) {
        const group = REGION_TO_GROUP.get(event.region);
        if (!group || !filters.regionGroups.includes(group)) return false;
      }

      if (!matchesDistanceFilter(event.distances, filters.distances)) return false;

      if (filters.majorOnly && !event.isMajor) return false;

      return true;
    });
  }, [events, filters.regionGroups, filters.distances, filters.majorOnly, debouncedSearchQuery]);

  /** 칩에 붙는 수. 필터를 걸지 않은 전체 기준이라 선택해도 숫자가 흔들리지 않는다. */
  const counts = useMemo(() => {
    const regionGroups = Object.fromEntries(
      REGION_GROUPS.map((g) => [
        g.id,
        events.filter((e) => REGION_TO_GROUP.get(e.region) === g.id).length,
      ]),
    ) as Record<RegionGroupId, number>;

    const distances = Object.fromEntries(
      EVENT_DISTANCES.map((d) => [d, events.filter((e) => matchesDistanceFilter(e.distances, [d])).length]),
    ) as Record<string, number>;

    return {
      regionGroups,
      distances,
      majorOnly: events.filter((e) => e.isMajor).length,
      all: events.length,
    };
  }, [events]);

  const setSearchQuery = useCallback((query: string) => {
    setFilters((prev) => ({ ...prev, searchQuery: query }));
  }, []);

  const toggleRegionGroup = useCallback((id: RegionGroupId) => {
    setFilters((prev) => ({
      ...prev,
      regionGroups: prev.regionGroups.includes(id)
        ? prev.regionGroups.filter((g) => g !== id)
        : [...prev.regionGroups, id],
    }));
  }, []);

  const toggleDistance = useCallback((distance: EventDistance) => {
    setFilters((prev) => ({
      ...prev,
      distances: prev.distances.includes(distance)
        ? prev.distances.filter((d) => d !== distance)
        : [...prev.distances, distance],
    }));
  }, []);

  const toggleMajorOnly = useCallback(() => {
    setFilters((prev) => ({ ...prev, majorOnly: !prev.majorOnly }));
  }, []);

  const toggleOpenOnly = useCallback(() => {
    setFilters(prev => ({ ...prev, openOnly: !prev.openOnly }));
  }, []);

  const resetFilters = useCallback(() => setFilters(initialFilters), []);

  const activeFilterCount = useMemo(
    () =>
      (filters.searchQuery ? 1 : 0) +
      filters.regionGroups.length +
      filters.distances.length +
      (filters.majorOnly ? 1 : 0) +
      (filters.openOnly ? 1 : 0),
    [filters],
  );

  return {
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
  };
}
