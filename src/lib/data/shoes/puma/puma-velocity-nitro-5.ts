import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-10. 확인 범위와 한계는 verification 참조.
export const shoe: Shoe = {
  id: 'puma-velocity-nitro-5',
  slug: 'puma-velocity-nitro-5',
  brand: 'Puma',
  name: '벨로시티 나이트로 5',
  imageCaption: "벨로시티 나이트로 5 PUMA White / Ultra Red 사진(312944-05)입니다. 푸마 한국 공식 상품 갤러리와 대조했습니다. 구매할 색상·성별·폭 옵션을 구분하세요.",
  imageSource: {"title":"PUMA 한국 공식 상품 갤러리","url":"https://kr.puma.com/kr/ko/pd/velocity-nitro-5/312944.html?dwvar_312944_color=05"},
  image: '/images/shoes/puma/velocitynitro5/side.webp',
  images: [
    '/images/shoes/puma/velocitynitro5/side.webp',
    '/images/shoes/puma/velocitynitro5/angle.webp',
    '/images/shoes/puma/velocitynitro5/top.webp',
    '/images/shoes/puma/velocitynitro5/detail.webp',
  ],
  category: '입문화',
  price: 179000,
  description: 'A-TPU NITROFOAM 두 층 · PUMAGRIP 구조의 벨로시티 나이트로 5. RunRepeat 실험실 검체 238g·31.3/26.1mm. 한국 공식 312944_10 정가 179,000원(11/13 선택 상품).',
  oneliner: 'A-TPU NITROFOAM 두 층 · PUMAGRIP · 238g (RunRepeat 실험실 검체)',
  editorComment: '2026-11-10 원문 재확인. 2026-11-13 한국 공식 남성 선택 색상 312944_10의 정가 179,000원, 표시 판매가 114,560원을 본문에서 확인했습니다. 해당 품번의 정가와 할인 가격을 구분하며 다른 성별·색상·폭·특별판의 동일 가격이나 실제 재고·결제 가능 여부를 뜻하지 않습니다. 한국 230g(UK8/270mm)·35/27mm·8mm, DOR 소개 244g(남성US9)/210g(여성US8)·33/25mm·8mm와 RR238g·31.3/26.1mm·5.2mm를 나눕니다. 여성 한국PDP의 230g/UK8 복제 문구를 여성US8 무게로 바꾸지 않습니다. 주층 40.5AC·보조 34.9AC와 David의 매우 부드러운 전체 체감은 다른 척도입니다. 남녀WIDE FIT상품은 확인했지만 2E/4E와 현재 선택 재고는 미확인입니다. 권장수명 800km는 시험조건 미공개 제조사 안내로 독립 수명이 아니며 기존 500km·km당 358원·와이드면 안전 보장을 제거했습니다. DOR David(남성US9.5)는 좁은 힐/중족과 보통 전족·충분한 볼륨, 패딩 어퍼·혀의 고정을 좋아했습니다. 매우 부드러운 전통 데일리·유연한 앞발과 적당한 탄성을 느꼈고 빠른 주행도 가능했으나 데일리를 선호했습니다. 주로 여름 도로로 험한 접지 조건 시험은 제한적입니다. RR 내부 최광폭 92.6mm·엄지 72.1mm·높이 26.3mm입니다. 너비 하나로 발등·길이·힐 고정이나 한국 와이드 적합을 보장하지 않습니다. 실제 규격·양말에서 접촉과 전환을 확인하세요. 자체 착화 후기가 아닌 원문 기반 에디터 분석입니다.',
  tags: [
    '입문화',
    '데일리 트레이너',
    'NITROFOAM',
    '와이드',
    '신상',
  ],
  specs: {
    weight: 238,
    drop: 5.2,
  },
  biomechanics: {
    stackHeight: { heel: 31.3, forefoot: 26.1 },
    drop: 5.2,
    midsoleType: 'NITROFOAM 두 층',
  },
  koreanFootFit: { wideOptions: true },
  targetUsers: {
    recommended: [
      '실제 규격에서 앞코·힐 고정과 전환을 비교하려는 러너',
      '공시·실측·개인 체감의 조건을 구분하려는 러너',
    ],
    notRecommended: [
      '시착에서 압박·마찰·불편한 전환이 남는 경우',
      '짧은 시험과 광고를 수명·개인 기록·임상 효과로 읽는 경우',
    ],
  },
  priceAnalysis: {
    priceTier: 'mid',
    alternatives: [
      'puma-velocity-nitro-4',
      'nike-pegasus-42',
      'asics-novablast-5',
    ],
  },
  features: [
    'A-TPU NITROFOAM 두 층 · PUMAGRIP',
    '238g · 31.3/26.1mm · 드롭 5.2mm (RunRepeat 실험실 검체)',
    'Nitro 두 층과 유연한 전족·큰 로커 없는 구조를 확인했습니다. 별도 플레이트 유무의 명시적 근거는 이번 범위에서 미확인입니다.',
    'RR 내부 최광폭 92.6mm·엄지 72.1mm·높이 26.3mm입니다. 너비 하나로 발등·길이·힐 고정이나 한국 와이드 적합을 보장하지 않습니다. 실제 규격·양말에서 접촉과 전환을 확인하세요.',
  ],
  detailedSpecs: {
    weight: '238g (RunRepeat 실험실 검체). 한국 230g(UK8/270mm)·35/27mm·8mm, DOR 소개 244g(남성US9)/210g(여성US8)·33/25mm·8mm와 RR238g·31.3/26.1mm·5.2mm를 나눕니다. 여성 한국PDP의 230g/UK8 복제 문구를 여성US8 무게로 바꾸지 않습니다.',
    stackHeight: '31.3/26.1mm (RunRepeat 실험실 검체, 힐/전족부). 출처별 다른 공시는 무게 항목 참조.',
    drop: '5.2mm (RunRepeat 실험실 검체). 한국 230g(UK8/270mm)·35/27mm·8mm, DOR 소개 244g(남성US9)/210g(여성US8)·33/25mm·8mm와 RR238g·31.3/26.1mm·5.2mm를 나눕니다. 여성 한국PDP의 230g/UK8 복제 문구를 여성US8 무게로 바꾸지 않습니다.',
    midsole: 'A-TPU NITROFOAM 두 층 · PUMAGRIP. 주폼 40.5AC·보조 34.9AC, 힐/전족부 SA 129/101·에너지 리턴 64/69.3%. 주층 40.5AC·보조 34.9AC와 David의 매우 부드러운 전체 체감은 다른 척도입니다. 남녀WIDE FIT상품은 확인했지만 2E/4E와 현재 선택 재고는 미확인입니다. 권장수명 800km는 시험조건 미공개 제조사 안내로 독립 수명이 아니며 기존 500km·km당 358원·와이드면 안전 보장을 제거했습니다.',
    plate: 'Nitro 두 층과 유연한 전족·큰 로커 없는 구조를 확인했습니다. 별도 플레이트 유무의 명시적 근거는 이번 범위에서 미확인입니다.',
    width: 'RR 내부 최광폭 92.6mm·엄지 부위 72.1mm·높이 26.3mm. RR 내부 최광폭 92.6mm·엄지 72.1mm·높이 26.3mm입니다. 너비 하나로 발등·길이·힐 고정이나 한국 와이드 적합을 보장하지 않습니다. 실제 규격·양말에서 접촉과 전환을 확인하세요. 2026-12-27 푸마 공식몰에 남성 와이드(313690)와 여성 와이드(313691)가 있었습니다. 2E/4E 표기는 미확인입니다.',
    durability: '검증된 공통 수명 km 미확인. 국소 마모·짧은 착화 후기를 주행 수명으로 환산하지 않습니다.',
    price: '2026-11-13 한국 공식 남성 선택 색상 312944_10의 정가 179,000원, 표시 판매가 114,560원을 본문에서 확인했습니다. 해당 품번의 정가와 할인 가격을 구분하며 다른 성별·색상·폭·특별판의 동일 가격이나 실제 재고·결제 가능 여부를 뜻하지 않습니다.',
  },
  reviews: [
    {
      userType: '원문 기반 에디터 분석',
      source: 'editor',
      sourceUrl: 'https://runrepeat.com/puma-velocity-nitro-5',
      text: '한국 230g(UK8/270mm)·35/27mm·8mm, DOR 소개 244g(남성US9)/210g(여성US8)·33/25mm·8mm와 RR238g·31.3/26.1mm·5.2mm를 나눕니다. 여성 한국PDP의 230g/UK8 복제 문구를 여성US8 무게로 바꾸지 않습니다. 주층 40.5AC·보조 34.9AC와 David의 매우 부드러운 전체 체감은 다른 척도입니다. 남녀WIDE FIT상품은 확인했지만 2E/4E와 현재 선택 재고는 미확인입니다. 권장수명 800km는 시험조건 미공개 제조사 안내로 독립 수명이 아니며 기존 500km·km당 358원·와이드면 안전 보장을 제거했습니다.',
    },
    {
      userType: '외부 착화 의견 요약 · Doctors of Running',
      source: 'editor',
      sourceUrl: 'https://www.doctorsofrunning.com/puma-velocity-nitro-5-review/',
      text: 'DOR David(남성US9.5)는 좁은 힐/중족과 보통 전족·충분한 볼륨, 패딩 어퍼·혀의 고정을 좋아했습니다. 매우 부드러운 전통 데일리·유연한 앞발과 적당한 탄성을 느꼈고 빠른 주행도 가능했으나 데일리를 선호했습니다. 주로 여름 도로로 험한 접지 조건 시험은 제한적입니다.',
    },
  ],
  similarShoes: [
    'puma-velocity-nitro-4',
    'nike-pegasus-42',
    'asics-novablast-5',
    'mizuno-wave-rider-30',
  ],
  relatedPosts: [
    {
      slug: 'puma-running-shoes-lineup-tier-guide-2026',
      title: '푸마 러닝화 라인업 — 세대·폼·판·핏으로 비교하기',
    },
  ],
  purchaseLinks: [
    {
      "store": "네이버",
      "url": "https://naver.me/GahHG98i",
      "note": "2026-11-13 판매 페이지 확인: 남성 벨로시티 나이트로 5 31294415 구매대행 상품입니다. 판매 속성의 지퍼 표기는 제조사 구조 확인과 구분하세요. 선택 사이즈·최종 가격·현재 재고와 결제 가능 여부는 판매처에서 확인하세요."
    }
  ],
  verification: {
    checkedAt: '2026-11-30',
    scope: '한국 상품 조건, 해외 실험실·제조사 공시와 외부 착화 의견의 확인 범위를 구분했습니다. 제품 전체 검증 완료 표지가 아닙니다. / 2026-11-13 후속: 정확 한국 품번의 정가·표시 판매가만 재확인. 기존 랩·리뷰·타 색상·성별·폭의 새 검증 아님. / 2026-11-30: RunRepeat 원문의 힐·전족부 스택과 드롭을 확인해 비교 항목에 연결했습니다.',
    sources: [
      {"label": "푸마 한국 공식몰 벨로시티 나이트로 5 와이드", "url": "https://kr.puma.com/kr/ko/pd/x/313690.html", "note": "2026-12-27 푸마 공식몰에 남성 와이드(313690)와 여성 와이드(313691)가 있었습니다. 2E/4E 표기는 미확인입니다."},
      {
        "url": "https://kr.puma.com/kr/ko/pd/%EB%B2%A8%EB%A1%9C%EC%8B%9C%ED%8B%B0-%EB%82%98%EC%9D%B4%ED%8A%B8%EB%A1%9C-5-%3Cbr%3Evelocity-nitro-5/312944.html?dwvar_312944_color=10",
        "note": "2026-11-13 한국 공식 남성 선택 색상 312944_10의 정가 179,000원, 표시 판매가 114,560원을 본문에서 확인했습니다. 해당 품번의 정가와 할인 가격을 구분하며 다른 성별·색상·폭·특별판의 동일 가격이나 실제 재고·결제 가능 여부를 뜻하지 않습니다. 가격 후속 대조이며 기존 측정·실착 원문 확인일은 별도입니다.",
        "label": "한국 공식 선택 품번 정가·할인가 재확인 · 2026-11-13"
      },
      {
        "label": "한국 공식 312944_10",
        "url": "https://kr.puma.com/kr/ko/pd/벨로시티-나이트로-5-%3Cbr%3Evelocity-nitro-5/312944.html?dwvar_312944_color=10",
        "note": "캐시 yesterday; 현재가격·선택재고 미확인."
      },
      {
        "label": "한국 공식 313690_01",
        "url": "https://kr.puma.com/kr/ko/pd/벨로시티-나이트로-5-와이드-%3Cbr%3Evelocity-nitro-5-wide/313690.html?dwvar_313690_color=01",
        "note": "캐시 3 days ago; 현재가격·선택재고 미확인."
      },
      {
        "label": "한국 공식 312945_05",
        "url": "https://kr.puma.com/kr/ko/pd/벨로시티-나이트로-5-우먼스-%3Cbr%3Evelocity-nitro-5-wns/312945.html",
        "note": "캐시 last week; 현재가격·선택재고 미확인."
      },
      {
        "label": "한국 공식 312945_09",
        "url": "https://kr.puma.com/kr/ko/pd/벨로시티-나이트로-5-우먼스-%3Cbr%3Evelocity-nitro-5-wns/312945.html?dwvar_312945_color=09",
        "note": "캐시 2 weeks ago; 현재가격·선택재고 미확인."
      },
      {
        "label": "한국 공식 313691_01",
        "url": "https://kr.puma.com/kr/ko/pd/벨로시티-나이트로-5-와이드-우먼스-%3Cbr%3Evelocity-nitro-5-wide-wns/313691.html",
        "note": "캐시 2 weeks ago; 현재가격·선택재고 미확인."
      },
      {
        "label": "RunRepeat 동세대 실험실 원문",
        "url": "https://runrepeat.com/puma-velocity-nitro-5",
        "note": "공시 일반 검체 정책은 남성 US9. 실제 검체 라벨·폭 미확인. 238g·31.3/26.1mm·5.2mm. 주층 40.5AC·보조 34.9AC와 David의 매우 부드러운 전체 체감은 다른 척도입니다. 남녀WIDE FIT상품은 확인했지만 2E/4E와 현재 선택 재고는 미확인입니다. 권장수명 800km는 시험조건 미공개 제조사 안내로 독립 수명이 아니며 기존 500km·km당 358원·와이드면 안전 보장을 제거했습니다."
      },
      {
        "label": "Doctors of Running 동세대 원문",
        "url": "https://www.doctorsofrunning.com/puma-velocity-nitro-5-review/",
        "note": "한국 230g(UK8/270mm)·35/27mm·8mm, DOR 소개 244g(남성US9)/210g(여성US8)·33/25mm·8mm와 RR238g·31.3/26.1mm·5.2mm를 나눕니다. 여성 한국PDP의 230g/UK8 복제 문구를 여성US8 무게로 바꾸지 않습니다."
      },
      {
        "label": "RunRepeat 측정법",
        "url": "https://runrepeat.com/testing-methodology",
        "note": "AC·HA·HC, SA·에너지 리턴, BR·구방식 1~5와 내부/외부 폭을 구분합니다. 일반 정책은 개별 라벨 확인과 다릅니다."
      }
    ],
    limitations: [
      '모델별 임상 예방·치료 등급, 공통 최적 페이스·주행 수명·km당 비용은 미확인으로 제거했습니다.',
      '에디터 평점·1~10점·발볼 및 계절 분류·구매 링크는 모든 항목을 새로 검증한 수치나 임상 효과가 아닙니다.',
      '판매 조건은 확인한 상품·시점에 한정합니다. 미확인을 미출시·단종·전국 재고 없음으로 해석하지 않습니다.',
    ],
  },
};
