import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-09. 확인 범위와 한계는 verification 참조.
export const shoe: Shoe = {
  id: 'mizuno-wave-inspire-22',
  slug: 'mizuno-wave-inspire-22',
  brand: 'Mizuno',
  name: '웨이브 인스파이어 22',
  imageCaption: "웨이브 인스파이어 22 사진(J1GC264407 · White/White/White)입니다. 공식 상품 사진과 대조했으며 구매할 성별·폭·색상 옵션과 구분하세요.",
  imageSource: {"title":"Mizuno 공식 상품 갤러리","url":"https://emea.mizuno.com/eu/en/wave-inspire-22/J1GC264407.html"},
  image: "/images/shoes/mizuno/waveinspire22/side.webp",
  images: [
    "/images/shoes/mizuno/waveinspire22/side.webp",
  ],
  category: '안정화',
  price: 169000,
  description: '질소 주입 ENERZY NXT · 힐~중족 Wave Plate 구조의 웨이브 인스파이어 22. RunRepeat 실험실 검체 280g·36.6/29mm. 한국 확인 가격 169,000원.',
  oneliner: '질소 주입 ENERZY NXT · 힐~중족 Wave Plate · 280g (RunRepeat 실험실 검체)',
  editorComment: '2026-11-09 원문 재확인. 한국 기본 J1GC264455·여성 W J1GD264474는 보통(2E), SW J1GC264551·여성 W SW J1GD264571은 넓음(4E)입니다. 모두 정가 169,000원·확인시 판매가 135,200원입니다. 기본은 255~275mm, W 기본은 225~250mm, SW는 250~295mm, W SW는 230~255mm가 선택 가능이었습니다. 무W 상품의 성별은 한국 제목에 명시되지 않아 단독 성별을 확정하지 않습니다. 한국 한쪽 무게는 일반 293g·SW 295g(27cm), 여성 일반·SW 250g(24.5cm), 38.5/28.5mm·10mm입니다. DOR 소개 281g(남성 US9)·241g(여성 US8), 37/27mm·10mm와 RR 280g·36.6/29.0mm·7.6mm를 구분합니다. 공식 드롭 10mm와 실측 7.6mm를 평균내지 않습니다. 30.8AC·보조 43.3AC의 층 위치는 미확인입니다. RR의 매끄러운 느낌과 Bach의 강직감은 개인차이며 질환별 적합 등급으로 합치지 않습니다. 국소 마모 0.5mm를 800km 수명으로 환산하지 않습니다. DOR Bach의 실제 검체 사이즈·폭은 이번 원문에서 미확인입니다. 힐이 넓고 얕으며 안감이 미끄러워 계속 들릴 듯했고 끈·두꺼운 양말로 해결하지 못했다고 적었습니다. 중족·전족은 이미 밀착돼 다운사이즈도 해법으로 보지 않았습니다. 초기 강직감은 일부 완화됐지만 힐 핏 때문에 긴 착화와 걷기도 불편했다는 개인 경험입니다. RR 내부 최광폭 97.3mm·엄지 72.7mm·높이 27.7mm를 한국 SW 4E 치수로 쓰지 않습니다. SW도 실제 발등·힐 고정을 확인해야 합니다. 자체 착화 후기가 아닌 원문 기반 에디터 분석입니다.',
  tags: [
    '안정화',
    'Wave 플레이트',
    '신상',
  ],
  specs: {
    weight: 280,
    drop: 7.6,
  },
  biomechanics: {
    stackHeight: {
      heel: 36.6,
      forefoot: 29,
    },
    drop: 7.6,
    carbonPlate: false,
    plateType: 'heel-to-midfoot Wave Plate; exact material unverified',
    midsoleType: '질소 주입 ENERZY NXT · 힐~중족 Wave Plate',
  },
  koreanFootFit: {
    wideOptions: true,
  },
  targetUsers: {
    recommended: [
      'Wave Plate의 뒤~중족 전환과 힐 고정을 비교하려는 러너',
      '기본 2E·SW 4E를 실제 규격에서 시착하려는 러너',
    ],
    notRecommended: [
      '직접 착화에서 끈 조절 후에도 힐 슬립이 남는 경우',
      '폭 선택만으로 통증·질환 예방을 기대하는 경우',
    ],
  },
  priceAnalysis: {
    msrp: 169000,
    priceTier: 'mid',
    alternatives: [
      'mizuno-wave-inspire-21',
      'asics-gel-kayano-33',
      'brooks-adrenaline-gts-25',
    ],
  },
  features: [
    '질소 주입 ENERZY NXT · 힐~중족 Wave Plate',
    '280g · 36.6/29mm · 드롭 7.6mm (RunRepeat 실험실 검체)',
    '힐~중족 Wave Plate. 정확한 소재는 미확인이며 전장 카본으로 표시하지 않습니다.',
    'RR 내부 최광폭 97.3mm·엄지 72.7mm·높이 27.7mm를 한국 SW 4E 치수로 쓰지 않습니다. SW도 실제 발등·힐 고정을 확인해야 합니다.',
  ],
  detailedSpecs: {
    weight: '280g (RunRepeat 실험실 검체). 한국 한쪽 무게는 일반 293g·SW 295g(27cm), 여성 일반·SW 250g(24.5cm), 38.5/28.5mm·10mm입니다. DOR 소개 281g(남성 US9)·241g(여성 US8), 37/27mm·10mm와 RR 280g·36.6/29.0mm·7.6mm를 구분합니다.',
    stackHeight: '36.6/29mm (RunRepeat 실험실 검체, 힐/전족부). 출처별 다른 공시는 무게 항목 참조.',
    drop: '7.6mm (RunRepeat 실험실 검체). 한국 한쪽 무게는 일반 293g·SW 295g(27cm), 여성 일반·SW 250g(24.5cm), 38.5/28.5mm·10mm입니다. DOR 소개 281g(남성 US9)·241g(여성 US8), 37/27mm·10mm와 RR 280g·36.6/29.0mm·7.6mm를 구분합니다.',
    midsole: '질소 주입 ENERZY NXT · 힐~중족 Wave Plate. 주폼 30.8AC·보조 43.3AC, 힐/전족부 SA 125/115·에너지 리턴 52.7/52.8%. 공식 드롭 10mm와 실측 7.6mm를 평균내지 않습니다. 30.8AC·보조 43.3AC의 층 위치는 미확인입니다. RR의 매끄러운 느낌과 Bach의 강직감은 개인차이며 질환별 적합 등급으로 합치지 않습니다. 국소 마모 0.5mm를 800km 수명으로 환산하지 않습니다.',
    plate: '힐~중족 Wave Plate. 정확한 소재는 미확인이며 전장 카본으로 표시하지 않습니다.',
    width: 'RR 내부 최광폭 97.3mm·엄지 부위 72.7mm·높이 27.7mm. RR 내부 최광폭 97.3mm·엄지 72.7mm·높이 27.7mm를 한국 SW 4E 치수로 쓰지 않습니다. SW도 실제 발등·힐 고정을 확인해야 합니다.',
    durability: '검증된 공통 수명 km 미확인. 국소 마모·짧은 착화 후기를 주행 수명으로 환산하지 않습니다.',
    price: '한국 기본 J1GC264455·여성 W J1GD264474는 보통(2E), SW J1GC264551·여성 W SW J1GD264571은 넓음(4E)입니다. 모두 정가 169,000원·확인시 판매가 135,200원입니다. 기본은 255~275mm, W 기본은 225~250mm, SW는 250~295mm, W SW는 230~255mm가 선택 가능이었습니다. 무W 상품의 성별은 한국 제목에 명시되지 않아 단독 성별을 확정하지 않습니다.',
  },
  reviews: [
    {
      userType: '원문 기반 에디터 분석',
      source: 'editor',
      sourceUrl: 'https://runrepeat.com/mizuno-wave-inspire-22',
      text: '한국 한쪽 무게는 일반 293g·SW 295g(27cm), 여성 일반·SW 250g(24.5cm), 38.5/28.5mm·10mm입니다. DOR 소개 281g(남성 US9)·241g(여성 US8), 37/27mm·10mm와 RR 280g·36.6/29.0mm·7.6mm를 구분합니다. 공식 드롭 10mm와 실측 7.6mm를 평균내지 않습니다. 30.8AC·보조 43.3AC의 층 위치는 미확인입니다. RR의 매끄러운 느낌과 Bach의 강직감은 개인차이며 질환별 적합 등급으로 합치지 않습니다. 국소 마모 0.5mm를 800km 수명으로 환산하지 않습니다.',
    },
    {
      userType: '외부 착화 의견 요약 · Doctors of Running',
      source: 'editor',
      sourceUrl: 'https://www.doctorsofrunning.com/mizuno-wave-inspire-22-quick-evaluation/',
      text: 'DOR Bach의 실제 검체 사이즈·폭은 이번 원문에서 미확인입니다. 힐이 넓고 얕으며 안감이 미끄러워 계속 들릴 듯했고 끈·두꺼운 양말로 해결하지 못했다고 적었습니다. 중족·전족은 이미 밀착돼 다운사이즈도 해법으로 보지 않았습니다. 초기 강직감은 일부 완화됐지만 힐 핏 때문에 긴 착화와 걷기도 불편했다는 개인 경험입니다.',
    },
  ],
  similarShoes: [
    'mizuno-wave-inspire-21',
    'asics-gel-kayano-33',
    'brooks-adrenaline-gts-25',
    'brooks-glycerin-gts-23',
  ],
  relatedPosts: [
    {
      slug: 'mizuno-running-shoes-lineup-tier-guide-2026',
      title: '미즈노 러닝화 라인업 — 세대·폼·판·핏으로 비교하기',
    },
  ],
  verification: {
    checkedAt: '2026-11-09',
    scope: '한국 상품 조건, 해외 실험실·제조사 공시와 외부 착화 의견의 확인 범위를 구분했습니다. 제품 전체 검증 완료 표지가 아닙니다.',
    sources: [
      {
        label: '한국 J1GC264455 · 보통(2E)',
        url: 'https://kor.mizuno.com/product/detail.html?product_no=12155&cate_no=1165&display_group=1',
        note: '정가 169,000원·확인시 판매 135,200원. 상품별 상태는 본문 참조.',
      },
      {
        label: 'J1GC264455 공식 상세 이미지',
        url: 'https://kor.mizuno.com/web/product/26aw_detail_page/J1GC264455-D.jpg',
        note: '기본 2E/SW 4E와 기준 사이즈별 한쪽 무게 확인.',
      },
      {
        label: '한국 J1GD264474 · 보통(2E)',
        url: 'https://kor.mizuno.com/product/detail.html?product_no=12158&cate_no=1165&display_group=1',
        note: '정가 169,000원·확인시 판매 135,200원. 상품별 상태는 본문 참조.',
      },
      {
        label: 'J1GD264474 공식 상세 이미지',
        url: 'https://kor.mizuno.com/web/product/26aw_detail_page/J1GD264474-D.jpg',
        note: '기본 2E/SW 4E와 기준 사이즈별 한쪽 무게 확인.',
      },
      {
        label: '한국 J1GC264551 · 넓음(4E)',
        url: 'https://kor.mizuno.com/product/detail.html?product_no=12080&cate_no=1165&display_group=1',
        note: '정가 169,000원·확인시 판매 135,200원. 상품별 상태는 본문 참조.',
      },
      {
        label: 'J1GC264551 공식 상세 이미지',
        url: 'https://kor.mizuno.com/web/product/26aw_detail_page/J1GC264551-D.jpg',
        note: '기본 2E/SW 4E와 기준 사이즈별 한쪽 무게 확인.',
      },
      {
        label: '한국 J1GD264571 · 넓음(4E)',
        url: 'https://kor.mizuno.com/product/detail.html?product_no=12081&cate_no=1165&display_group=1',
        note: '정가 169,000원·확인시 판매 135,200원. 상품별 상태는 본문 참조.',
      },
      {
        label: 'J1GD264571 공식 상세 이미지',
        url: 'https://kor.mizuno.com/web/product/26aw_detail_page/J1GD264571-D.jpg',
        note: '기본 2E/SW 4E와 기준 사이즈별 한쪽 무게 확인.',
      },
      {
        label: 'RunRepeat 동세대 실험실 원문',
        url: 'https://runrepeat.com/mizuno-wave-inspire-22',
        note: '공시 일반 검체 정책은 남성 US9. 실제 검체 라벨·폭 미확인. 280g·36.6/29mm·7.6mm. 공식 드롭 10mm와 실측 7.6mm를 평균내지 않습니다. 30.8AC·보조 43.3AC의 층 위치는 미확인입니다. RR의 매끄러운 느낌과 Bach의 강직감은 개인차이며 질환별 적합 등급으로 합치지 않습니다. 국소 마모 0.5mm를 800km 수명으로 환산하지 않습니다.',
      },
      {
        label: 'Doctors of Running 동세대 원문',
        url: 'https://www.doctorsofrunning.com/mizuno-wave-inspire-22-quick-evaluation/',
        note: '한국 한쪽 무게는 일반 293g·SW 295g(27cm), 여성 일반·SW 250g(24.5cm), 38.5/28.5mm·10mm입니다. DOR 소개 281g(남성 US9)·241g(여성 US8), 37/27mm·10mm와 RR 280g·36.6/29.0mm·7.6mm를 구분합니다.',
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
    ],
  },
    readerGuide: {
      "checkedAt": "2026-12-06",
      "fitFor": [
        {
          "title": "많이 달려도 버티는 밑창",
          "detail": "밑창 마모 시험에서 패인 깊이가 0.5mm로 평균(1.1mm)보다 얕았습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "이전 인스파이어의 높은 드롭이 불편했다",
          "detail": "실측 드롭 7.6mm로 평균(8.4mm)보다 낮아 균형이 나아졌다는 평가입니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "뻣뻣하지 않은 안정화를 원하는 뒤꿈치 착지 러너",
          "detail": "굽히는 힘 13.2N으로 평균(15.6N)보다 잘 휩니다.",
          "refs": [
            1
          ]
        }
      ],
      "reconsider": [
        {
          "title": "반발이 중요하다",
          "detail": "앞발 에너지 리턴 52.8%로 평균(61.5%)보다 낮습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "고급스러운 느낌을 원한다",
          "detail": "평범하고 가성비 쪽이라는 평가입니다.",
          "refs": [
            1
          ]
        }
      ],
      "metrics": [
        {
          "label": "밑창 마모 깊이",
          "value": 0.5,
          "unit": "mm",
          "decimals": 1,
          "average": 1.1,
          "range": [
            0,
            3.5
          ],
          "note": "평균보다 얕음 (얕을수록 덜 닳음)"
        },
        {
          "label": "앞발 에너지 리턴",
          "value": 52.8,
          "unit": "%",
          "decimals": 1,
          "average": 61.5,
          "range": [
            45,
            85
          ],
          "note": "평균보다 낮음"
        },
        {
          "label": "신발을 굽히는 힘",
          "value": 13.2,
          "unit": "N",
          "decimals": 1,
          "average": 15.6,
          "range": [
            5,
            30
          ],
          "note": "평균보다 잘 휨"
        },
        {
          "label": "뒤꿈치 충격 흡수",
          "value": 125,
          "unit": " SA",
          "decimals": 0,
          "average": 131,
          "range": [
            100,
            170
          ],
          "note": "평균보다 조금 낮음"
        }
      ],
      "metricsNote": "RunRepeat가 남성 US9 한 켤레를 잰 값(측정법 2.6)입니다. 평균은 같은 시험을 거친 신발들의 값입니다.",
      "metricsRefs": [
        1
      ],
      "fitChecklist": [
        {
          "title": "발볼 양옆",
          "detail": "97.3mm로 평균(95.2mm)보다 2.1mm 넓습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "엄지발가락 옆",
          "detail": "72.7mm로 평균(73.2mm) 수준입니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "발톱 윗면",
          "detail": "앞코 높이 27.7mm로 평균(27.0mm)보다 조금 여유 있습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "길이",
          "detail": "RunRepeat 독자 투표 19건은 「평소 사이즈」입니다.",
          "refs": [
            1
          ]
        }
      ],
      "sources": [
        {
          "label": "RunRepeat 웨이브 인스파이어 22 (측정법 2.6)",
          "url": "https://runrepeat.com/mizuno-wave-inspire-22",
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
