// ⚠️ 자동 생성 파일 — 손으로 고치지 마세요. `npm run popular` 로 갱신합니다.
//
// GA4 실측(pagePath × screenPageViews)에서 뽑은 인기 순위입니다.
// 조회수 숫자는 일부러 담지 않습니다 — 개별 페이지 조회수가 수십~수백 규모라
// 화면에 노출하면 죽은 사이트로 읽힙니다. 순위(배열 순서)만 씁니다.
//
// 표기 규칙: "실시간 인기" 같은 문구 금지(SSG라 사실이 아님).
// `windowDays`·`generatedAt` 을 근거로 "최근 N일 기준"으로 표기하세요.

export interface PopularData {
  /** 생성일 (KST) */
  generatedAt: string;
  /** 집계 창 (일) */
  windowDays: number;
  /** 카테고리 → 인기순 slug 배열 */
  shoesByCategory: Record<string, string[]>;
  /** 직전 같은 기간 대비 조회수 증가폭 상위 */
  trendingShoes: string[];
  /** 많이 읽은 글 slug 배열 */
  posts: string[];
}

export const popular: PopularData = {
  generatedAt: '2026-12-15',
  windowDays: 28,
  shoesByCategory: {
      "입문화": [
          "saucony-ride-19"
      ],
      "데일리": [
          "puma-deviate-pure-nitro"
      ],
      "쿠션화": [
          "brooks-ghost-max-4"
      ],
      "레이싱": [
          "hoka-rocket-x-3"
      ],
      "안정화": [
          "asics-gel-kayano-33"
      ],
      "트레일": [
          "nike-ultrafly"
      ]
  },
  trendingShoes: [
      "mizuno-hyperwarp-elite",
      "mizuno-hyperwarp-pro",
      "mizuno-hyperwarp-pure"
  ],
  posts: [
      "puma-fast-rb-nitro-elite-2-not-race-legal-2026",
      "adidas-adizero-evo-sl-vs-boston-13-daily-2026",
      "kspo-free-running-class",
      "2027-seoul-marathon-gold-package",
      "new-balance-running-shoes-lineup-tier-guide-2026"
  ],
};
