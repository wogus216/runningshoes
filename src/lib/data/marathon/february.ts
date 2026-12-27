import type { MarathonEvent } from '@/types/marathon';

/**
 * 2월 대회 — 국내 대회와 일본 메이저 2개(교토·오사카).
 *
 * 일본 두 대회는 한국 거주자는 일본 국내 러너와 신청 창구·요금·선발 방식이 다르다.
 * 신청은 런넷(RUNNET)이 아니라 JTB스포츠스테이션이고, 여기 적힌 접수 기간도
 * 해외 러너 기준이다(일본 국내 마감은 이보다 이르거나 다르다).
 */
export const februaryEvents: MarathonEvent[] = [
  {
    id: 'daegu-marathon-2027',
    name: '2027 대구마라톤',
    date: '2027-02-28',
    month: '2월',
    location: '국채보상공원 및 대구 시내 일원',
    region: '대구',
    distances: ['풀코스', '10K'],
    status: '마감',
    isMajor: true,
    website: 'https://daegumarathon.daegu.go.kr/',
    registrationStart: '2026-12-22',
    registrationEnd: '2026-12-22',
    registrationEndTime: '18:00',
    registrationNote: '3차 접수(12/22)와 결제(12/23~24) 종료. 4차 접수 공지는 12/27 기준 없음',
    description: '2월 28일 08시 국채보상공원과 대구 시내에서 열린다. 풀코스·10km·건강달리기로 나뉜다. 12월 22일 3차 접수까지 끝났고 4차 접수 공지는 12월 27일까지 없었다. 기록증 반려 재제출은 12월 29일 23:59까지다.',
    raceInfo: {
      entryFees: [
        { distance: '풀코스', fee: 90000 },
        { distance: '10K', fee: 60000 },
        { distance: '건강달리기', fee: 30000 },
      ],
      startTime: '08:00',
    },
    factCheck: {
      checkedAt: '2026-12-27',
      sources: [{ title: '2027 대구마라톤 공식 홈페이지', url: 'https://daegumarathon.daegu.go.kr/' }],
    },
    lastVerified: '2026-12-27',
  },
  {
    id: 'gyeonggi-suwon-half-2027',
    name: '2027 경기수원국제하프마라톤',
    date: '2027-02-28',
    month: '2월',
    location: '수원종합운동장',
    region: '경기',
    distances: ['하프', '10K', '5K'],
    status: '접수중',
    isMajor: false,
    website: 'https://ggimarathon.com/ggimarathon/',
    registrationStart: '2026-11-20',
    registrationNote: '11/20 10:00부터 선착순 10,000명. 마감 여부는 공식 신청 화면에서 확인',
    registrationStatusUnverified: true,
    description: '2월 28일 수원종합운동장에서 출발하고 도착하는 하프·10km·5km 대회다. 06:30에 모여 하프 07:30, 10km 07:40, 5km 07:50 순서로 출발한다.',
    courseInfo: { courseDescription: '하프는 수원종합운동장에서 청솔마을사거리, 안죽골삼거리를 지나 푸른지대삼거리에서 돌아온다. 10km는 안죽골삼거리, 5km는 대평초교사거리에서 반환한다. 교통 협의에 따라 일부 바뀔 수 있다.' },
    raceInfo: {
      entryFees: [
        { distance: '하프', fee: 60000 },
        { distance: '10K', fee: 60000 },
        { distance: '5K', fee: 50000 },
      ],
      expectedParticipants: 10000,
      startTime: '07:30',
    },
    raceKit: {
      items: ['종목별 기념품', '배번호', '완주 메달', '간식'],
      verifiedAt: '2026-12-27',
    },
    logistics: {
      bagStorage: true,
    },
    factCheck: {
      checkedAt: '2026-12-27',
      sources: [{ title: '2027 경기수원국제하프마라톤 공식 홈페이지', url: 'https://ggimarathon.com/ggimarathon/' }],
    },
    lastVerified: '2026-12-27',
  },
  {
    id: 'jeongeup-donghak-2027',
    name: '2027 정읍동학마라톤',
    date: '2027-02-28',
    month: '2월',
    location: '정읍체육트레이닝센터',
    region: '전북',
    distances: ['풀코스', '10K', '5K'],
    status: '접수중',
    isMajor: false,
    website: 'http://jp.myrunup.kr/home/main.ubs',
    registrationStart: '2026-11-17',
    registrationEnd: '2027-01-20',
    registrationEndTime: '24:00',
    registrationNote: '1/20 24:00까지. 모집은 풀 1,300명·30km 1,200명·10km 1,500명·5km 1,000명',
    description: '2월 28일 정읍체육트레이닝센터에서 열린다. 풀코스·30km·10km·5km로 나뉘고, 봄 풀코스 전에 장거리를 점검할 30km 종목이 있다. 풀코스와 30km가 08:30에 먼저 출발한다.',
    raceInfo: {
      entryFees: [
        { distance: '풀코스', fee: 50000 },
        { distance: '30km', fee: 50000 },
        { distance: '10K', fee: 45000 },
        { distance: '5K', fee: 35000 },
      ],
      timeLimits: [
        { distance: '풀코스', hours: 5, minutes: 0 },
        { distance: '30km', hours: 4, minutes: 30 },
        { distance: '10K', hours: 1, minutes: 30 },
        { distance: '5K', hours: 1, minutes: 0 },
      ],
      expectedParticipants: 5000,
      startTime: '08:30',
    },
    raceKit: {
      byDistance: [
        { distance: '풀코스·30km·10km', item: '정읍사랑상품권 1만원 + 기념품' },
        { distance: '5K', item: '정읍사랑상품권 5천원 + 기념품' },
      ],
      verifiedAt: '2026-12-27',
    },
    logistics: {
      shuttle: '2027년 셔틀 운영 여부는 아직 확정되지 않았다.',
    },
    factCheck: {
      checkedAt: '2026-12-27',
      sources: [{ title: '2027 정읍동학마라톤 공식 홈페이지', url: 'http://jp.myrunup.kr/home/main.ubs' }],
    },
    lastVerified: '2026-12-27',
  },
  {
    id: 'jeonbuk-samiljeol-marathon-2027',
    name: '전북특별자치도 3.1절 마라톤',
    date: '2027-02-28',
    month: '2월',
    location: '전주월드컵경기장',
    region: '전북',
    distances: ['하프', '10K', '5K'],
    status: '접수중',
    isMajor: false,
    website: 'https://jbrun31.com/',
    registrationNote: '종목별로 접수·결제 일정이 다르다. 공식 접수 달력에서 확인',
    registrationStatusUnverified: true,
    description: '2월 28일 전주월드컵경기장에서 열리는 삼일절 기념 대회다. 하프·10km·5km와 함께 3.1절을 뜻하는 31km 종목이 있다. 출발 시각과 최종 코스는 추후 안내할 예정이다.',
    raceInfo: {
      entryFees: [
        { distance: '31km', fee: 60000 },
        { distance: '하프', fee: 55000 },
        { distance: '10K', fee: 50000 },
        { distance: '5K', fee: 45000 },
      ],
    },
    raceKit: {
      items: ['기능성 티셔츠', '헤어밴드'],
      byDistance: [
        { distance: '31km', item: '완주 메달·기록칩' },
        { distance: '5K', item: '기록칩 제외' },
      ],
      pending: '최종 지급품은 추후 안내',
      verifiedAt: '2026-12-27',
    },
    factCheck: {
      checkedAt: '2026-12-27',
      sources: [{ title: '전북특별자치도 3.1절 마라톤 공식 홈페이지', url: 'https://jbrun31.com/' }],
    },
    lastVerified: '2026-12-27',
  },
  {
    id: "kyoto-marathon-2027",
    name: "교토 마라톤 2027",
    date: "2027-02-21",
    month: "2월",
    location: "타케비시 스타디움 교토(니시쿄고쿠) 출발 → 헤이안진구 앞 도착",
    region: "교토",
    distances: [
      "풀코스"
    ],
    status: "마감",
    isMajor: true,
    website: "https://kyoto-marathon.com/",
    description: "2027년 2월 21일 09시 출발. 해외 거주자 3,000명 선착순 모집은 2026년 9월 30일 17시 JST에 종료됐다. 해외 참가비 35,000엔. 2월 19·20일 미야코메세에서 신분증 원본을 제시해 본인 수령하며 당일·대리 수령은 불가.",
    courseInfo: {
      "certification": "AIMS",
      "courseDescription": "타케비시 스타디움 교토에서 헤이안진구 앞까지 세계문화유산 7곳을 지나는 코스. 공식 요강은 비포장 강변이 포함돼 비가 오면 달리기 어려울 수 있다고 안내한다."
    },
    raceInfo: {
      entryFees: [{ distance: "해외 풀코스", fee: 35000, currency: "JPY" }],
      "timeLimits": [
        {
          "distance": "풀코스",
          "hours": 6,
          "minutes": 0
        }
      ],
      "startTime": "09:00"
    },
    logistics: {
      "bagStorage": true
    },
    raceKit: {
      "items": [
        "참가상 타월(대회 당일 출전자 전원, 러너 접수처가 아니라 당일 지급)",
        "완주 메달·메달 리본(완주자)",
        "오리지널 후로시키(보자기) — 러너 접수를 마친 해외 러너 한정"
      ],
      "pending": "선택 구매 기념품(신청 때만 주문 가능)으로 오리지널 넥게이터 2,500엔·오리지널 마이컵 1,200엔이 있었습니다. 배번호 등은 대회 전 이틀(2027년 2월 19일 13:30~20:00, 20일 10:30~19:00, 일본시간=한국시간 동일) 교토 미야코메세에서 본인이 신분증 원본을 들고 직접 받아야 하며, 대회 당일 수령과 대리 수령은 안 됩니다.",
      "verifiedAt": "2026-11-10"
    },
    registrationStart: "2026-07-16",
    registrationEnd: "2026-09-30",
    lastVerified: "2026-11-10",
    registrationNote: "11/10 공식 영문 접수 마감 확인. 09:00~15:00 신호총 기준 6시간이며 중간 관문이 있다. 신청 후 개인 사정 변경·취소·환불 불가와 대회 전체 취소 규정은 구분해 확인.",
  },
  {
    id: "osaka-marathon-2027",
    name: "오사카 마라톤 2027",
    date: "2027-02-28",
    month: "2월",
    location: "오사카부청 앞 출발 → 오사카성 공원 도착",
    region: "오사카",
    distances: [
      "풀코스"
    ],
    status: "마감",
    isMajor: true,
    website: "https://jtbsports.jp/en/detail/nays3",
    registrationNote: "해외 JTB 일반 신청은 8월 28일 17시 JST 마감. 결과는 9월 28일 대표자에게 발송, 당첨자 납부는 10월 19일 23:59 종료. 그룹은 대표자가 결과를 전달·납부한다. 2027년 2월 26일 11:00~19:00·27일 10:00~18:00 INTEX 6호관 본인 수령, 당일·대리 수령 불가(11/10 JTB 공개 안내 대조).",
    description: "2월 28일 09:15 첫 웨이브, 16:15 종료. 해외 개인 US$145·그룹 1인 US$150에 최소 자선기부 US$10과 해외 사무수수료 11%가 추가된다. 개인 최소 구성 (145+10)×1.11=US$172.05는 산술 예시이며 선택 상품·추가 기부·카드 수수료로 실제 부담은 달라진다. 일반 신청·납부 기한은 종료됐다.",
    courseInfo: {
      "courseDescription": "오사카부청 앞에서 출발해 오사카성 공원에서 끝나는 풀마라톤 코스. 본인 웨이브와 관문은 최종 참가자 안내에서 확인한다."
    },
    raceInfo: {
      entryFees: [
        { distance: "해외 개인", fee: 172.05, currency: "USD" },
        { distance: "해외 그룹 1인", fee: 177.6, currency: "USD" },
      ],
      entryFeeNote: "필수 비용을 합산한 최소 금액입니다. 개인 US$145 또는 그룹 1인 US$150에 최소 기부 US$10을 더하고 11% 사무수수료를 적용했습니다. 선택 상품·추가 기부·카드 수수료는 별도입니다.",
      "timeLimits": [
        {
          "distance": "풀코스",
          "hours": 7,
          "minutes": 0
        }
      ],
      "startTime": "09:15"
    },
    registrationStart: "2026-07-28",
    registrationEnd: "2026-08-28",
    lastVerified: "2026-11-10",
  },
];
