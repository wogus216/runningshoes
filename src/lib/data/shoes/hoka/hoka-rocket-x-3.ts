import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-09 (판매가 2026-11-29 재확인). 명시한 범위와 한계는 verification 참조.
// 2026-12-06 독자용 문장(readerGuide·editorComment 등)과 검증 메모(verification)를 분리했다 — 정보는 옮겼을 뿐 지우지 않았다.
export const shoe: Shoe = {
    id: "hoka-rocket-x-3",
    slug: "hoka-rocket-x-3",
    brand: "Hoka",
    name: "로켓 X 3",
    image: "/images/shoes/hoka/rocketX3/side.webp",
    images: [
      "/images/shoes/hoka/rocketX3/side.webp",
      "/images/shoes/hoka/rocketX3/front.webp",
      "/images/shoes/hoka/rocketX3/top.webp",
      "/images/shoes/hoka/rocketX3/outsole.webp"
    ],
    imageCaption: "로켓 X 3 사진(1168724-WBLC)입니다. 다른 세대·품번·색상 사진과 구분하세요.",
    imageSource: { title: "디자인 대조: HOKA 공식 상품", url: "https://vn.hoka.com/en/products/giay-chay-bo-unisex-hoka-rocket-x-3-1168724-wblc-white-bl" },
    category: "레이싱",
    price: 299000,
    description: "호카 로켓 X 3는 PEBA 폼 두 층 사이에 날개형 카본 판을 넣은 레이싱화입니다. RunRepeat 실측 220g, 뒤꿈치 39.6mm·앞발 29.6mm, 한국 정가 299,000원.",
    oneliner: "220g · PEBA 폼 2층 · 날개형 카본 판",
    editorComment: "풀코스까지 쓸 레이스화를 찾는 러너가 먼저 볼 만한 카본화입니다. DOR 리뷰어 Matt는 템포·인터벌에서 가장 좋았고 5km~마라톤 레이스에 쓸 수 있다고 봤지만, 롱런과 쉬운 주행에는 너무 공격적이라고 했습니다. RunRepeat 실측으로 신발 안 가장 넓은 곳이 92.0mm(평균 95.2mm)라 발볼이 넓다면 꼭 신어 보세요. 리뷰어 의견과 실측을 정리한 원문 기반 분석이며 자체 착화 평가가 아닙니다.",
    tags: [
      "레이싱",
      "카본 플레이트",
      "PEBA 폼"
    ],
    specs: {
      "weight": 220,
      "drop": 10
    },
    biomechanics: {
      "stackHeight": {
        "heel": 39.6,
        "forefoot": 29.6
      },
      "drop": 10,
      "carbonPlate": true,
      "plateType": "full-length winged carbon plate",
      "midsoleType": "이중 PEBA · 날개형 전장 카본"
    },
    koreanFootFit: {},
    targetUsers: {
      "recommended": [
        "풀코스까지 쓸 레이스화를 찾는 러너",
        "템포·인터벌 훈련에도 같이 쓰려는 러너",
        "안쪽을 받쳐 주는 안정감을 원하는 러너"
      ],
      "notRecommended": [
        "발볼이 넓은 러너 (신발 안 최광폭 92.0mm, 평균 95.2mm)",
        "바깥쪽 지지가 필요한 주법의 러너",
        "롱런·이지런까지 한 켤레로 쓰려는 러너"
      ]
    },
    features: [
      "두 층의 PEBA 폼 사이에 날개형 전장 카본 판",
      "220g · 뒤꿈치 39.6mm / 앞발 29.6mm · 드롭 10.0mm (RunRepeat 실측)",
      "뒤꿈치/앞발 충격 흡수 155/112 SA · 에너지 리턴 73.9/78% (RunRepeat)",
      "신발 안 가장 넓은 곳 92.0mm · 엄지 부위 폭 70.0mm로 평균보다 좁음 (RunRepeat) · 한국 와이드 미확인"
    ],
    priceAnalysis: {
      "msrp": 299000,
      "priceTier": "premium",
      "alternatives": [
        "nike-alphafly-3",
        "asics-metaspeed-sky-plus",
        "new-balance-sc-elite-v5"
      ]
    },
    reviews: [
      {
        "userType": "원문 기반 에디터 분석",
        "source": "editor",
        "sourceUrl": "https://runrepeat.com/hoka-rocket-x-3",
        "text": "RunRepeat 실측 220g, 뒤꿈치/앞발 충격 흡수 155/112 SA, 앞발 에너지 리턴 78%입니다. 해외 실험실이 한 켤레를 잰 값이라 기록 향상률이나 부상 예방 효과를 뜻하지 않습니다. 신발 안 가장 넓은 곳 92.0mm·엄지 부위 폭 70.0mm로 평균보다 좁고, 한국 와이드는 확인하지 못했습니다."
      },
      {
        "userType": "외부 착화 의견 요약 · Doctors of Running",
        "source": "editor",
        "sourceUrl": "https://www.doctorsofrunning.com/hoka-rocket-x-3-review-2025/",
        "text": "DOR의 Matt(남성 US10)는 길이가 맞고 중간 볼륨으로 밀착된다고 했고, 거싯 없는 혀를 정리해 신고 양말을 신으라고 권했습니다. Andrea(여성 US9.5)는 앞쪽 고정에는 만족했지만 안쪽 지지가 자신의 앞발 움직임을 방해했고 발목·건 통증이 반복돼 사용을 멈췄습니다. 두 사람의 경험은 각자의 발과 주법에서 나온 것입니다."
      }
    ],
    detailedSpecs: {
      "weight": "220g (RunRepeat 실측, 검체 정책 남성 US9). DOR 리뷰 사양 표기는 210g(남성 US9/여성 US10.5).",
      "stackHeight": "뒤꿈치 39.6mm / 앞발 29.6mm (RunRepeat 실측). DOR 사양 표기 40/33mm.",
      "drop": "10.0mm (RunRepeat 실측). DOR 사양 표기 7mm.",
      "midsole": "PEBA 폼 두 층 (주폼 34.3 AC·보조폼 35.0 AC) · 뒤꿈치/앞발 충격 흡수 155/112 SA · 에너지 리턴 73.9/78% (RunRepeat)",
      "plate": "두 층 PEBA 사이의 날개형 전장 카본 판",
      "width": "신발 안 가장 넓은 곳 92.0mm · 엄지 부위 폭 70.0mm · 앞코 높이 26.9mm (RunRepeat). 한국 와이드는 미확인입니다.",
      "durability": "공통 수명 km는 확인된 자료가 없습니다. 짧은 착화·마모 깊이를 수명 km로 환산하지 않습니다.",
      "price": "호카 코리아 공식 스토어 남녀공용 1168724-SNLG 정가 299,000원 · 2026-11-09 확인 판매가 164,450원(이 스토어는 2026-11-12 운영 종료 공지)."
    },
    similarShoes: [
      "nike-alphafly-3",
      "asics-metaspeed-sky-plus",
      "new-balance-sc-elite-v5",
      "saucony-endorphin-pro-4"
    ],
    relatedPosts: [
      {
        "slug": "hoka-rocket-x-3-vs-saucony-endorphin-pro-5-race-2026",
        "title": "로켓 X 3 vs 엔돌핀 프로 5 — 같은 299,000원 카본화, 풀코스엔 어느 쪽?"
      },
      {
        "slug": "running-shoe-plate-guide-2026",
        "title": "러닝화 플레이트 읽는 법 — 판·로드·소재·최신 대회 규정"
      }
    ],
    purchaseLinks: [],
    readerGuide: {
      checkedAt: "2026-11-29",
      fitFor: [
        {
          title: "풀코스까지 쓸 레이스화를 찾는다",
          detail: "DOR 리뷰어가 5km~마라톤 레이스 후보로 봤습니다. 장거리에서는 공격적인 앞발에 적응되는지 먼저 확인하라는 조건이 붙었습니다.",
          refs: [1]
        },
        {
          title: "템포·인터벌 훈련에도 같이 쓴다",
          detail: "업템포·템포와 그보다 빠른 훈련, 짧고 긴 인터벌에서 폼과 판의 반응이 가장 살아났다는 평가입니다.",
          refs: [1]
        },
        {
          title: "안쪽을 받쳐 주는 안정감을 원한다",
          detail: "RunRepeat는 지금 나와 있는 슈퍼슈즈 가운데 가장 안정적인 편으로, DOR은 안쪽 측벽과 넓은 중족부가 받쳐 주는 「안정적 중립형」으로 평가했습니다.",
          refs: [1, 2]
        }
      ],
      reconsider: [
        {
          title: "발볼이 넓다",
          detail: "신발 안 가장 넓은 곳이 92.0mm로 평균(95.2mm)보다 3.2mm 좁습니다. 한국 와이드는 확인하지 못했습니다.",
          refs: [2]
        },
        {
          title: "바깥쪽 지지가 필요한 주법이다",
          detail: "안쪽 지지가 자신의 앞발 움직임을 방해해 사용을 멈춘 리뷰어가 있습니다.",
          refs: [1]
        },
        {
          title: "롱런·이지런까지 한 켤레로 쓴다",
          detail: "롱런과 쉬운 주행에는 너무 공격적이라는 평가입니다.",
          refs: [1]
        }
      ],
      metrics: [
        {
          label: "뒤꿈치 충격 흡수",
          value: 155,
          unit: " SA",
          decimals: 0,
          average: 131,
          range: [100, 170],
          note: "평균보다 착지 충격을 많이 흡수"
        },
        {
          label: "신발을 굽히는 힘",
          value: 21.3,
          unit: "N",
          decimals: 1,
          average: 15.6,
          range: [10, 30],
          note: "평균보다 뻣뻣함"
        },
        {
          label: "발볼 (신발 안 가장 넓은 곳)",
          value: 92.0,
          unit: "mm",
          decimals: 1,
          average: 95.2,
          range: [88, 100],
          note: "평균보다 좁음"
        },
        {
          label: "젖은 노면 접지",
          value: 0.57,
          unit: "",
          decimals: 2,
          average: 0.53,
          range: [0.4, 0.8],
          note: "평균보다 조금 높음"
        }
      ],
      metricsNote: "RunRepeat가 남성 US9 한 켤레를 잰 값(측정법 2.3)입니다. 평균은 같은 시험을 거친 신발들의 값입니다.",
      metricsRefs: [2],
      specVsLab: {
        listedLabel: "사양 표기",
        measuredLabel: "실측",
        listedRef: 1,
        measuredRef: 2,
        rows: [
          { label: "무게", listed: "210g", measured: "220g" },
          { label: "뒤꿈치·앞발 높이", listed: "40 · 33mm", measured: "39.6 · 29.6mm" },
          { label: "드롭", listed: "7mm", measured: "10.0mm" }
        ],
        note: "사양 표기는 DOR 리뷰 상단에 적힌 값, 실측은 RunRepeat 값이며 둘 다 남성 US9 기준입니다. 앞발이 표기보다 낮게 재여 드롭이 3mm 큽니다. 재는 방법이 달라 두 값을 평균내지 않습니다."
      },
      fitChecklist: [
        {
          title: "발볼 양옆",
          detail: "92.0mm로 평균 95.2mm보다 좁습니다. RunRepeat는 2세대보다 조금 여유가 생겼지만 여전히 평균보다 좁다고 했습니다.",
          refs: [2]
        },
        {
          title: "엄지발가락 옆",
          detail: "70.0mm로 평균 73.2mm보다 좁아 앞코가 빠르게 좁아지는 형태입니다.",
          refs: [2]
        },
        {
          title: "발톱 윗면",
          detail: "26.9mm로 평균(27.0mm) 수준입니다.",
          refs: [2]
        },
        {
          title: "길이",
          detail: "RunRepeat 독자 투표 56건은 「약간 작다」, DOR 리뷰어 2명은 평소 사이즈가 맞았습니다. 평소 사이즈와 반 치수 큰 사이즈를 함께 신어 보세요.",
          refs: [1, 2]
        }
      ],
      fitNote: {
        text: "중족부는 꼭 맞고 혀에 약간의 쿠션이 있어 끈 압박을 막아 준다는 평가입니다. 거싯 없는 혀를 정리해 신고, 앞코 보강재가 쓸릴 수 있어 양말을 신고 신어 보세요.",
        refs: [1]
      },
      reviewers: {
        intro: "DOR 리뷰어 2명이 각자 약 21~30마일을 달린 뒤 남긴 의견입니다. 각자의 발과 주법에서 나온 경험이라 그대로 일반화하지 않습니다.",
        refs: [1],
        items: [
          {
            name: "Matt",
            condition: "남성 US10 · 약 30마일",
            summary: "업템포·템포와 인터벌에서 가장 좋았고, 안정적으로 느꼈지만 롱런과 쉬운 주행에는 너무 공격적이라고 했습니다. 길이가 맞고 중간 볼륨으로 밀착됐으며, 레이스는 5km~마라톤에 쓸 수 있되 장거리에서는 앞발에 적응되는지 확인하라고 적었습니다."
          },
          {
            name: "Andrea",
            condition: "여성 US9.5 · 약 21마일",
            summary: "미드솔 느낌과 밀어주는 주행은 모든 페이스에서 좋았고 앞쪽 고정에도 만족했습니다. 다만 안쪽 지지가 자신의 앞발 움직임을 방해했고 발목·건 통증이 반복돼 사용을 멈췄다고 했습니다."
          }
        ]
      },
      sale: {
        title: "한국 판매 · 호카 공식 스토어",
        rows: [
          { label: "정가", value: "299,000원" },
          { label: "판매가", value: "164,450원 (11/9)" },
          { label: "사이즈", value: "250~290mm · 300mm 선택 가능 (11/9)" },
          { label: "와이드", value: "미확인" }
        ],
        note: "남녀공용 1168724-SNLG 기준이며 정가·판매가·사이즈는 모두 11월 9일 호카코리아 네이버 브랜드스토어 값입니다. 이 스토어는 11월 12일 운영 종료를 공지했고 12월 12일에도 운영 중단 상태라, 지금 이 가격으로 살 수 있는지는 확인하지 못했습니다.",
        refs: [3]
      },
      comparePost: {
        slug: "hoka-rocket-x-3-vs-saucony-endorphin-pro-5-race-2026",
        title: "로켓 X 3 vs 엔돌핀 프로 5 — 같은 299,000원 카본화, 풀코스엔 어느 쪽?"
      },
      sources: [
        { label: "DOR 로켓 X 3 리뷰", url: "https://www.doctorsofrunning.com/hoka-rocket-x-3-review-2025/", note: "리뷰용 무상 제공" },
        { label: "RunRepeat 로켓 X 3 (측정법 2.3)", url: "https://runrepeat.com/hoka-rocket-x-3", note: "소매 제휴 수익 공개" },
        { label: "호카코리아 네이버 브랜드스토어", url: "https://brand.naver.com/hoka/products/12280100916", note: "11/9 확인 · 11/12 운영 종료 공지" },
        { label: "RunRepeat 측정법", url: "https://runrepeat.com/testing-methodology" }
      ],
      limitations: [
        "실측은 시험한 한 켤레의 값이라 다른 사이즈·성별·폭에 그대로 적용되지 않습니다.",
        "수명 km와 부상 예방 효과는 확인된 자료가 없어 적지 않았습니다.",
        "판매가·재고는 적힌 날짜에 확인한 값입니다."
      ]
    },
    verification: {
      "checkedAt": "2026-11-09",
      "scope": "한국 확인 SKU 의 정가·폭, 해외 실험실 수치·구조·외부 착화 의견을 재확인했습니다. 제품 전체 검증 완료 표지가 아닙니다.",
      "sources": [
        {
          "label": "호카 코리아 공식 스토어 연결",
          "url": "https://linktr.ee/hoka_korea",
          "note": "공식 링크트리에서 brand.naver.com/hoka 연결을 재확인했습니다."
        },
        {
          "label": "한국 공식 남녀공용 · 1168724-SNLG",
          "url": "https://brand.naver.com/hoka/products/12280100916",
          "note": "할인 전 299,000원·확인 당시 판매가 164,450원. 250~290mm(5mm 간격)·300mm 선택 가능, 230~245mm·295mm 품절 표시(11/9). 와이드·폭 코드는 미확인이며 실결제 재고를 보장하지 않습니다."
        },
        {
          "label": "RunRepeat 로켓 X 3",
          "url": "https://runrepeat.com/hoka-rocket-x-3",
          "note": "검체 정책 남성 US9, 개별 검체 SKU·폭은 미확인. 220g · 39.6/29.6mm · 드롭 10mm · SA 155/112 · 에너지 리턴 73.9/78%."
        },
        {
          "label": "Doctors of Running 착화 리뷰",
          "url": "https://www.doctorsofrunning.com/hoka-rocket-x-3-review-2025/",
          "note": "사양 표기 210g(남성 US9/여성 US10.5)·40/33mm·드롭 7mm. 리뷰어 Matt·Andrea 착화 의견."
        },
        {
          "label": "RunRepeat 측정법",
          "url": "https://runrepeat.com/testing-methodology",
          "note": "내부 최광폭·엄지 너비·외부 플랫폼 폭은 다른 값입니다. AC 와 HA 는 직접 비교하지 않습니다. 시점·측정법 버전의 차이를 구분하세요."
        }
      ],
      "limitations": [
        "질환 예방·치료 효과, 공통 최적 페이스와 수명 km는 확인하지 못해 관련 등급·수명·km당 비용을 비웁니다.",
        "에디터 평점·1~10점·발볼 및 계절 적합성 분류는 실험실 단위나 임상 효과가 아닙니다.",
        "판매·재고는 확인한 SKU·성별·폭·시점에만 적용합니다. 미확인을 미판매·단종·미출시로 해석하지 않습니다.",
        "2026-11-10 쿠팡 연결 점검: 연결된 판매처가 해당 상품을 찾을 수 없다고 안내해 연결을 제외했습니다. 모델 전체의 단종·전국 재고 상태를 뜻하지 않습니다.",
        "RunRepeat 주폼 34.3 AC와 보조폼 35.0 AC는 다른 부위 값이라 구분합니다.",
        "RunRepeat 국소 마모(Dremel 0.9mm)와 DOR이 본 노출 폼 초기 마모는 부위·조건이 달라 수명 km로 환산하지 않습니다.",
        "저온 경도 변화 3%를 한국 겨울 착화 보장으로, 다른 폼의 450km 연구를 이 모델의 300km 수명으로 옮겨 쓰지 않습니다.",
        "DOR 사양 표기(210g·40/33mm·드롭 7mm)와 RunRepeat 실측(220g·39.6/29.6mm·10.0mm)은 조건이 달라 평균내지 않습니다.",
        "RunRepeat 안쪽 치수(최광폭 92.0mm·엄지 70.0mm·높이 26.9mm)와 리뷰어의 발가락 공간 체감은 다른 측정입니다.",
        "DOR 리뷰어 두 사람의 경험(Matt의 선호, Andrea의 불편)을 한 문장으로 합치거나 모든 러너의 위험으로 일반화하지 않습니다.",
        "2026-11-29 비교글 작성 때 공식 스토어 정가 299,000원·판매가 164,450원을 다시 확인했습니다. 사이즈·와이드는 확인하지 못했습니다. (2026-12-12 정정: 같은 값이 11/9 기록에 있고 11/29 원문 기록은 남아 있지 않아 가격 근거 날짜를 11/9로 표기한다. 스토어는 11/12 운영 종료를 공지했다.)"
      ]
    },
  };
