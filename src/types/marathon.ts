// ============================================
// 마라톤 대회 타입 정의
// ============================================

/**
 * 시즌 순서다. 국내 대회 시즌이 3월에 시작하므로 3월이 첫 항목이고,
 * 1·2월은 같은 시즌의 끝(이듬해 초)이라 12월 뒤에 온다.
 * 일본 메이저(교토·오사카)가 2월이라 이 두 달이 필요해졌다.
 */
export type EventMonth =
  | '3월'
  | '4월'
  | '5월'
  | '6월'
  | '7월'
  | '8월'
  | '9월'
  | '10월'
  | '11월'
  | '12월'
  | '1월'
  | '2월';

/** 국내 17개 시도 + 해외 개최지. 해외는 도시 단위로 둔다(목록에 그대로 노출되는 값이라). */
export type EventRegion =
  | '서울'
  | '경기'
  | '인천'
  | '강원'
  | '충북'
  | '충남'
  | '대전'
  | '세종'
  | '전북'
  | '전남'
  | '광주'
  | '경북'
  | '경남'
  | '대구'
  | '울산'
  | '부산'
  | '제주'
  | '오사카'
  | '교토'
  | '도쿄'
  | '미정';

export type EventDistance = '풀코스' | '하프' | '15K' | '12K' | '11K' | '10.5K' | '10K' | '6K' | '5K' | '4.4K' | '4K' | '울트라' | '트레일';

export type EventStatus = '접수예정' | '접수중' | '마감' | '대회종료';

// 코스 정보
export type CourseTerrain = '평지' | '언덕' | '산악' | '혼합';
export type CourseDifficulty = '초보자' | '중급' | '상급';
export type CertificationType = 'IAAF' | 'AIMS' | 'KAF' | '없음';

/**
 * 코스 경로 데이터의 출처. 화면 표기와 신뢰도를 가른다.
 * - measured:      직접 달리며 기록한 GPS. 우리가 만든 사실 데이터
 * - official:      대회가 배포를 허용한 공식 코스 데이터
 * - reconstructed: 공식 '코스 설명 텍스트'를 읽고 OSM 도로망 위에서 새로 이은 추정 경로.
 *                  공식 코스맵 이미지를 따라 그린 것이 아니다(그건 2차적저작물이라 금지)
 */
export type CourseGpxSource = 'measured' | 'official' | 'reconstructed';

export interface CourseGpx {
  /** public/data/gpx/{eventId}.gpx */
  file: string;
  source: CourseGpxSource;
  /** 경로를 마지막으로 확인한 날 'YYYY-MM-DD' */
  verifiedAt: string;
  /** 경로를 어떤 서술에서 재구성했는지 — reconstructed 면 필수 */
  sourceNote?: string;
  /**
   * 이 코스에서 **공식 서술만으로는 정해지지 않은 지점**이 있을 때 그 사실과 근거.
   * 기본 고지문은 "공식이 글로 밝힌 경유지만 가져왔다"고 단언하므로, 한 점이라도
   * 추론으로 놓았으면 여기에 적어야 그 단언이 거짓말이 되지 않는다.
   * 값이 있으면 지도 아래에 별도 줄로 노출된다.
   */
  caveat?: string;
  /** 그 서술의 출처 URL */
  sourceUrl?: string;
  /**
   * GPX 에서 계산한 값. **reconstructed 면 넣지 않는다** —
   * 추정 경로의 거리는 실측이 아니라서 숫자로 적는 순간 실측처럼 읽힌다.
   * (npm run validate 가 이 조합을 에러로 막는다)
   */
  distanceKm?: number;
  elevationGainM?: number;
}

export interface CourseInfo {
  /** 근거가 없는 지형·난이도는 생략한다. 경로 설명만 확인한 코스도 허용한다. */
  terrain?: CourseTerrain;
  difficulty?: CourseDifficulty;
  elevationGain?: number;
  courseDescription?: string;
  certification?: CertificationType;
  isLoopCourse?: boolean;
  gpx?: CourseGpx;
}

// 참가 안내
export const entryFeeCurrencies = ['KRW', 'JPY', 'USD'] as const;
export type EntryFeeCurrency = typeof entryFeeCurrencies[number];

export interface OfficialRaceConfirmation {
  checkedAt: string;
  url: string;
}

export interface EntryFee {
  distance: string;
  fee: number;
  currency?: EntryFeeCurrency;
}

export interface TimeLimit {
  distance: string;
  hours: number;
  minutes: number;
}

export interface RaceInfo {
  entryFees?: EntryFee[];
  entryFeeNote?: string;
  entryFeesPending?: OfficialRaceConfirmation;
  timeLimits?: TimeLimit[];
  aidStations?: number;
  aidInterval?: string;
  expectedParticipants?: number;
  startTime?: string;
}

/**
 * 기념품·지급품.
 *
 * 러너가 신청 전에 실제로 확인하는 항목인데 필드가 없어 못 담고 있었다.
 * ⚠️ 미확정을 빈 값으로 두면 '안 준다'로 읽힌다 — 공식이 "미정"이라고 쓴 건
 * `pending` 에 그대로 적는다.
 */
