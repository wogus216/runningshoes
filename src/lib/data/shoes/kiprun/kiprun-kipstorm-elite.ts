import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-10. 확인 범위와 한계는 verification 참조.
export const shoe: Shoe = {
    id: "kiprun-kipstorm-elite",
    slug: "kiprun-kipstorm-elite",
    brand: "Kiprun",
    name: "킵스톰 엘리트",
    imageCaption: "킵스톰 엘리트 사진(8961380 · 울트라 화이트,플루오 네온 핑크)입니다. 공식 상품 사진과 대조했으며 구매할 성별·폭·색상 옵션과 구분하세요.",
    imageSource: {"title":"Decathlon 한국 공식 상품 갤러리","url":"https://www.decathlon.co.kr/p/남성-카본-레이싱화-킵스톰-엘리트-kiprun-8961380.html"},
    image: "/images/shoes/kiprun/kipstorm-elite/side.webp",
    images: [
      "/images/shoes/kiprun/kipstorm-elite/side.webp",
      "/images/shoes/kiprun/kipstorm-elite/detail.webp",
      "/images/shoes/kiprun/kipstorm-elite/top.webp",
      "/images/shoes/kiprun/kipstorm-elite/outsole.webp"
    ],
    category: "레이싱",
    price: 269000,
    description: "Fastech+ 이중 폼 · 카본 판 구조의 킵스톰 엘리트. RunRepeat 실험실 검체 218g·38.1/31.4mm. 한국 공식 남성 8961380 확인 정가 269,000원(11/14).",
    oneliner: "Fastech+ 이중 폼 · 카본 판 · 218g (RunRepeat 실험실 검체)",
    editorComment: "2026-11-12 제조사·외부 리뷰의 소재 출처 추가 대조. 미국 제조사 362113은 Fastech+ 이중 밀도 폼과 카본판을 명시합니다. PEBA·A-TPU 조합과 카본판 위 PEBA층은 RR의 설명으로 구분하며, 기본 고분자·전체 층 배치를 제조사 공개 배합으로 제시하지 않습니다. 2026-11-10 원문 재확인. 2026-11-10 한국 공식 남성 킵스톰 엘리트 8961380 상품과 표시 판매가 269,000원을 확인했습니다. 별도 MSRP·현재 가격·폭·선택 재고는 미확인입니다. 미확인을 한국 미출시·단종으로 단정하지 않습니다. RR 218g·38.1/31.4mm·6.7mm와 영국 공시 215g(원문 size8, 사이즈 체계 미확인)·39/34mm·5mm는 조건이 다릅니다. 34.5AC는 위층 PEBA의 경도입니다. 냉간 절대 경도·7% 변화율·350km 수명·기록 향상은 확인하지 못했습니다. 외부 힐 바닥 폭 81.6mm를 내부 공간으로 쓰지 않습니다. 2026-11-30 Road Trail Run의 동세대 착화 리뷰를 대조했습니다. RR 내부 최광폭 95.6mm·엄지 69.7mm·높이 26.8mm입니다. 실제 길이·발톱 위 높이·중족 압박·힐 고정을 확인하세요. 한국 다른 성별·폭의 치수로 직접 대입하지 않습니다. 자체 착화 후기가 아닌 원문 기반 에디터 분석입니다.",
    tags: [
      "레이싱",
      "카본 플레이트",
      "슈퍼슈즈",
      "ATPU·PEBA(한국공식)"
    ],
    specs: {
      "weight": 218,
      "drop": 6.7
    },
    biomechanics: {
      "stackHeight": {
        "heel": 38.1,
        "forefoot": 31.4
      },
      "drop": 6.7,
      "carbonPlate": true,
      "plateType": "Carbon plate; exact geometry unverified",
      "midsoleType": "Fastech+ 이중 폼 · 카본 판"
    },
    koreanFootFit: {},
    targetUsers: {
      "recommended": [
        "실제 규격의 고정과 전환을 비교하려는 러너",
        "개별 공시·검체 조건을 구분해 선택하려는 러너"
      ],
      "notRecommended": [
        "시착·주행에서 발등 압박·마찰·불편한 전환이 남는 경우"
      ]
    },
    features: [
      "Fastech+ 이중 폼 · 카본 판",
      "218g · 38.1/31.4mm · 드롭 6.7mm (RunRepeat 실험실 검체)",
      "카본 플레이트가 있는 구조입니다. 영국 문서의 아웃솔 전체 성분 비율을 미드솔 배합이나 카본 순도로 바꾸지 않습니다.",
      "RR 내부 최광폭 95.6mm·엄지 69.7mm·높이 26.8mm입니다. 실제 길이·발톱 위 높이·중족 압박·힐 고정을 확인하세요. 한국 다른 성별·폭의 치수로 직접 대입하지 않습니다."
    ],
    priceAnalysis: {
      "priceTier": "premium",
      "alternatives": [
        "saucony-endorphin-pro-4",
        "mizuno-hyperwarp-pro",
        "puma-deviate-nitro-elite-3"
      ]
    },
    detailedSpecs: {
      "weight": "218g (RunRepeat 실험실 검체). RR 218g·38.1/31.4mm·6.7mm와 영국 공시 215g(원문 size8, 사이즈 체계 미확인)·39/34mm·5mm는 조건이 다릅니다.",
      "stackHeight": "38.1/31.4mm (RunRepeat 실험실 검체, 힐/전족부). 출처별 다른 공시는 무게 항목 참조.",
      "drop": "6.7mm (RunRepeat 실험실 검체). RR 218g·38.1/31.4mm·6.7mm와 영국 공시 215g(원문 size8, 사이즈 체계 미확인)·39/34mm·5mm는 조건이 다릅니다.",
      "midsole": "Fastech+ 이중 폼 · 카본 판. 주폼 34.5AC, 힐/전족부 SA 148/126·에너지 리턴 68.9/74.8%. 34.5AC는 위층 PEBA의 경도입니다. 냉간 절대 경도·7% 변화율·350km 수명·기록 향상은 확인하지 못했습니다. 외부 힐 바닥 폭 81.6mm를 내부 공간으로 쓰지 않습니다. 11/13 한국 공식 모델 8961380은 SCF ATPU 컵솔이 SCF PEBA 인서트를 감싸는 구조를 명시합니다. 이는 제조사 설명이며 독립 소재 분석 결과가 아닙니다. RR의 카본판 위 PEBA층 설명과 구분하며 정확 배합 비율·제조 공정 수치를 추정하지 않습니다.",
      "plate": "카본 플레이트가 있는 구조입니다. 영국 문서의 아웃솔 전체 성분 비율을 미드솔 배합이나 카본 순도로 바꾸지 않습니다.",
      "width": "RR 내부 최광폭 95.6mm·엄지 부위 69.7mm·높이 26.8mm. RR 내부 최광폭 95.6mm·엄지 69.7mm·높이 26.8mm입니다. 실제 길이·발톱 위 높이·중족 압박·힐 고정을 확인하세요. 한국 다른 성별·폭의 치수로 직접 대입하지 않습니다.",
      "durability": "검증된 공통 수명 km 미확인. 국소 마모·짧은 착화 후기를 주행 수명으로 환산하지 않습니다.",
      "price": "2026-11-14 한국 데카트론의 공개 상품 설명·품번 8961380와 가격 데이터를 대조했습니다. 기준 가격과 현재 판매가는 모두 269,000원이며 할인율은 0입니다. 대표 가격은 이 선택 상품 기준입니다. 브라우저 본문 표시는 확보하지 못했고, 최초 출시가·다른 규격의 가격·쿠폰 적용 금액과 실제 결제 재고는 미확인입니다."
    },
    reviews: [
      {
        "userType": "원문 기반 에디터 분석",
        "source": "editor",
        "sourceUrl": "https://runrepeat.com/kiprun-kipstorm-elite",
        "text": "RR 218g·38.1/31.4mm·6.7mm와 영국 공시 215g(원문 size8, 사이즈 체계 미확인)·39/34mm·5mm는 조건이 다릅니다. 34.5AC는 위층 PEBA의 경도입니다. 냉간 절대 경도·7% 변화율·350km 수명·기록 향상은 확인하지 못했습니다. 외부 힐 바닥 폭 81.6mm를 내부 공간으로 쓰지 않습니다."
      },
      {
        "userType": "리뷰어 착화 의견 · Road Trail Run",
        "source": "editor",
        "sourceUrl": "https://www.roadtrailrun.com/2026/04/kiprun-kipstorm-elite-review-6.html?m=0",
        "text": "Road Trail Run의 마르쿠스는 이지런·인터벌·마라톤 페이스 훈련에서 바닥이 안정적으로 느껴졌다고 평가했습니다. 중족은 잘 고정되고 발가락 공간은 레이싱화치고 여유가 있었지만, 길이는 평소 EU 44.5에서 EU 44를 골라 맞았다고 적었습니다."
      }
    ],
    similarShoes: [
      "saucony-endorphin-pro-4",
      "mizuno-hyperwarp-pro",
      "puma-deviate-nitro-elite-3"
    ],
    purchaseLinks: [
      {
        "store": "데카트론 공식몰",
        "url": "https://www.decathlon.co.kr/p/%EB%82%A8%EC%84%B1-%EC%B9%B4%EB%B3%B8-%EB%A0%88%EC%9D%B4%EC%8B%B1%ED%99%94-%ED%82%B5%EC%8A%A4%ED%86%B0-%EC%97%98%EB%A6%AC%ED%8A%B8-kiprun-8961380.html",
        "price": 269000,
        "isOfficial": true,
        "priceCheckedAt": "2026-11-10",
        "note": "남성 킵스톰 엘리트, 모델 8961380의 확인일 표시 가격입니다. 실제 선택 옵션·재고·결제 금액은 판매처에서 확인하세요."
      }
    ],
    verification: {
      "checkedAt": "2026-11-30",
      "scope": "11월 12일에는 정확 제조사 제품의 소재·구조 표현과 외부 리뷰 귀속을 추가 대조했습니다. 한국 가격·기존 랩 수치·착화 의견은 각 근거의 기존 확인 시점에 한정하며 전체 제품·재고 인증은 아닙니다. / 11월 13일 한국 모델 8961380 본문에서 ATPU 컵솔·PEBA 인서트라는 제조사 명시와 표시 판매가를 재확인했습니다. 독립 소재 분석·랩 수치 재검증이나 정가·재고 인증은 아닙니다. / 2026-11-30: Road Trail Run의 같은 세대 직접 착화 의견을 추가했습니다.",
      "sources": [
        {
          "label": "Road Trail Run 동세대 착화 · 2026-11-30 대조",
          "url": "https://www.roadtrailrun.com/2026/04/kiprun-kipstorm-elite-review-6.html?m=0",
          "note": "리뷰어 1명의 로드 훈련 및 EU 44 착화. 사이즈 선택을 한국 전 규격으로 일반화할 수 없습니다."
        },
        {
          "label": "한국 공식 8961380 — 2026-11-14 정가/판매가 구분",
          "url": "https://www.decathlon.co.kr/p/%EB%82%A8%EC%84%B1-%EC%B9%B4%EB%B3%B8-%EB%A0%88%EC%9D%B4%EC%8B%B1%ED%99%94-%ED%82%B5%EC%8A%A4%ED%86%B0-%EC%97%98%EB%A6%AC%ED%8A%B8-kiprun-8961380.html",
          "note": "2026-11-14 한국 데카트론의 공개 상품 설명·품번 8961380와 가격 데이터를 대조했습니다. 기준 가격과 현재 판매가는 모두 269,000원이며 할인율은 0입니다. 대표 가격은 이 선택 상품 기준입니다. 브라우저 본문 표시는 확보하지 못했고, 최초 출시가·다른 규격의 가격·쿠폰 적용 금액과 실제 결제 재고는 미확인입니다."
        },
        {
          "label": "해외 제조사 정확 모델 공시",
          "url": "https://www.decathlon.co.uk/p/kiprun-kipstorm-elite-men-s-running-shoes-with-carbon-plate-green-yellow/362113/c266c132m9001586",
          "note": "해당 시장의 상품·체계. 한국 가격·재고로 환산하지 않습니다."
        },
        {
          "label": "RunRepeat 동세대 실험실 원문",
          "url": "https://runrepeat.com/kiprun-kipstorm-elite",
          "note": "공시 일반 검체 정책은 남성 US9. 실제 검체 라벨·폭 미확인. 218g·38.1/31.4mm·6.7mm. 34.5AC는 위층 PEBA의 경도입니다. 냉간 절대 경도·7% 변화율·350km 수명·기록 향상은 확인하지 못했습니다. 외부 힐 바닥 폭 81.6mm를 내부 공간으로 쓰지 않습니다."
        },
        {
          "label": "RunRepeat 측정법",
          "url": "https://runrepeat.com/testing-methodology",
          "note": "AC·HA·HC, SA·에너지 리턴, BR·구방식 1~5와 내부/외부 폭을 구분합니다. 일반 정책은 개별 라벨 확인과 다릅니다."
        },
        {
          "label": "정확 제조사 소재 안내 추가 대조 · 2026-11-12",
          "url": "https://www.kiprun.com/en-US/product/kipstorm-elite-men-s-carbon-plate-road-racing-shoes_362113--c269c382m8961381",
          "note": "미국 제조사 362113은 Fastech+ 이중 밀도 폼과 카본판을 명시합니다. PEBA·A-TPU 조합과 카본판 위 PEBA층은 RR의 설명으로 구분하며, 기본 고분자·전체 층 배치를 제조사 공개 배합으로 제시하지 않습니다. 이는 11/12 미국 문서의 확인 범위입니다. 11/13 한국 공식 본문에서 추가 확인한 ATPU·PEBA 구조 명시와 구분합니다."
        }
      ],
      "limitations": [
        "모델별 임상 예방·치료 등급, 공통 최적 페이스·주행 수명·km당 비용은 미확인으로 제거했습니다.",
        "에디터 평점·1~10점·발볼 및 계절 분류·구매 링크는 모든 항목을 새로 검증한 수치나 임상 효과가 아닙니다.",
        "판매 조건은 확인한 상품·시점에 한정합니다. 미확인을 미출시·단종·전국 재고 없음으로 해석하지 않습니다.",
        "외부 착화 의견은 리뷰어가 테스트한 규격과 노면·훈련 조건에 한정합니다.",
        "이번 소재 출처·수명 표시 대조는 기존 랩 숫자·가격·사진·성별/폭·현재 재고 전체의 새 검증이 아닙니다."
      ]
    },
  };
