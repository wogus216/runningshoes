import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-09. 확인 범위와 한계는 verification 참조.
export const shoe: Shoe = {
  id: 'mizuno-hyperwarp-elite',
  slug: 'mizuno-hyperwarp-elite',
  brand: 'Mizuno',
  name: '하이퍼워프 엘리트',
  imageCaption: "하이퍼워프 엘리트 사진(J1GC267101 · White/Lightning Yellow/Hyper Blue)입니다. 공식 상품 사진과 대조했으며 구매할 성별·폭·색상 옵션과 구분하세요.",
  imageSource: {"title":"Mizuno 공식 상품 갤러리","url":"https://emea.mizuno.com/eu/en/hyperwarp-elite/J1GC267101.html"},
  image: "/images/shoes/mizuno/hyperwarpelit/side.webp",
  images: [
    "/images/shoes/mizuno/hyperwarpelit/side.webp",
    "/images/shoes/mizuno/hyperwarpelit/top.webp",
    "/images/shoes/mizuno/hyperwarpelit/outsole.webp",
    "/images/shoes/mizuno/hyperwarpelit/front.webp",
    "/images/shoes/mizuno/hyperwarpelit/back.webp",
  ],
  category: '레이싱',
  price: 279000,
  description: 'ENERZY XP 이중층 · 전장 카본 구조의 하이퍼워프 엘리트. 한국 제조사 공시·270mm 한쪽 (독립 실측 아님) 170g·38/34.5mm. 한국 확인 가격 279,000원.',
  oneliner: 'ENERZY XP 이중층 · 전장 카본 · 170g (한국 제조사 공시·270mm 한쪽 (독립 실측 아님))',
  editorComment: '2026-11-09 원문 재확인. 한국 확인 두 상품은 보통(2E), 정가 279,000원·확인시 판매 223,200원입니다. J1GC268899: 240/250/255/260/265/270/275/280/285mm 선택 가능; J1GC267181: 240/245/250/255/260/265/270/275/280/285/295mm 선택 가능. 같은 SKU가 MEN/WOMEN 목록에 함께 보이나 상품 자체 성별 명시는 미확인이라 남녀 전용·공용을 확정하지 않습니다. 다른 한국 4E 상품도 미확인입니다. 한국 공시는 270mm 한쪽 약 170g·38/34.5mm·3.5mm입니다. 독립 랩 실측이 아니며 상세 이미지의 제조년월은 출시일이 아닙니다. DOR 소개는 남성 US9 164g·38/34.5mm·3.5mm입니다. DOR는 ENERZY XP를 PEBA·supercritical TPE/TPEE 이중경도로 설명해 일반 TPE와 상세 TPEE 표기를 보존합니다. 다른 폼의 640km 시험을 이 모델의 수명이나 개인의 무릎 보호로 전용하지 않습니다. 기존 300km·km당 비용과 Sub3~3:30 공통 추천을 철회했습니다. DOR David(남성 US9.5)는 정사이즈, 밀착되는 뒤쪽과 넓지만 빠르게 테이퍼되는 앞쪽을 느꼈습니다. 피로할 때 뒤꿈치 쪽으로 착지하며 더 이른 로커를 원했습니다. Andrea는 평소 여성 US9.5에서 US10으로 올린 뒤 편안한 길이·폭·고정을 느꼈고 피로한 날도 긍정적으로 평가했습니다. 두 경험을 풀코스 후반 보호나 공통 반업 처방으로 합치지 않습니다. 정확한 동세대 RR의 내부 최광폭·엄지 너비·높이는 미확인입니다. 한국 기본 2E를 독립 검체 치수나 모든 넓은 발의 적합성으로 바꾸지 않습니다. 자체 착화 후기가 아닌 원문 기반 에디터 분석입니다.',
  tags: [
    "레이싱",
    "카본",
    "PEBA·TPE/TPEE(DOR)",
    "마라톤",
    "엘리트"
  ],
  specs: {
    weight: 170,
    drop: 3.5,
  },
  biomechanics: {
    stackHeight: {
      heel: 38,
      forefoot: 34.5,
    },
    drop: 3.5,
    carbonPlate: true,
    plateType: 'full-length carbon (official/DOR)',
    midsoleType: 'ENERZY XP 이중층 · 전장 카본',
  },
  koreanFootFit: {
  },
  targetUsers: {
    recommended: [
      '실제 2E 상품의 앞코·발등·힐 고정을 시착 비교하려는 러너',
      '낮은 로커·판재 전환이 자신의 주행에 맞는지 확인하려는 러너',
    ],
    notRecommended: [
      '직접 착화에서 앞코 압박·전환 불편이 생기는 경우',
      '다른 세대·다른 모델 실측이 혼용된 매물',
    ],
  },
  features: [
    'ENERZY XP 이중층 · 전장 카본',
    '170g · 38/34.5mm · 드롭 3.5mm (한국 제조사 공시·270mm 한쪽 (독립 실측 아님))',
    '공식 Smooth Speed Plate/3D carbon plate, DOR 전장 카본 설명. 정확한 카본 함량과 폼의 화학 분석은 미확인입니다.',
    '정확한 동세대 RR의 내부 최광폭·엄지 너비·높이는 미확인입니다. 한국 기본 2E를 독립 검체 치수나 모든 넓은 발의 적합성으로 바꾸지 않습니다.',
  ],
  priceAnalysis: {
    msrp: 279000,
    priceTier: 'super-premium',
    alternatives: [
      'nike-vaporfly-4',
      'asics-metaspeed-sky-plus',
      'saucony-endorphin-pro-5',
    ],
  },
  detailedSpecs: {
    weight: '170g (한국 제조사 공시·270mm 한쪽 (독립 실측 아님)). 한국 공시는 270mm 한쪽 약 170g·38/34.5mm·3.5mm입니다. 독립 랩 실측이 아니며 상세 이미지의 제조년월은 출시일이 아닙니다. DOR 소개는 남성 US9 164g·38/34.5mm·3.5mm입니다.',
    stackHeight: '38/34.5mm (한국 제조사 공시·270mm 한쪽 (독립 실측 아님), 힐/전족부). 출처별 다른 공시는 무게 항목 참조.',
    drop: '3.5mm (한국 제조사 공시·270mm 한쪽 (독립 실측 아님)). 한국 공시는 270mm 한쪽 약 170g·38/34.5mm·3.5mm입니다. 독립 랩 실측이 아니며 상세 이미지의 제조년월은 출시일이 아닙니다. DOR 소개는 남성 US9 164g·38/34.5mm·3.5mm입니다.',
    midsole: 'ENERZY XP 이중층 · 전장 카본. RunRepeat 방식의 SA·AC/HA 실측은 없습니다. RTINGS 실측(에너지 리턴·충격 흡수량)은 위 「실험실 수치」에 따로 적었습니다. DOR는 ENERZY XP를 PEBA·supercritical TPE/TPEE 이중경도로 설명해 일반 TPE와 상세 TPEE 표기를 보존합니다. 다른 폼의 640km 시험을 이 모델의 수명이나 개인의 무릎 보호로 전용하지 않습니다. 기존 300km·km당 비용과 Sub3~3:30 공통 추천을 철회했습니다.',
    plate: '공식 Smooth Speed Plate/3D carbon plate, DOR 전장 카본 설명. 정확한 카본 함량과 폼의 화학 분석은 미확인입니다.',
    width: 'RunRepeat 내부 치수는 없습니다. RTINGS 내부 형상 측정은 위 「매장에서 확인할 곳」에 적었습니다. 정확한 동세대 RR의 내부 최광폭·엄지 너비·높이는 미확인입니다. 한국 기본 2E를 독립 검체 치수나 모든 넓은 발의 적합성으로 바꾸지 않습니다.',
    durability: '검증된 공통 수명 km 미확인. 국소 마모·짧은 착화 후기를 주행 수명으로 환산하지 않습니다.',
    price: '한국 확인 두 상품은 보통(2E), 정가 279,000원·확인시 판매 223,200원입니다. J1GC268899: 240/250/255/260/265/270/275/280/285mm 선택 가능; J1GC267181: 240/245/250/255/260/265/270/275/280/285/295mm 선택 가능. 같은 SKU가 MEN/WOMEN 목록에 함께 보이나 상품 자체 성별 명시는 미확인이라 남녀 전용·공용을 확정하지 않습니다. 다른 한국 4E 상품도 미확인입니다.',
  },
  reviews: [
    {
      userType: '원문 기반 에디터 분석',
      source: 'editor',
      sourceUrl: 'https://www.doctorsofrunning.com/mizuno-hyperwarp-elite-review-2026/',
      text: '한국 공시는 270mm 한쪽 약 170g·38/34.5mm·3.5mm입니다. 독립 랩 실측이 아니며 상세 이미지의 제조년월은 출시일이 아닙니다. DOR 소개는 남성 US9 164g·38/34.5mm·3.5mm입니다. DOR는 ENERZY XP를 PEBA·supercritical TPE/TPEE 이중경도로 설명해 일반 TPE와 상세 TPEE 표기를 보존합니다. 다른 폼의 640km 시험을 이 모델의 수명이나 개인의 무릎 보호로 전용하지 않습니다. 기존 300km·km당 비용과 Sub3~3:30 공통 추천을 철회했습니다.',
    },
    {
      userType: '외부 착화 의견 요약 · Doctors of Running',
      source: 'editor',
      sourceUrl: 'https://www.doctorsofrunning.com/mizuno-hyperwarp-elite-review-2026/',
      text: 'DOR David(남성 US9.5)는 정사이즈, 밀착되는 뒤쪽과 넓지만 빠르게 테이퍼되는 앞쪽을 느꼈습니다. 피로할 때 뒤꿈치 쪽으로 착지하며 더 이른 로커를 원했습니다. Andrea는 평소 여성 US9.5에서 US10으로 올린 뒤 편안한 길이·폭·고정을 느꼈고 피로한 날도 긍정적으로 평가했습니다. 두 경험을 풀코스 후반 보호나 공통 반업 처방으로 합치지 않습니다.',
    },
  ],
  similarShoes: [
    'nike-vaporfly-4',
    'asics-metaspeed-sky-plus',
    'mizuno-hyperwarp-pure',
    'mizuno-hyperwarp-pro',
  ],
  relatedPosts: [
    {
      slug: 'running-shoe-plate-guide-2026',
      title: '러닝화 플레이트 읽는 법 — 판·로드·소재·최신 대회 규정',
    },
  ],
  purchaseLinks: [
  ],
  verification: {
    checkedAt: '2026-11-09',
    scope: '한국 상품 조건, 해외 실험실·제조사 공시와 외부 착화 의견의 확인 범위를 구분했습니다. 제품 전체 검증 완료 표지가 아닙니다.',
    sources: [
      {
        label: '한국 J1GC268899 · 보통 2E',
        url: 'https://kor.mizuno.com/product/detail.html?product_no=12336&cate_no=803&display_group=1&mall=sports',
        note: '정가·표시 할인은 확인 상품 범위. 실제 재고는 변동 가능.',
      },
      {
        label: 'J1GC268899 공식 상세 이미지',
        url: 'https://kor.mizuno.com/web/product/26aw_detail_page/J1GC268899-D.jpg',
        note: '270mm 한쪽 무게·굽높이·offset·2E 확인. 제조년월은 출시일 아님.',
      },
      {
        label: '한국 J1GC267181 · 보통 2E',
        url: 'https://kor.mizuno.com/product/detail.html?product_no=12098&cate_no=803&display_group=1&mall=sports',
        note: '정가·표시 할인은 확인 상품 범위. 실제 재고는 변동 가능.',
      },
      {
        label: 'J1GC267181 공식 상세 이미지',
        url: 'https://cafe24img.poxo.com/mizunokorea/web/product/26aw_detail_page/J1GC267181-D.jpg',
        note: '270mm 한쪽 무게·굽높이·offset·2E 확인. 제조년월은 출시일 아님.',
      },
      {
        label: 'RunRepeat 자체 검색 확인 범위',
        url: 'https://runrepeat.com/search?q=Hyperwarp',
        note: '동세대 정확모델 랩 미확보. 후속 Elite2/Pure2를 전용하지 않음.',
      },
      {
        label: 'RunRepeat 정확 모델 테스트 계획 확인 범위',
        url: 'https://runrepeat.com/shoe-pipeline',
        note: 'Pro=Will be tested. Elite2/Pure2는 초대와 별개 모델.',
      },
      {
        label: 'Doctors of Running 동세대 원문',
        url: 'https://www.doctorsofrunning.com/mizuno-hyperwarp-elite-review-2026/',
        note: '한국 공시는 270mm 한쪽 약 170g·38/34.5mm·3.5mm입니다. 독립 랩 실측이 아니며 상세 이미지의 제조년월은 출시일이 아닙니다. DOR 소개는 남성 US9 164g·38/34.5mm·3.5mm입니다.',
      },
      {
        label: 'RunRepeat 측정법',
        url: 'https://runrepeat.com/testing-methodology',
        note: 'AC·HA·HC, SA·에너지 리턴, BR·구방식 1~5와 내부/외부 폭을 구분합니다. 일반 정책은 개별 라벨 확인과 다릅니다.',
      },
    ],
    limitations: [
      '모델별 임상 예방·치료 등급, 공통 최적 페이스·주행 수명·km당 비용은 미확인으로 제거했습니다.',
      '에디터 평점·1~10점·발볼 및 계절 분류·구매 링크는 모든 항목을 새로 검증한 수치나 임상 효과가 아닙니다.',
      '판매 조건은 확인한 상품·시점에 한정합니다. 미확인을 미출시·단종·전국 재고 없음으로 해석하지 않습니다.',
      '동세대 독립 실험실 자료 미확인. 제조사 공시와 DOR 소개를 독립 실측으로 표시하지 않음.',
    ],
  },
    readerGuide: {
      "checkedAt": "2026-12-07",
      "fitFor": [
        {
          "title": "하프·풀코스 대회용 가벼운 카본화",
          "detail": "RTINGS 용도별 점수 중 하프·풀코스 레이스가 8.5점(10점 만점)으로 가장 높습니다. 실측 167.0g으로, 판을 넣은 레이서치고 매우 가볍다는 평가입니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "미드풋·앞꿈치로 착지한다",
          "detail": "낮은 드롭(실측 4.7mm)과 슈퍼슈즈치고 중간 정도인 뒤꿈치 높이 때문에 미드풋~앞꿈치 착지 러너에게 맞춰진 느낌이라는 평가입니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "단단하고 튀는 반발을 원한다",
          "detail": "PEBA 계열 윗층과 TPEE 계열 아래층 사이에 전장 카본 판을 넣은 구조로, 힘 있고 일정한 반발을 준다는 평가입니다. Runner's World는 이 판이 요즘 레이서 가운데 가장 단단한 축이라고 했습니다.",
          "refs": [
            1,
            7
          ]
        }
      ],
      "reconsider": [
        {
          "title": "뒤꿈치로 착지한다",
          "detail": "RTINGS는 전체 형태가 뒤꿈치 착지 러너에게 잘 맞지 않는다고 했고, Road Trail Run 리뷰어도 뒤꿈치 착지 러너에게는 좋은 조합이 아니라고 했습니다.",
          "refs": [
            1,
            8
          ]
        },
        {
          "title": "레이스 후반에 굴러가는 도움이 필요하다",
          "detail": "DOR은 앞쪽 로커가 완만해 많이 지쳤을 때 구르는 데 덜 도움이 될 수 있다고 했고, 리뷰어 한 명은 로커가 조금 더 일찍 시작되길 바랐습니다.",
          "refs": [
            6
          ]
        },
        {
          "title": "매일 신는 훈련화를 찾는다",
          "detail": "RTINGS 용도별 점수에서 데일리 훈련은 6.2점으로, 레이스 용도(8.4~8.5점)보다 낮습니다.",
          "refs": [
            1
          ]
        }
      ],
      "metrics": [
        {
          "label": "무게",
          "value": 167.0,
          "unit": "g",
          "decimals": 1,
          "range": [
            120,
            260
          ],
          "note": "같은 시험에서 퓨어 139.1g · 프로 198.7g"
        },
        {
          "label": "뒤꿈치 높이",
          "value": 37.8,
          "unit": "mm",
          "decimals": 1,
          "range": [
            25,
            45
          ],
          "note": "앞발 33.1mm · 드롭 4.7mm"
        },
        {
          "label": "앞발 에너지 리턴",
          "value": 82.0,
          "unit": "%",
          "decimals": 1,
          "range": [
            60,
            90
          ],
          "note": "같은 시험에서 퓨어 84.3% · 프로 80.9%"
        },
        {
          "label": "뒤꿈치 충격 흡수량 (1100N)",
          "value": 9.13,
          "unit": " J",
          "decimals": 2,
          "range": [
            5,
            15
          ],
          "note": "같은 시험에서 프로 10.31J · 퓨어 8.76J (클수록 많이 흡수)"
        }
      ],
      "metricsNote": "RTINGS가 직접 구입한 남성 US 9(라벨 기준) 한 켤레를 잰 값입니다(시험법 v0.12). RTINGS는 비교 집단 평균을 공개하지 않아 평균 점은 비웠고, 각 칸 아래 비교값은 같은 시험을 거친 하이퍼워프 형제 모델입니다. 에너지 리턴·충격 흡수는 RTINGS 고유 시험이라 다른 신발 페이지의 RunRepeat 값과 직접 비교할 수 없습니다.",
      "metricsRefs": [
        1,
        2
      ],
      "specVsLab": {
        "listedLabel": "미즈노 공시",
        "measuredLabel": "RTINGS 실측",
        "listedRef": 3,
        "measuredRef": 1,
        "rows": [
          {
            "label": "무게",
            "listed": "약 170g",
            "measured": "167.0g"
          },
          {
            "label": "뒤꿈치 높이",
            "listed": "38.0mm",
            "measured": "37.8mm"
          },
          {
            "label": "앞발 높이",
            "listed": "34.5mm",
            "measured": "33.1mm"
          },
          {
            "label": "드롭",
            "listed": "3.5mm",
            "measured": "4.7mm"
          }
        ],
        "note": "공시는 한국·일본 공식의 270mm 한쪽 기준, 실측은 RTINGS가 잰 남성 US 9 한 켤레입니다. 미국 공식도 Size 9 기준 5.99oz(약 170g)·같은 높이로 적었습니다. 앞발이 공시보다 1.4mm 낮게 재여 드롭이 1.2mm 큽니다. Running Warehouse는 인솔 위까지 재서 뒤꿈치 39mm로 발표해 재는 지점과 방법이 다릅니다. 공시와 실측을 평균내지 않습니다."
      },
      "fitChecklist": [
        {
          "title": "길이",
          "detail": "DOR은 많은 러너가 반 치수 크게 신어야 할 것이라고 했고(리뷰어 한 명은 여성 US 9.5에서 10으로 올림), Runner's World도 반 치수 짧게 나온다고 했습니다. 평소 사이즈와 5mm 큰 사이즈를 함께 신어 보세요.",
          "refs": [
            6,
            7
          ]
        },
        {
          "title": "발 중간(아치)",
          "detail": "RTINGS 내부 형상 측정에서 아치 폭이 정사이즈 기준보다 9.3mm 좁았습니다. Running Warehouse(Heeluxe SmartLast 측정)도 중족부를 「좁음」으로 분류했습니다.",
          "refs": [
            1,
            9
          ]
        },
        {
          "title": "앞볼·발가락 옆",
          "detail": "RTINGS 측정에서 앞볼 폭은 기준보다 1.1mm, 발가락 쪽은 0.6mm 좁아 기준과 비슷합니다. DOR 리뷰어 한 명은 앞쪽 폭은 괜찮지만 빨리 좁아져 발가락이 스칠 수 있다고 했습니다.",
          "refs": [
            1,
            6
          ]
        },
        {
          "title": "발톱 윗면",
          "detail": "RTINGS 측정에서 앞코 높이는 기준보다 1.0mm 낮아 기준과 비슷합니다.",
          "refs": [
            1
          ]
        }
      ],
      "fitNote": {
        "text": "미즈노 일본 공식 표기상 인솔은 떼어낼 수 없고, 폭은 2E 상당(보통)입니다. 맞춤 인솔을 넣어 신는 러너는 시착 때 확인하세요.",
        "refs": [
          4
        ]
      },
      "sources": [
        {
          "label": "RTINGS 하이퍼워프 엘리트 (시험법 v0.12)",
          "url": "https://www.rtings.com/running-shoes/reviews/mizuno/hyperwarp-elite-carbon-fiber",
          "note": "자비 구입 · 제휴 수익 고지"
        },
        {
          "label": "RTINGS 러닝화 시험 방법",
          "url": "https://www.rtings.com/running-shoes/learn/how-we-test"
        },
        {
          "label": "미즈노 한국 공식 상세 이미지 (J1GC2688)",
          "url": "https://kor.mizuno.com/web/product/26aw_detail_page/J1GC268899-D.jpg",
          "note": "270mm 한쪽 무게·굽높이·OFFSET"
        },
        {
          "label": "미즈노 일본 공식 (J1GC2671)",
          "url": "https://jpn.mizuno.com/ec/g/gJ1GC267181230/"
        },
        {
          "label": "미즈노 미국 공식",
          "url": "https://usa.mizuno.com/running-hyperwarp-elite-unisex"
        },
        {
          "label": "DOR 하이퍼워프 엘리트 리뷰",
          "url": "https://www.doctorsofrunning.com/mizuno-hyperwarp-elite-review-2026/",
          "note": "리뷰용 무상 제공"
        },
        {
          "label": "Runner's World 하이퍼워프 엘리트 리뷰",
          "url": "https://www.runnersworld.com/gear/a71460438/mizuno-hyperwarp-elite-review/"
        },
        {
          "label": "Road Trail Run 하이퍼워프 엘리트 리뷰",
          "url": "https://www.roadtrailrun.com/2025/12/mizuno-hyperwarp-elite-review-5.html",
          "note": "리뷰용 무상 제공"
        },
        {
          "label": "Running Warehouse 하이퍼워프 엘리트",
          "url": "https://www.runningwarehouse.com/Mizuno_Hyperwarp_Elite/descpage-MHWE0.html",
          "note": "판매처 자체 측정 · Heeluxe 맞음새"
        }
      ],
      "limitations": [
        "실측은 RTINGS가 시험한 한 켤레(남성 US 9)의 값이라 다른 사이즈·성별에 그대로 적용되지 않습니다. RunRepeat에는 이 모델의 랩 페이지가 없습니다(12월 7일 확인).",
        "RTINGS는 비교 집단 평균을 공개하지 않아 수치를 평균과 비교하지 못했습니다. 미즈노 공시값은 제조사 표기이며 독립 실측이 아닙니다.",
        "RTINGS·DOR·Runner's World·Road Trail Run의 평가 문장은 해외 리뷰어의 판단이며, 수명 km와 부상 예방 효과는 확인된 자료가 없어 적지 않았습니다.",
        "한국 가격·구매처는 상단 가격 표기와 아래 구매처 기준이며 확인일이 다를 수 있습니다."
      ]
    },
};