export interface RaceKit {
  /** 전 종목 공통 지급품 (배번호·기록칩·완주메달 등) */
  items?: string[];
  /** 종목별로 다른 기념품 */
  byDistance?: { distance: string; item: string }[];
  /** 공식이 아직 공개하지 않은 항목 — 그대로 노출한다 */
  pending?: string;
  /**
   * 공식 발표 기념품 이미지 — /public 경로.
   * ⚠️ 공식 실물 사진·공식 시안만 넣는다. AI 생성 등 실물과 다른 이미지는
   * '실제 기념품'처럼 읽히는 허위 표현이라 금지. 출처는 public/images/marathon/IMAGE_CREDITS.md.
   */
  images?: { src: string; alt: string }[];
  /** 확인일 'YYYY-MM-DD' */
  verifiedAt?: string;
}

// 교통/편의
export interface Logistics {
  parking?: string;
  publicTransport?: string;
  shuttle?: string;
  bagStorage?: boolean;
}

export interface MarathonEvent {
  id: string;
  name: string;
  date: string; // 'YYYY-MM-DD'
  month: EventMonth;
  location: string;
  region: EventRegion;
  distances: EventDistance[];
  status: EventStatus;
  isMajor: boolean;
  website?: string;
  description?: string;
  courseInfo?: CourseInfo;
  raceInfo?: RaceInfo;
  raceKit?: RaceKit;
  logistics?: Logistics;
  /** 접수 시작일 'YYYY-MM-DD'. 있으면 밴드 판정과 D-day 표기에 쓴다 */
  registrationStart?: string;
  /** 접수 마감일 'YYYY-MM-DD' */
  registrationEnd?: string;
  /** 공식 마감 시각 'HH:mm' (한국 시각). 날짜만 확인됐으면 비워 둔다. */
  registrationEndTime?: string;
  /** 현재 표시하는 접수 회차에 이름이 있는 경우. */
  registrationPhaseLabel?: string;
  /**
   * 마감일이 날짜로 고지되지 않은 대회의 공식 접수 방식 그대로 (예: "선착순 3,500명 마감 — 마감일 미고지").
   * registrationEnd 가 없을 때 '미확인' 대신 이걸 보여준다 — 확인했는데 날짜가 없는 것과
   * 확인 안 한 것은 다르다.
   */
  registrationNote?: string;
  /** 대회 종료 후 확인한 기록·기록증 등 후속 안내. 지난 접수 메모와 구분한다. */
  postRaceNote?: string;
  /** status를 마지막으로 확인한 날 'YYYY-MM-DD'. 대회 상세에만 노출한다 */
  lastVerified?: string;
  /** 대회 정보 중 원문과 대조한 범위. status 확인일과 구분한다. */
  factCheck?: {
    checkedAt: string;
    sources: { title: string; url: string }[];
    note?: string;
  };
  /**
   * 공식이 일정 연기를 알렸고 새 날짜가 아직 없을 때만 true. `date`는 원래 일정 그대로 둔다.
   * 날짜가 지나도 지난 대회로 보내지 않고, 새 일정은 후속 점검한다.
   * 새 날짜가 나오면 이 플래그를 지우고 date 를 고친다.
   */
  postponed?: true;
  postponementNotice?: OfficialRaceConfirmation;
  /** 공식 원문·결과와 일정 대조 미완료. 참고 날짜이며 개최·접수를 확정 표시하지 않는다. */
  scheduleUnverified?: true;
  /** 공식 접수 기간은 알지만 현재 잔여석·결제 가능 여부를 확인하지 못한 경우. */
  registrationStatusUnverified?: true;
}

/** 목록 화면에 실제로 필요한 필드만 서버에서 클라이언트로 전달한다. */
export type MarathonListEvent = Pick<MarathonEvent,
  'id' | 'name' | 'date' | 'location' | 'region' | 'distances' | 'status' | 'isMajor' |
  'description' | 'registrationStart' | 'registrationEnd' | 'registrationEndTime' | 'registrationPhaseLabel' | 'postponed' | 'scheduleUnverified' | 'registrationStatusUnverified'
>;

export const EVENT_MONTHS: EventMonth[] = [
  '3월',
  '4월',
  '5월',
  '6월',
  '7월',
  '8월',
  '9월',
  '10월',
  '11월',
  '12월',
  '1월',
  '2월',
];

export const EVENT_REGIONS: EventRegion[] = [
  '서울', '경기', '인천', '강원',
  '충북', '충남', '대전', '세종',
  '전북', '전남', '광주',
  '경북', '경남', '대구', '울산', '부산',
  '제주',
  '오사카', '교토', '도쿄',
  '미정',
];

export const EVENT_DISTANCES: EventDistance[] = ['풀코스', '하프', '10K', '5K', '울트라', '트레일'];

export const EVENT_STATUSES: EventStatus[] = ['접수예정', '접수중', '마감', '대회종료'];
