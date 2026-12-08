import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-10. 확인 범위와 한계는 verification 참조.
export const shoe: Shoe = {
  id: 'asics-gel-slowcush',
  slug: 'asics-gel-slowcush',
  brand: 'Asics',
  name: '젤 슬로우쿠시',
  category: '쿠션화',
  price: 249000,
  imageCaption: "젤 슬로우쿠시 사진(1013A187-800 · ORANGE GLOW/CHERRY TOMATO)은 ASICS 공식 상품 사진과 모델·색상·구도를 대조했습니다. 사진 품번을 한국 판매 규격·가격으로 읽지 마세요.",
  imageSource: {"title":"ASICS 공식 상품 갤러리","url":"https://www.asics.com/sg/en-sg/gel-slowcush/p/1013A187-800.html"},
  image: '/images/shoes/asics/gelslowcush/side.webp',
  images: [
    '/images/shoes/asics/gelslowcush/side.webp',
    '/images/shoes/asics/gelslowcush/angle.webp',
    '/images/shoes/asics/gelslowcush/front.webp',
    '/images/shoes/asics/gelslowcush/back.webp',
    '/images/shoes/asics/gelslowcush/top.webp',
    '/images/shoes/asics/gelslowcush/outsole.webp',
  ],
  description: 'FF LUXE PLUS·PureGEL PLUS를 쓴 쿠션화. RTINGS 남성 US 9 실측 279.7g·46.6/36.2mm·드롭 10.4mm. 한국 1013A187.250 확인 정가 249,000원(11/14).',
  oneliner: '회복런·이지런용 맥시멀 쿠션 · 279.7g·드롭 10.4mm (RTINGS 남성 US 9)',
  editorComment: '2026-11-30 RTINGS의 Soft Oat/Simply Taupe 남성 US 9 실측을 반영했습니다. Doctors of Running 소개값은 298g·48/40mm·8mm(남성 US 9/여성 US 10.5)입니다. 일본·싱가포르 공식 자료는 FF LUXE PLUS, 뒤꿈치 PureGEL PLUS, HYBRID ASICSGRIP을 명시합니다. 약 20% 경량화는 젤 부품에 관한 제조사 설명입니다. RTINGS는 느린 페이스에서 충격 흡수가 좋고 빠른 페이스에서는 리턴이 약하다고 평가했습니다. DOR 착화 리뷰는 낮은 앞발 볼륨과 발등 공간을 짚었습니다. 발등이 높거나 두꺼운 양말을 신는다면 앞코 높이와 힐 고정을 함께 확인하세요. 11/14 한국 공식 정가 249,000원은 남녀공용 1013A187.250 기준이며 현재 재고·다른 품번의 가격·국내 폭 옵션은 별도 확인이 필요합니다.',
  tags: [
    '쿠션화',
    '맥시멀',
    '회복런',
    '이지런',
    '로커',
    '신상',
  ],
  specs: {
    weight: 279.7,
    drop: 10.4,
  },
  biomechanics: {
    stackHeight: { heel: 46.6, forefoot: 36.2 },
    drop: 10.4,
    carbonPlate: false,
    plateType: null,
    midsoleType: 'FF LUXE PLUS · 뒤꿈치 PureGEL PLUS',
  },
  koreanFootFit: {
  },
  targetUsers: {
    recommended: [
      '실제 규격에서 낮은 앞코·중족·힐 고정을 비교하려는 러너',
      '공시·랩·개인 체감과 원문 상충을 구분하려는 러너',
    ],
    notRecommended: [
      '시착에서 압박·마찰·불편한 전환이 남는 경우',
      '국소 마모·개인 경험을 공통 수명·임상 효과로 읽는 경우',
    ],
  },
  priceAnalysis: {
    priceTier: 'premium',
    alternatives: [
      'brooks-glycerin-max-2',
      'saucony-paramount-max',
      'hoka-bondi-9',
    ],
  },
  features: [
    'FF LUXE PLUS · 뒤꿈치 PureGEL PLUS · 로커',
    '279.7g · 46.6/36.2mm · 드롭 10.4mm (RTINGS 남성 US 9)',
    'RTINGS 압축 에너지 리턴 뒤꿈치/앞발 68.3/70.1%',
    'RTINGS 내부 전족부 폭 96mm · 발등이 높은 경우 앞코 높이와 고정 확인',
  ],
  detailedSpecs: {
    weight: '279.7g (RTINGS 남성 US 9 검체). Doctors of Running 소개값은 298g·48/40mm·8mm(남성 US 9/여성 US 10.5)입니다.',
    stackHeight: '46.6/36.2mm (RTINGS 검체, 뒤꿈치/앞발). DOR 소개값 48/40mm.',
    drop: '10.4mm (RTINGS 검체). DOR 소개값 8mm.',
    midsole: 'FF LUXE PLUS · 뒤꿈치 PureGEL PLUS (ASICS 공식). RTINGS 압축 에너지 리턴은 뒤꿈치 68.3%, 앞발 70.1%입니다. RunRepeat의 에너지 리턴 및 SA와는 시험법이 다릅니다. 같은 제품의 RunRepeat SA·AC/HA는 미확인입니다.',
    plate: 'RTINGS가 시험한 남성 US 9 검체의 플레이트 항목은 없음입니다.',
    width: 'RTINGS 남성 US 9 내부 전족부 폭 96mm, 내부 뒤꿈치 폭 67mm. RunRepeat의 엄지 부위 폭이나 한국 판매 폭의 치수로 해석할 수 없습니다. DOR 리뷰어는 낮은 앞발 볼륨을 언급했습니다.',
    durability: '검증된 공통 수명 km 미확인. 국소 마모·짧은 착화 후기를 주행 수명으로 환산하지 않습니다.',
    price: '2026-11-14 한국 공식 남녀공용 1013A187.250의 할인 전 기준 가격과 현재 표시 판매가는 모두 249,000원으로 확인했습니다. 대표 가격은 이 선택 품번 기준입니다. 최초 출시가·다른 색상/성별/폭의 가격·쿠폰 적용 금액과 실제 결제 재고는 미확인입니다.',
  },
  reviews: [
    {
      userType: '원문 기반 실측 분석 · RTINGS',
      source: 'editor',
      sourceUrl: 'https://www.rtings.com/running-shoes/reviews/asics/gel-slowcush',
      text: 'RTINGS 남성 US 9 검체는 279.7g, 뒤꿈치/앞발 스택 46.6/36.2mm, 드롭 10.4mm입니다. 해당 시험에서 뒤꿈치와 앞발 모두 충격을 잘 흡수했지만, 압축 후 리턴이 낮아 템포를 올릴 때 탄력이 부족하다고 평가했습니다. 충격 흡수를 우선하는 회복런과 이지런에서 비교할 만합니다.',
    },
    {
      userType: '외부 착화 의견 요약 · Doctors of Running',
      source: 'editor',
      sourceUrl: 'https://www.doctorsofrunning.com/asics-gel-slowcush-review/',
      text: 'DOR Matt(남성US10/JP28/EU44)는 넓고 늘어나는 메시지만 낮은 앞발 볼륨·발등, 강한 거싯 혀와 밀착 패딩 힐을 적었습니다. 부드럽고 제어되는 탄성과 매끄러운 로커는 이지·롱런에서 좋았으나 속도 활용은 적었습니다.35마일의 약한 마모는 수명 시험이 아니며 성긴 Hybrid ASICSGRIP·노출 폼은 거친 표면에서 제한이 있었습니다.',
    },
  ],
  similarShoes: [
    'asics-gel-nimbus-28',
    'saucony-paramount-max',
    'hoka-bondi-9',
    'brooks-glycerin-max-2',
    'nike-vomero-18',
  ],
  relatedPosts: [
    {
      slug: 'asics-gel-slowcush-korea-launch-2026',
      title: '젤 슬로우쿠시 업데이트 —48/40mm 소개값과 Matt의 로커·발등·힐 고정',
    },
    {
      slug: 'recovery-run-vs-lsd-guide-2026',
      title: '회복런과LSD — 낮은 강도와 낮은 총부하는 다릅니다',
    },
    {
      slug: 'asics-running-shoes-lineup-tier-guide-2026',
      title: '아식스 러닝화 라인업 — 세대·폼·판·핏으로 비교하기',
    },
  ],
  verification: {
    "checkedAt": "2026-11-30",
    "scope": "11/30 RTINGS 실측과 DOR 소개·착화 의견을 대조했습니다. 한국 가격은 11/14 확인한 품번 기준입니다.",
    "sources": [
      {
        "label": "RTINGS GEL-SLOWCUSH 동세대 실측 · 2026-11-30 대조",
        "url": "https://www.rtings.com/running-shoes/reviews/asics/gel-slowcush",
        "note": "Soft Oat/Simply Taupe 남성 US 9 검체. 무게·스택·드롭·내부 전족부 및 뒤꿈치 폭·압축 리턴의 원문과 시험 조건을 대조했습니다."
      },
      {
        "label": "한국 공식 1013A187.250 — 2026-11-14 정가/판매가 구분",
        "url": "https://m.asics.co.kr/p/AKR_112631101-250",
        "note": "2026-11-14 한국 공식 남녀공용 1013A187.250의 할인 전 기준 가격과 현재 표시 판매가는 모두 249,000원으로 확인했습니다. 대표 가격은 이 선택 품번 기준입니다. 최초 출시가·다른 색상/성별/폭의 가격·쿠폰 적용 금액과 실제 결제 재고는 미확인입니다."
      },
      {
        "label": "Doctors of Running 동세대 원문",
        "url": "https://www.doctorsofrunning.com/asics-gel-slowcush-review/",
        "note": "소개값 298g·48/40mm·8mm와 남성 US 10 리뷰어의 착화 의견입니다. RTINGS 검체의 실측과 별개입니다."
      },
      {
        "label": "ASICS 일본 GEL-SLOWCUSH 발표 · 2026-10-01",
        "url": "https://corp.asics.com/jp/press/article/2026-10-01_gel-slowcush",
        "note": "11/12 본문 재확인: FF LUXE PLUS·힐 PureGEL PLUS. 젤 약 20% 경량화는 부품 비교 제조사 주장. 10/8은 일본 발매일이며 한국 출시일의 근거가 아님."
      },
      {
        "label": "ASICS 싱가포르 정확 상품 1013A187-250",
        "url": "https://www.asics.com/sg/en-sg/gel-slowcush/p/1013A187-250.html",
        "note": "11/12 본문 재확인: HYBRID ASICSGRIP은 ASICSGRIP과 AHARPLUS의 조합. 한국 포장·현재 가격·폭 증거로 쓰지 않음."
      }
    ],
    "limitations": [
      "모델별 임상 예방·치료 등급, 공통 최적 페이스·주행 수명·km당 비용은 미확인으로 제거했습니다.",
      "에디터 평점·1~10점·발볼 및 계절 분류·구매 링크는 모든 항목을 새로 검증한 수치나 임상 효과가 아닙니다.",
      "판매 조건은 확인한 상품·시점에 한정합니다. 미확인을 미출시·단종·전국 재고 없음으로 해석하지 않습니다.",
      "동세대 RunRepeat 원문은 확인 범위에서 미게시입니다. RTINGS 압축 리턴과 내부 전족부 폭은 RunRepeat의 시험 항목과 직접 비교하지 않습니다."
    ]
  },
};
