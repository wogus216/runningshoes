import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-09. 확인 범위와 한계는 verification 참조.
export const shoe: Shoe = {
  id: 'mizuno-hyperwarp-pure',
  slug: 'mizuno-hyperwarp-pure',
  brand: 'Mizuno',
  name: '하이퍼워프 퓨어',
  imageCaption: "하이퍼워프 퓨어 사진(J1GC267001 · White/Lightning Yellow/Hyper Blue)입니다. 공식 상품 사진과 대조했으며 구매할 성별·폭·색상 옵션과 구분하세요.",
  imageSource: {"title":"Mizuno 공식 상품 갤러리","url":"https://emea.mizuno.com/eu/en/hyperwarp-pure/J1GC267001.html"},
  image: "/images/shoes/mizuno/hyperwarppure/side.webp",
  images: [
    "/images/shoes/mizuno/hyperwarppure/side.webp",
    "/images/shoes/mizuno/hyperwarppure/top.webp",
    "/images/shoes/mizuno/hyperwarppure/outsole.webp",
    "/images/shoes/mizuno/hyperwarppure/front.webp",
    "/images/shoes/mizuno/hyperwarppure/back.webp",
  ],
  category: '레이싱',
  price: 309000,
  description: 'ENERZY XP · 전장 카본 · 낮고 완만한 로커 구조의 하이퍼워프 퓨어. 한국 제조사 공시·270mm 한쪽 (독립 실측 아님) 137g·34.5/31.5mm. 한국 확인 가격 309,000원.',
  oneliner: 'ENERZY XP · 전장 카본 · 낮고 완만한 로커 · 137g (한국 제조사 공시·270mm 한쪽 (독립 실측 아님))',
  editorComment: '2026-11-09 원문 재확인. 한국 확인 두 상품은 보통(2E), 정가 309,000원·확인시 판매 247,200원입니다. J1GC268799: 250/255/260/265/270/275/280/285/290mm 선택 가능; J1GC267081: 245/250/260/270/275/280/285/290mm 선택 가능. 같은 SKU가 MEN/WOMEN 목록에 함께 보이나 상품 자체 성별 명시는 미확인이라 남녀 전용·공용을 확정하지 않습니다. 다른 한국 4E 상품도 미확인입니다. 한국 공시는 270mm 한쪽 약 137g·34.5/31.5mm·3mm입니다. 독립 랩 실측이 아니며 상세 이미지의 제조년월은 출시일이 아닙니다. DOR 소개는 남성 US9 139g·34/30.5mm·3.5mm입니다. 한국 공시 34.5/31.5mm·3mm·270mm 한쪽 약 137g과 DOR 34/30.5mm·3.5mm·남성 US9 139g은 다릅니다. RR 독립 실측을 확보하지 못해 어느 공시도 실측으로 승격하지 않습니다. 다른 PEBA의 450km 연구를 이 모델 200km 수명이나 풀코스 30km 후 쿠션 소진 증거로 쓰지 않습니다. DOR David(남성 US9.5)는 정사이즈, 넓은 중족골 부위와 빠른 발가락 테이퍼·좋은 고정을 느꼈으며 본인의 종아리 부담을 더 느꼈다고 적었습니다. Andrea는 평소 여성 US9.5에서 US10으로 올렸어도 앞길이 여유가 크지 않았지만 높이·앞볼·고정은 편했다고 적었습니다. 개인의 착지·사이징 경험으로 모든 러너의 10km 상한이나 반업 필수를 정하지 않습니다. 정확한 동세대 RR의 내부 최광폭·엄지 너비·높이는 미확인입니다. 한국 기본 2E를 독립 검체 치수나 모든 넓은 발의 적합성으로 바꾸지 않습니다. 자체 착화 후기가 아닌 원문 기반 에디터 분석입니다.',
  tags: [
    '레이싱',
    '카본',
    '초경량',
    '단거리',
    'PEBA',
  ],
  specs: {
    weight: 137,
    drop: 3,
  },
  biomechanics: {
    stackHeight: {
      heel: 34.5,
      forefoot: 31.5,
    },
    drop: 3,
    carbonPlate: true,
    plateType: 'full-length carbon (official/DOR)',
    midsoleType: 'ENERZY XP · 전장 카본 · 낮고 완만한 로커',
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
    'ENERZY XP · 전장 카본 · 낮고 완만한 로커',
    '137g · 34.5/31.5mm · 드롭 3mm (한국 제조사 공시·270mm 한쪽 (독립 실측 아님))',
    '공식 Smooth Speed Plate/3D carbon plate, DOR 전장 카본. 판재와 폼 명칭만으로 전족 착지를 강제로 유도한다고 단정하지 않습니다.',
    '정확한 동세대 RR의 내부 최광폭·엄지 너비·높이는 미확인입니다. 한국 기본 2E를 독립 검체 치수나 모든 넓은 발의 적합성으로 바꾸지 않습니다.',
  ],
  priceAnalysis: {
    msrp: 309000,
    priceTier: 'super-premium',
    alternatives: [
      'nike-vaporfly-4',
      'adidas-adios-pro-4',
      'saucony-endorphin-elite-2',
    ],
  },
  detailedSpecs: {
    weight: '137g (한국 제조사 공시·270mm 한쪽 (독립 실측 아님)). 한국 공시는 270mm 한쪽 약 137g·34.5/31.5mm·3mm입니다. 독립 랩 실측이 아니며 상세 이미지의 제조년월은 출시일이 아닙니다. DOR 소개는 남성 US9 139g·34/30.5mm·3.5mm입니다.',
    stackHeight: '34.5/31.5mm (한국 제조사 공시·270mm 한쪽 (독립 실측 아님), 힐/전족부). 출처별 다른 공시는 무게 항목 참조.',
    drop: '3mm (한국 제조사 공시·270mm 한쪽 (독립 실측 아님)). 한국 공시는 270mm 한쪽 약 137g·34.5/31.5mm·3mm입니다. 독립 랩 실측이 아니며 상세 이미지의 제조년월은 출시일이 아닙니다. DOR 소개는 남성 US9 139g·34/30.5mm·3.5mm입니다.',
    midsole: 'ENERZY XP · 전장 카본 · 낮고 완만한 로커. RunRepeat 방식의 SA·AC/HA 실측은 없습니다. RTINGS 실측(에너지 리턴·충격 흡수량)은 위 「실험실 수치」에 따로 적었습니다. 한국 공시 34.5/31.5mm·3mm·270mm 한쪽 약 137g과 DOR 34/30.5mm·3.5mm·남성 US9 139g은 다릅니다. RR 독립 실측을 확보하지 못해 어느 공시도 실측으로 승격하지 않습니다. 다른 PEBA의 450km 연구를 이 모델 200km 수명이나 풀코스 30km 후 쿠션 소진 증거로 쓰지 않습니다.',
    plate: '공식 Smooth Speed Plate/3D carbon plate, DOR 전장 카본. 판재와 폼 명칭만으로 전족 착지를 강제로 유도한다고 단정하지 않습니다.',
    width: 'RunRepeat 내부 치수는 없습니다. RTINGS 내부 형상 측정은 위 「매장에서 확인할 곳」에 적었습니다. 정확한 동세대 RR의 내부 최광폭·엄지 너비·높이는 미확인입니다. 한국 기본 2E를 독립 검체 치수나 모든 넓은 발의 적합성으로 바꾸지 않습니다.',
    durability: '검증된 공통 수명 km 미확인. 국소 마모·짧은 착화 후기를 주행 수명으로 환산하지 않습니다.',
    price: '한국 확인 두 상품은 보통(2E), 정가 309,000원·확인시 판매 247,200원입니다. J1GC268799: 250/255/260/265/270/275/280/285/290mm 선택 가능; J1GC267081: 245/250/260/270/275/280/285/290mm 선택 가능. 같은 SKU가 MEN/WOMEN 목록에 함께 보이나 상품 자체 성별 명시는 미확인이라 남녀 전용·공용을 확정하지 않습니다. 다른 한국 4E 상품도 미확인입니다.',
  },
  reviews: [
    {
      userType: '원문 기반 에디터 분석',
      source: 'editor',
      sourceUrl: 'https://www.doctorsofrunning.com/mizuno-hyperwarp-pure-review-2026/',
      text: '한국 공시는 270mm 한쪽 약 137g·34.5/31.5mm·3mm입니다. 독립 랩 실측이 아니며 상세 이미지의 제조년월은 출시일이 아닙니다. DOR 소개는 남성 US9 139g·34/30.5mm·3.5mm입니다. 한국 공시 34.5/31.5mm·3mm·270mm 한쪽 약 137g과 DOR 34/30.5mm·3.5mm·남성 US9 139g은 다릅니다. RR 독립 실측을 확보하지 못해 어느 공시도 실측으로 승격하지 않습니다. 다른 PEBA의 450km 연구를 이 모델 200km 수명이나 풀코스 30km 후 쿠션 소진 증거로 쓰지 않습니다.',
    },
    {
      userType: '외부 착화 의견 요약 · Doctors of Running',
      source: 'editor',
      sourceUrl: 'https://www.doctorsofrunning.com/mizuno-hyperwarp-pure-review-2026/',
      text: 'DOR David(남성 US9.5)는 정사이즈, 넓은 중족골 부위와 빠른 발가락 테이퍼·좋은 고정을 느꼈으며 본인의 종아리 부담을 더 느꼈다고 적었습니다. Andrea는 평소 여성 US9.5에서 US10으로 올렸어도 앞길이 여유가 크지 않았지만 높이·앞볼·고정은 편했다고 적었습니다. 개인의 착지·사이징 경험으로 모든 러너의 10km 상한이나 반업 필수를 정하지 않습니다.',
    },
  ],
  similarShoes: [
    'asics-metaspeed-ray',
    'nike-streakfly-2',
    'mizuno-hyperwarp-elite',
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
        label: '한국 J1GC268799 · 보통 2E',
        url: 'https://kor.mizuno.com/product/detail.html?product_no=12335&cate_no=803&display_group=1&mall=sports',
        note: '정가·표시 할인은 확인 상품 범위. 실제 재고는 변동 가능.',
      },
      {
        label: 'J1GC268799 공식 상세 이미지',
        url: 'https://kor.mizuno.com/web/product/26aw_detail_page/J1GC268799-D.jpg',
        note: '270mm 한쪽 무게·굽높이·offset·2E 확인. 제조년월은 출시일 아님.',
      },
      {
        label: '한국 J1GC267081 · 보통 2E',
        url: 'https://kor.mizuno.com/product/detail.html?product_no=12097&cate_no=803&display_group=1&mall=sports',
        note: '정가·표시 할인은 확인 상품 범위. 실제 재고는 변동 가능.',
      },
      {
        label: 'J1GC267081 공식 상세 이미지',
        url: 'https://cafe24img.poxo.com/mizunokorea/web/product/26aw_detail_page/J1GC267081-D.jpg',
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
        url: 'https://www.doctorsofrunning.com/mizuno-hyperwarp-pure-review-2026/',
        note: '한국 공시는 270mm 한쪽 약 137g·34.5/31.5mm·3mm입니다. 독립 랩 실측이 아니며 상세 이미지의 제조년월은 출시일이 아닙니다. DOR 소개는 남성 US9 139g·34/30.5mm·3.5mm입니다.',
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
          "title": "5K·10K 같은 짧은 레이스",
          "detail": "RTINGS 용도별 점수 중 5K·10K 레이스가 8.7점(10점 만점)으로 가장 높습니다. DOR 리뷰어 두 명도 10km 이하에서 가장 좋았다고 했습니다.",
          "refs": [
            1,
            6
          ]
        },
        {
          "title": "최대한 가벼운 레이서를 원한다",
          "detail": "실측 139.1g으로 하이퍼워프 세 모델 중 가장 가볍고, RTINGS는 도로용 러닝화 전체로도 가장 가벼운 축이라고 했습니다. 앞발 에너지 리턴 84.3%도 세 모델 중 가장 높습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "체중이 가볍거나 케이던스가 높다",
          "detail": "RTINGS는 쿠션이 짧은 레이스나 착지 힘이 크지 않은 러너(가벼운 러너·높은 케이던스)에게 충분하다고 했습니다. 높이가 낮아 레이서치고 안정적이라는 평가도 함께 했습니다.",
          "refs": [
            1
          ]
        }
      ],
      "reconsider": [
        {
          "title": "체중이 많이 나가거나 긴 거리를 뛴다",
          "detail": "RTINGS는 상대적으로 얇은 미드솔이 무거운 러너나 긴 거리에서 가장 큰 약점이라고 했습니다. 높은 스택의 슈퍼슈즈보다 딱딱하게 느껴질 수 있다는 평가입니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "뒤꿈치로 착지한다",
          "detail": "실측 뒤꿈치 높이 33.9mm·드롭 4.2mm로, RTINGS는 뒤꿈치 착지 러너가 부족한 뒤꿈치 쿠션과 낮은 드롭을 불편하게 느낄 가능성이 높다고 했습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "발볼이 넓거나 발이 긴 편이다",
          "detail": "Running Warehouse(Heeluxe SmartLast 측정)가 뒤꿈치·중족부·앞코를 모두 「좁음」으로 분류했습니다. DOR 리뷰어 한 명은 반 치수 올려도 앞코가 빠듯했습니다.",
          "refs": [
            7,
            6
          ]
        }
      ],
      "metrics": [
        {
          "label": "무게",
          "value": 139.1,
          "unit": "g",
          "decimals": 1,
          "range": [
            120,
            260
          ],
          "note": "같은 시험에서 엘리트 167.0g · 프로 198.7g"
        },
        {
          "label": "뒤꿈치 높이",
          "value": 33.9,
          "unit": "mm",
          "decimals": 1,
          "range": [
            25,
            45
          ],
          "note": "앞발 29.7mm · 드롭 4.2mm"
        },
        {
          "label": "앞발 에너지 리턴",
          "value": 84.3,
          "unit": "%",
          "decimals": 1,
          "range": [
            60,
            90
          ],
          "note": "같은 시험에서 엘리트 82.0% · 프로 80.9%"
        },
        {
          "label": "뒤꿈치 충격 흡수량 (1100N)",
          "value": 8.76,
          "unit": " J",
          "decimals": 2,
          "range": [
            5,
            15
          ],
          "note": "같은 시험에서 엘리트 9.13J · 프로 10.31J (클수록 많이 흡수)"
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
            "listed": "약 137g",
            "measured": "139.1g"
          },
          {
            "label": "뒤꿈치 높이",
            "listed": "34.5mm",
            "measured": "33.9mm"
          },
          {
            "label": "앞발 높이",
            "listed": "31.5mm",
            "measured": "29.7mm"
          },
          {
            "label": "드롭",
            "listed": "3mm",
            "measured": "4.2mm"
          }
        ],
        "note": "공시는 한국·일본 공식의 270mm 한쪽 기준, 실측은 RTINGS가 잰 남성 US 9 한 켤레입니다. 미국 공식은 Size 9 기준 4.83oz(약 137g)에 높이를 34 · 31mm로 적어 한국·일본과 0.5mm 다르고, RTINGS 페이지에는 공시 드롭이 4.0mm로 적혀 있습니다. 앞발이 한국·일본 공시보다 1.8mm 낮게 재여 드롭이 1.2mm 큽니다. 공시와 실측을 평균내지 않습니다."
      },
      "fitChecklist": [
        {
          "title": "길이",
          "detail": "DOR 리뷰어 한 명은 짧게 나와 반 치수 올렸고, 다른 한 명은 앞쪽이 빨리 좁아져 발가락이 스치면 반 치수 올릴 수 있다고 했습니다. RTINGS가 같은 사이즈(US 9)로 잰 신발 안 길이는 263mm로 엘리트(272mm)보다 9mm 짧았습니다.",
          "refs": [
            6,
            1
          ]
        },
        {
          "title": "앞볼·발가락 옆",
          "detail": "RTINGS 측정에서 앞볼 폭이 정사이즈 기준보다 4.6mm, 발가락 쪽은 1.3mm 좁았습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "발 중간(아치)",
          "detail": "RTINGS 측정에서 아치 폭이 기준보다 8.2mm 좁았습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "발톱 윗면",
          "detail": "RTINGS 측정에서 앞코 높이는 기준보다 2.1mm 높아 위쪽 공간은 여유 있는 편입니다.",
          "refs": [
            1
          ]
        }
      ],
      "fitNote": {
        "text": "미즈노 일본 공식 표기상 인솔이 없는 구조이고, 폭은 2E 상당(보통)입니다. 시착할 때 대회에 신을 양말로 확인하세요.",
        "refs": [
          4
        ]
      },
      "sources": [
        {
          "label": "RTINGS 하이퍼워프 퓨어 (시험법 v0.12)",
          "url": "https://www.rtings.com/running-shoes/reviews/mizuno/hyperwarp-pure-shoe",
          "note": "자비 구입 · 제휴 수익 고지"
        },
        {
          "label": "RTINGS 러닝화 시험 방법",
          "url": "https://www.rtings.com/running-shoes/learn/how-we-test"
        },
        {
          "label": "미즈노 한국 공식 상세 이미지 (J1GC2687)",
          "url": "https://kor.mizuno.com/web/product/26aw_detail_page/J1GC268799-D.jpg",
          "note": "270mm 한쪽 무게·굽높이·OFFSET"
        },
        {
          "label": "미즈노 일본 공식 (J1GC2670)",
          "url": "https://jpn.mizuno.com/ec/g/gJ1GC267081230/"
        },
        {
          "label": "미즈노 미국 공식",
          "url": "https://usa.mizuno.com/running-hyperwarp-pure-running-shoe/"
        },
        {
          "label": "DOR 하이퍼워프 퓨어 리뷰",
          "url": "https://www.doctorsofrunning.com/mizuno-hyperwarp-pure-review-2026/",
          "note": "리뷰용 무상 제공"
        },
        {
          "label": "Running Warehouse 하이퍼워프 퓨어",
          "url": "https://www.runningwarehouse.com/Mizuno_Hyperwarp_Pure/descpage-MHWP0.html",
          "note": "판매처 자체 측정 · Heeluxe 맞음새"
        }
      ],
      "limitations": [
        "실측은 RTINGS가 시험한 한 켤레(남성 US 9)의 값이라 다른 사이즈·성별에 그대로 적용되지 않습니다. RunRepeat에는 이 모델의 랩 페이지가 없습니다(12월 7일 확인).",
        "RTINGS는 비교 집단 평균을 공개하지 않아 수치를 평균과 비교하지 못했습니다. 미즈노 공시값은 제조사 표기이며 독립 실측이 아니고, 공시 높이·드롭도 나라별 표기가 다릅니다.",
        "RTINGS·DOR의 평가 문장은 해외 리뷰어의 판단이며, 수명 km와 부상 예방 효과는 확인된 자료가 없어 적지 않았습니다.",
        "한국 가격·구매처는 상단 가격 표기와 아래 구매처 기준이며 확인일이 다를 수 있습니다."
      ]
    },
};
