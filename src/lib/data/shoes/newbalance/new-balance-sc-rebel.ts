import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-10. 확인 범위와 한계는 verification 참조.
export const shoe: Shoe = {
  id: 'new-balance-sc-rebel',
  slug: 'new-balance-sc-rebel',
  brand: 'New Balance',
  name: 'SC Rebel V1',
  imageCaption: "SC Rebel 사진은 뉴발란스 MREBX4A2(Pistachio Butter / Morel) 공식 이미지와 대조했습니다. 한국 공식 갤러리 기록이 있으나 사진 품번을 한국 현재 판매 조건으로 읽지 마세요.",
  imageSource: {"title":"New Balance 상품 갤러리","url":"https://www.newbalance.com/pd/supercomp-rebel/MREBX4A2-D-14.html"},
  image: '/images/shoes/newbalance/screbel/side.webp',
  images: [
    '/images/shoes/newbalance/screbel/side.webp',
    '/images/shoes/newbalance/screbel/front.webp',
    '/images/shoes/newbalance/screbel/back.webp',
    '/images/shoes/newbalance/screbel/angle.webp',
    '/images/shoes/newbalance/screbel/outsole.webp',
    '/images/shoes/newbalance/screbel/top.webp',
  ],
  category: '레이싱',
  price: 259000,
  description: 'SuperComp Rebel · Infinion · 지면 쪽 EnergyARC 구조의 SC Rebel V1. RunRepeat 실험실 검체 207g·38.3/29.5mm. 한국 공식 선택 품번 정가 참고 259,000원(11/14). 실제 결제·재고 미확인.',
  oneliner: 'SuperComp Rebel · Infinion · 지면 쪽 EnergyARC · 207g (RunRepeat 실험실 검체)',
  editorComment: '2026-11-12 판 소재 원문 재확인. 2026-12-27 뉴발란스 공식몰 정가는 259,000원이고 남성 2E와 여성 D가 있었습니다. 선택 재고는 미확인입니다. 판매캐시와 현재 결제가는 다를 수 있으며 글로벌 폭을 한국 판매 증거로 쓰지 않습니다. 미국 공식 222g(남성 9.5M)·4mm, DOR 소개 218g(남성US9.5)/174g(여성US7)·40/36mm·4mm와 RR207g·38.3/29.5mm·8.8mm를 구분합니다. 같은 검체의 감량·개인 체감 드롭으로 고정하지 않습니다. 확인한 미국 공식 상품은 Infinion과 propulsion plate를 명시하고, 일본 공식 발표는 나일론 판으로 설명합니다. RR A-TPU와 DOR의 TPEE/EVA 같다는 추측을 합쳐 조성을 확정하지 않습니다. 8월 22일 출시·450km·미확인 매체 9.99점·입문자 금지 보장을 반복하지 않습니다. DOR Matt(남성US10)는 낮고 테이퍼진 레이스 같은 정사이즈 핏·좋은 거싯 고정, 튀는 힐·어색한 중족 돌출·이른 전족 구름을 적었습니다.35마일 동안 다용도 훈련과 추가 중족 구조를 좋아했지만 팀원들의 다른 핏에는 실제 사이즈가 없어 임의로 채우지 않습니다. RR 내부 최광폭 94.1mm·엄지 71.2mm·높이 24.8mm입니다. 너비 하나로 발등·길이·힐 고정이나 한국 와이드 적합을 보장하지 않습니다. 실제 규격·양말에서 접촉과 전환을 확인하세요. 자체 착화 후기가 아닌 원문 기반 에디터 분석입니다. 정확 SuperComp Rebel은 Rebelv5와 별개입니다. NB Japan의 2026-08-04 발표는 나일론 판, RR은 carbon-infused, DOR은 전장 carbon-fibre로 설명합니다. 나일론이 복합재의 바탕 재료일 가능성도 있어 탄소 포함·미포함을 어느 쪽으로도 확정하지 않습니다. 출처별 설명 상충과 정확 복합재 조성 미확인을 남깁니다.',
  tags: [
    '레이싱',
    '슈퍼 트레이너',
    'Energy Arc',
    'Infinion',
  ],
  specs: {
    weight: 207,
    drop: 8.8,
  },
  biomechanics: {
    stackHeight: {
      heel: 38.3,
      forefoot: 29.5,
    },
    drop: 8.8,

    plateType: '판 소재 출처 상충: NB Japan nylon / RunRepeat carbon-infused / DOR full carbon-fibre',
    midsoleType: 'SuperComp Rebel · Infinion · 지면 쪽 EnergyARC',
  },
  detailedSpecs: {
    weight: '207g (RunRepeat 실험실 검체). 미국 공식 222g(남성 9.5M)·4mm, DOR 소개 218g(남성US9.5)/174g(여성US7)·40/36mm·4mm와 RR207g·38.3/29.5mm·8.8mm를 구분합니다. 같은 검체의 감량·개인 체감 드롭으로 고정하지 않습니다.',
    stackHeight: '38.3/29.5mm (RunRepeat 실험실 검체, 힐/전족부). 출처별 다른 공시는 무게 항목 참조.',
    drop: '8.8mm (RunRepeat 실험실 검체). 미국 공식 222g(남성 9.5M)·4mm, DOR 소개 218g(남성US9.5)/174g(여성US7)·40/36mm·4mm와 RR207g·38.3/29.5mm·8.8mm를 구분합니다. 같은 검체의 감량·개인 체감 드롭으로 고정하지 않습니다.',
    midsole: 'SuperComp Rebel · Infinion · 지면 쪽 EnergyARC. 주폼 31AC, 힐/전족부 SA 168/119·에너지 리턴 72.7/78.4%. 확인한 미국 공식 상품은 Infinion과 propulsion plate를 명시하고, 일본 공식 발표는 나일론 판으로 설명합니다. RR A-TPU와 DOR의 TPEE/EVA 같다는 추측을 합쳐 조성을 확정하지 않습니다. 8월 22일 출시·450km·미확인 매체 9.99점·입문자 금지 보장을 반복하지 않습니다.',
    plate: '정확 SuperComp Rebel은 Rebelv5와 별개입니다. NB Japan의 2026-08-04 발표는 나일론 판, RR은 carbon-infused, DOR은 전장 carbon-fibre로 설명합니다. 나일론이 복합재의 바탕 재료일 가능성도 있어 탄소 포함·미포함을 어느 쪽으로도 확정하지 않습니다. 출처별 설명 상충과 정확 복합재 조성 미확인을 남깁니다.',
    width: 'RR 내부 최광폭 94.1mm·엄지 부위 71.2mm·높이 24.8mm. RR 내부 최광폭 94.1mm·엄지 71.2mm·높이 24.8mm입니다. 너비 하나로 발등·길이·힐 고정이나 한국 와이드 적합을 보장하지 않습니다. 실제 규격·양말에서 접촉과 전환을 확인하세요. 2026-12-27 뉴발란스 공식몰에 남성 2E와 여성 D가 있었습니다.',
    durability: '검증된 공통 수명 km 미확인. 국소 마모·짧은 착화 후기를 주행 수명으로 환산하지 않습니다.',
    price: '2026-11-14 뉴발란스 한국 운영 상품의 SC Rebel V1 남성D·Ivory NBPFGF720W를 읽었습니다. 본문 259,000원과 eg:originalPrice=eg:salePrice=259000이 일치해 이 선택 품번의 정가 참고값 259,000원을 반영했습니다. 상품은 ㈜이랜드월드 뉴발란스 사업부로 표시됩니다. 한국 설명의 Infinion·Energy Arc를 확인했지만 판재·폼의 상세 조성과 독립 화학 분석은 미확인입니다. 다른 색상/폭·성별의 가격과 실제 결제·재고를 보장하지 않습니다.',
  },
  koreanFootFit: { wideOptions: true },
  priceAnalysis: {
    priceTier: 'premium',
    alternatives: [
      'asics-superblast-3',
      'adidas-hyperboost-edge',
      'new-balance-sc-trainer-v3',
    ],
  },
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
  features: [
    'SuperComp Rebel · Infinion · 지면 쪽 EnergyARC',
    '207g · 38.3/29.5mm · 드롭 8.8mm (RunRepeat 실험실 검체)',
    '정확 SuperComp Rebel은 Rebelv5와 별개입니다. NB Japan의 2026-08-04 발표는 나일론 판, RR은 carbon-infused, DOR은 전장 carbon-fibre로 설명합니다. 나일론이 복합재의 바탕 재료일 가능성도 있어 탄소 포함·미포함을 어느 쪽으로도 확정하지 않습니다. 출처별 설명 상충과 정확 복합재 조성 미확인을 남깁니다.',
    'RR 내부 최광폭 94.1mm·엄지 71.2mm·높이 24.8mm입니다. 너비 하나로 발등·길이·힐 고정이나 한국 와이드 적합을 보장하지 않습니다. 실제 규격·양말에서 접촉과 전환을 확인하세요.',
  ],
  reviews: [
    {
      userType: '원문 기반 에디터 분석',
      source: 'editor',
      sourceUrl: 'https://runrepeat.com/new-balance-super-comp-rebel',
      text: '미국 공식 222g(남성 9.5M)·4mm, DOR 소개 218g(남성US9.5)/174g(여성US7)·40/36mm·4mm와 RR207g·38.3/29.5mm·8.8mm를 구분합니다. 같은 검체의 감량·개인 체감 드롭으로 고정하지 않습니다. 확인한 미국 공식 상품은 Infinion과 propulsion plate를 명시하고, 일본 공식 발표는 나일론 판으로 설명합니다. RR A-TPU와 DOR의 TPEE/EVA 같다는 추측을 합쳐 조성을 확정하지 않습니다. 8월 22일 출시·450km·미확인 매체 9.99점·입문자 금지 보장을 반복하지 않습니다.',
    },
    {
      userType: '외부 착화 의견 요약 · Doctors of Running',
      source: 'editor',
      sourceUrl: 'https://www.doctorsofrunning.com/new-balance-supercomp-rebel-review/',
      text: 'DOR Matt(남성US10)는 낮고 테이퍼진 레이스 같은 정사이즈 핏·좋은 거싯 고정, 튀는 힐·어색한 중족 돌출·이른 전족 구름을 적었습니다.35마일 동안 다용도 훈련과 추가 중족 구조를 좋아했지만 팀원들의 다른 핏에는 실제 사이즈가 없어 임의로 채우지 않습니다.',
    },
  ],
  similarShoes: [
    'asics-superblast-3',
    'adidas-hyperboost-edge',
    'new-balance-sc-trainer-v3',
  ],
  relatedPosts: [
    {
      slug: 'new-balance-sc-rebel-vs-asics-superblast-3-super-trainer-2026',
      title: 'SC 레벨 vs 슈퍼블라스트 3 — 지면 쪽 판과 고스택 폼, 실제 고정·전환 비교',
    },
    {
      slug: 'new-balance-sc-rebel-korea-launch-2026',
      title: 'SC 레벨 한국 구매 정보 갱신 — 정가 259,000원·2E 확인, 런허브 체험은 재확인 필요',
    },
    {
      slug: 'new-balance-sc-rebel-preview-2026',
      title: 'SC 레벨 구조 분석 — Rebelv5와 별개, 지면 쪽 판·폼 조성·앞코 확인',
    },
    {
      slug: 'new-balance-running-shoes-lineup-tier-guide-2026',
      title: '뉴발란스 러닝화 라인업 — 860·1080·Rebel·SC의 세대와 폭 비교',
    },
    {
      slug: 'running-shoe-plate-guide-2026',
      title: '러닝화 플레이트 읽는 법 — 판·로드·소재·최신 대회 규정',
    },
  ],
  verification: {
    "checkedAt": "2026-11-14",
    "scope": "한국 상품 조건, 해외 실험실·제조사 공시와 외부 착화 의견의 확인 범위를 구분했습니다. 제품 전체 검증 완료 표지가 아닙니다. 2026-11-14 추가 확인은 정확 한국 선택 품번의 정가·표시 판매가·상품 식별과 원문 접근 깊이에 한정합니다. 최초 출시가·모든 규격·결제 재고나 다른 기술/임상 항목 전체의 재검증을 뜻하지 않습니다.",
    "sources": [
      {"label": "뉴발란스 한국 공식몰 REBEL 검색 · 폭", "url": "https://www.nbkorea.com/product/searchResult.action?schWord=REBEL", "note": "2026-12-27 뉴발란스 공식몰에 남성 2E와 여성 D가 있었습니다."},
      {
        "label": "한국 공식 NBPFGF720W — 2026-11-14 정가·판매가 구분",
        "url": "https://www.nbkorea.com/product/productDetail.action?styleCode=NBPFGF720W",
        "note": "2026-11-14 뉴발란스 한국 운영 상품의 SC Rebel V1 남성D·Ivory NBPFGF720W를 읽었습니다. 본문 259,000원과 eg:originalPrice=eg:salePrice=259000이 일치해 이 선택 품번의 정가 참고값 259,000원을 반영했습니다. 상품은 ㈜이랜드월드 뉴발란스 사업부로 표시됩니다. 한국 설명의 Infinion·Energy Arc를 확인했지만 판재·폼의 상세 조성과 독립 화학 분석은 미확인입니다. 다른 색상/폭·성별의 가격과 실제 결제·재고를 보장하지 않습니다."
      },
      {
        "label": "한국 공식 확인 실패 범위",
        "url": "https://www.nbkorea.com/",
        "note": "이전 확인 범위(정확 상품 추가 확인 전): 403. 가격과 폭은 이후 공식몰에서 확인했습니다."
      },
      {
        "label": "미국 공식 SuperComp Rebel",
        "url": "https://www.newbalance.com/pd/supercomp-rebel/MREBX9S5-2E-115.html",
        "note": "Official read does not specify TPEE/A-TPU or carbon-infused/full carbon-fibre. US membership/add-to-bag text not KR stock. USD price not converted."
      },
      {
        "label": "RunRepeat 동세대 실험실 원문",
        "url": "https://runrepeat.com/new-balance-super-comp-rebel",
        "note": "공시 일반 검체 정책은 남성 US9. 실제 검체 라벨·폭 미확인. 207g·38.3/29.5mm·8.8mm. 확인한 미국 공식 상품은 Infinion과 propulsion plate를 명시하고, 일본 공식 발표는 나일론 판으로 설명합니다. RR A-TPU와 DOR의 TPEE/EVA 같다는 추측을 합쳐 조성을 확정하지 않습니다. 한국 남성D NBPFGF720W의 정가 259,000원은 2026-11-14 추가한 한국 공식 상품 출처에서 별도로 확인했습니다. 이 RunRepeat 원문을 한국 2E의 현재 발매·8월 22일 출시·450km·미확인 매체 9.99점·입문자 금지 보장의 근거로 쓰지 않습니다."
      },
      {
        "label": "Doctors of Running 동세대 원문",
        "url": "https://www.doctorsofrunning.com/new-balance-supercomp-rebel-review/",
        "note": "미국 공식 222g(남성 9.5M)·4mm, DOR 소개 218g(남성US9.5)/174g(여성US7)·40/36mm·4mm와 RR207g·38.3/29.5mm·8.8mm를 구분합니다. 같은 검체의 감량·개인 체감 드롭으로 고정하지 않습니다."
      },
      {
        "label": "RunRepeat 측정법",
        "url": "https://runrepeat.com/testing-methodology",
        "note": "AC·HA·HC, SA·에너지 리턴, BR·구방식 1~5와 내부/외부 폭을 구분합니다. 일반 정책은 개별 라벨 확인과 다릅니다."
      },
      {
        "label": "New Balance Japan SuperComp Rebel 공식 발표 · 2026-08-04",
        "url": "https://store.newbalance.co.jp/press/2026/p-73276",
        "note": "11/12 본문 재확인: SuperComp Rebel MREBX/WREBX에 강도를 높인 나일론 판을 명시. RR carbon-infused·DOR carbon-fibre 설명과 상충. 나일론과 탄소 복합재의 양립 여부·지역별 차이·한국SKU 조성 미확인."
      }
    ],
    "limitations": [
      "모델별 임상 예방·치료 등급, 공통 최적 페이스·주행 수명·km당 비용은 미확인으로 제거했습니다.",
      "에디터 평점·1~10점·발볼 및 계절 분류·구매 링크는 모든 항목을 새로 검증한 수치나 임상 효과가 아닙니다.",
      "판매 조건은 확인한 상품·시점에 한정합니다. 미확인을 미출시·단종·전국 재고 없음으로 해석하지 않습니다."
    ]
  },
    readerGuide: {
      "checkedAt": "2026-12-06",
      "fitFor": [
        {
          "title": "가볍고 민첩한 슈퍼 트레이너",
          "detail": "207g으로 평균(261g)보다 54g 가볍고, RunRepeat는 민첩하고 재미있는 슈퍼 트레이너로 평가했습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "부드럽고 통통 튀는 쿠션",
          "detail": "뒤꿈치 충격 흡수 168 SA, 앞발 에너지 리턴 78.4%로 둘 다 평균(131 SA·61.5%)보다 크게 높습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "데일리부터 템포·레이스까지 한 켤레",
          "detail": "RunRepeat가 꼽은 쓰임입니다.",
          "refs": [
            1
          ]
        }
      ],
      "reconsider": [
        {
          "title": "안정감이 우선이다",
          "detail": "최대 안정성보다 민첩함 쪽이라는 평가입니다. 바닥 폭이 앞발 111.5mm·뒤꿈치 86.7mm로 평균(115.3·91.1mm)보다 좁습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "앞코 여유가 필요하다",
          "detail": "엄지 부위 폭 71.2mm, 앞코 높이 24.8mm로 둘 다 평균보다 좁고 낮습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "레이스 전용 속도를 원한다",
          "detail": "다재다능한 대신 레이스 전용 슈퍼슈즈만큼 빠르지는 않다는 평가입니다.",
          "refs": [
            1
          ]
        }
      ],
      "metrics": [
        {
          "label": "뒤꿈치 충격 흡수",
          "value": 168,
          "unit": " SA",
          "decimals": 0,
          "average": 131,
          "range": [
            100,
            180
          ],
          "note": "평균보다 크게 높음"
        },
        {
          "label": "앞발 에너지 리턴",
          "value": 78.4,
          "unit": "%",
          "decimals": 1,
          "average": 61.5,
          "range": [
            45,
            85
          ],
          "note": "평균보다 크게 높음"
        },
        {
          "label": "무게",
          "value": 207,
          "unit": "g",
          "decimals": 0,
          "average": 261,
          "range": [
            180,
            340
          ],
          "note": "평균보다 54g 가벼움"
        },
        {
          "label": "젖은 노면 접지",
          "value": 0.77,
          "unit": "",
          "decimals": 2,
          "average": 0.54,
          "range": [
            0.3,
            1.0
          ],
          "note": "평균보다 높음"
        }
      ],
      "metricsNote": "RunRepeat가 남성 US9 한 켤레를 잰 값(측정법 2.6)입니다. 평균은 같은 시험을 거친 신발들의 값입니다.",
      "metricsRefs": [
        1
      ],
      "fitChecklist": [
        {
          "title": "발볼 양옆",
          "detail": "94.1mm로 평균(95.2mm)보다 조금 좁습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "엄지발가락 옆",
          "detail": "71.2mm로 평균(73.2mm)보다 2.0mm 좁습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "발톱 윗면",
          "detail": "앞코 높이 24.8mm로 평균(27.0mm)보다 2.2mm 낮습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "길이",
          "detail": "RunRepeat 독자 투표 135건은 「약간 작다」입니다. 반 치수 큰 사이즈도 함께 신어 보세요.",
          "refs": [
            1
          ]
        }
      ],
      "sources": [
        {
          "label": "RunRepeat SuperComp Rebel (측정법 2.6)",
          "url": "https://runrepeat.com/new-balance-super-comp-rebel",
          "note": "소매 제휴 수익 공개"
        },
        {
          "label": "RunRepeat 측정법",
          "url": "https://runrepeat.com/testing-methodology"
        }
      ],
      "limitations": [
        "실측은 시험한 한 켤레의 값이라 다른 사이즈·성별·폭에 그대로 적용되지 않습니다.",
        "RunRepeat·DOR의 평가 문장은 해외 리뷰어의 판단이며, 수명 km와 부상 예방 효과는 확인된 자료가 없어 적지 않았습니다.",
        "한국 가격·구매처는 상단 가격 표기와 아래 구매처 기준이며 확인일이 다를 수 있습니다."
      ]
    },
};
