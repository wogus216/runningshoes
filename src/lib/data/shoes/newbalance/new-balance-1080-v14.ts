import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-09. 명시한 범위와 한계는 verification 참조.
export const shoe: Shoe = {
    id: "new-balance-1080-v14",
    slug: "new-balance-1080-v14",
    priceCheck: {
      "kind": "historical",
      "checkedAt": "2026-11-24",
      "url": "https://www.galleria.co.kr/goods/initDetailGoods.action?goods_no=2410485898",
      "note": "갤러리아타임월드 남성 4E NBPFFS102E 제품출시가이며 판매종료 표시입니다.",
      "amount": 199000
    },
    brand: "New Balance",
    name: "1080 V14",
    image: "/images/shoes/newbalance/1080v14/side.webp",
    images: [
      "/images/shoes/newbalance/1080v14/side.webp",
      "/images/shoes/newbalance/1080v14/front.webp",
      "/images/shoes/newbalance/1080v14/back.webp",
      "/images/shoes/newbalance/1080v14/top.webp",
      "/images/shoes/newbalance/1080v14/outsole.webp"
    ],
    imageCaption: "1080v14 참고 사진입니다. 사진 속 제품의 정확한 품번·성별·폭은 미확인이므로 구매할 옵션과 구분하세요.",
    imageSource: { title: "세대 확인: New Balance 공식 자료", url: "https://store.newbalance.co.jp/press/2024/p-67892" },
    category: "쿠션화",
    description: "Fresh Foam X · 비플레이트 로커 구조의 1080 V14. 실험실 285g·힐/전족부 37/32.8mm. 한국 현재 정가 미확인.",
    oneliner: "285g 실험실 무게 · Fresh Foam X · 비플레이트 로커",
    editorComment: "2026-11-09 원문 재확인. 2026-11-16 갤러리아타임월드 뉴발란스의 남성 4E M1080B14 / NBPFFS102E 상품 본문에서 제품출시가 199,000원을 확인했습니다. 제조사 한국 공식 매장찾기와 상품의 점포·공개 연락처가 일치합니다. 해당 상품의 직접 응답은 판매종료를 표시했습니다. 이는 이 SKU의 매장 표시 출시가이며 모델 전체의 현행 제조사 MSRP·다른 성별/폭 가격·전국 재고를 확인한 값이 아닙니다. 실제 사이즈별 구매·결제는 확인하지 않았습니다. 대표 MSRP 필드는 미확인으로 유지합니다. DOR 소개 남성 300g(US9.5)·여성 235g(US8),38/32mm·드롭 6mm. RR285g·37.0/32.8mm·4.2mm와 성별·사이즈 조건을 구분합니다.  DOR의 David(남성US9.5)은 길이가 맞고 여유 있는 고정과 패딩된 카운터를 느꼈으며, Andrea(여성US9.5)는 길이가 맞지만 낮고 조이는 중족부 볼륨을 느꼈습니다. 두 리뷰어의 따뜻한 어퍼 의견과 RR의 통기 시험은 다른 조건입니다. 기본 Fresh Foam X 모델이며 V15 Infinion으로 혼동하지 않습니다. 한국 와이드 현재SKU는 미확인입니다. RR 내부 최광폭 95.4mm·엄지 69.8mm·높이 27.0mm가 같은 폭이라는 뜻은 아닙니다. 자체 착화 후기가 아닌 원문 기반 에디터 분석입니다.",
    tags: [
      "쿠션화",
      "장거리",
      "프리미엄"
    ],
    specs: {
      "weight": 285,
      "drop": 4.2
    },
    biomechanics: {
      "stackHeight": {
        "heel": 37,
        "forefoot": 32.8
      },
      "drop": 4.2,
      "carbonPlate": false,
      "plateType": null,
      "midsoleType": "Fresh Foam X · 비플레이트 로커"
    },
    detailedSpecs: {
      "weight": "285g (RunRepeat 공시 검체 정책:남성US9). DOR 소개 남성 300g(US9.5)·여성 235g(US8),38/32mm·드롭 6mm. RR285g·37.0/32.8mm·4.2mm와 성별·사이즈 조건을 구분합니다.",
      "stackHeight": "37/32.8mm (RunRepeat 힐/전족부 실측)",
      "drop": "4.2mm (RunRepeat 실측). 출처별 공시 조건은 무게 항목에 구분.",
      "midsole": "Fresh Foam X · 비플레이트 로커 · 28.5 AC(Asker C) · 힐/전족부 SA 142/128 · 에너지 리턴 58/59.4%. ",
      "plate": "확인한 원문 설명에 전장 카본 플레이트는 보고되지 않음",
      "width": "RunRepeat 내부 최광폭 95.4mm / 엄지 부위 69.8mm / 엄지 높이 27mm. 한국 와이드 현재SKU는 미확인입니다. RR 내부 최광폭 95.4mm·엄지 69.8mm·높이 27.0mm가 같은 폭이라는 뜻은 아닙니다.",
      "durability": "검증된 공통 수명km 미확인. 짧은 착화·마모 깊이를 수명km로 환산하지 않습니다.",
      "price": "2026-11-16 갤러리아타임월드 뉴발란스의 남성 4E M1080B14 / NBPFFS102E 상품 본문에서 제품출시가 199,000원을 확인했습니다. 제조사 한국 공식 매장찾기와 상품의 점포·공개 연락처가 일치합니다. 해당 상품의 직접 응답은 판매종료를 표시했습니다. 이는 이 SKU의 매장 표시 출시가이며 모델 전체의 현행 제조사 MSRP·다른 성별/폭 가격·전국 재고를 확인한 값이 아닙니다. 실제 사이즈별 구매·결제는 확인하지 않았습니다. 대표 MSRP 필드는 미확인으로 유지합니다."
    },
    koreanFootFit: {},
    priceAnalysis: {
      "priceTier": "premium",
      "alternatives": [
        "asics-gel-nimbus-28",
        "brooks-glycerin-22"
      ]
    },
    targetUsers: {
      "recommended": [
        "Fresh Foam X의 부드러운 착화를 비교하려는 러너",
        "앞코 테이퍼와 중족부 볼륨을 직접 확인하려는 러너"
      ],
      "notRecommended": [
        "앞쪽·중족부 압박이나 어퍼 열감이 불편한 경우",
        "가벼운 무게·지속적인 빠른 반응이 우선인 경우"
      ]
    },
    features: [
      "Fresh Foam X · 비플레이트 로커",
      "285g · 힐/전족부 37/32.8mm (RunRepeat)",
      "힐/전족부 SA 142/128 · 에너지 리턴 58/59.4% (RunRepeat). ",
      "한국 와이드 현재SKU는 미확인입니다. RR 내부 최광폭 95.4mm·엄지 69.8mm·높이 27.0mm가 같은 폭이라는 뜻은 아닙니다."
    ],
    reviews: [
      {
        "userType": "원문 기반 에디터 분석",
        "source": "editor",
        "sourceUrl": "https://runrepeat.com/new-balance-fresh-foam-x-1080-v14",
        "text": "285g과 SA 142/128·에너지 리턴 58/59.4%는 해외 실험실 검체의 값이며 기록 향상률·임상 효과가 아닙니다.  한국 와이드 현재SKU는 미확인입니다. RR 내부 최광폭 95.4mm·엄지 69.8mm·높이 27.0mm가 같은 폭이라는 뜻은 아닙니다."
      },
      {
        "userType": "외부 착화 의견 요약 · Doctors of Running",
        "source": "editor",
        "sourceUrl": "https://www.doctorsofrunning.com/new-balance-fresh-foam-x-1080-v14/",
        "text": "DOR의 David(남성US9.5)은 길이가 맞고 여유 있는 고정과 패딩된 카운터를 느꼈으며, Andrea(여성US9.5)는 길이가 맞지만 낮고 조이는 중족부 볼륨을 느꼈습니다. 두 리뷰어의 따뜻한 어퍼 의견과 RR의 통기 시험은 다른 조건입니다. 기본 Fresh Foam X 모델이며 V15 Infinion으로 혼동하지 않습니다."
      }
    ],
    similarShoes: [
      "new-balance-1080-v15",
      "new-balance-880-v15",
      "brooks-glycerin-22",
      "asics-gel-nimbus-28"
    ],
    purchaseLinks: [
      {
        "store": "쿠팡",
        "url": "https://link.coupang.com/a/g5YNVlXtts",
        "note": "2026-11-11 판매처의 여성 W1080W14 상품이며 확인한 선택은 D(일반)·23.5cm입니다. 제목의 2E 표기를 현재 선택 폭으로 간주하지 마세요. 최종 옵션·현재 판매 상태·가격은 판매처에서 확인하세요."
      }
    ],
    verification: {
      "checkedAt": "2026-11-16",
      "scope": "한국 확인SKU의 정가·폭, 해외 실험실 수치·구조·외부 착화 의견을 재확인했습니다. 제품 전체 검증 완료 표지가 아닙니다. 2026-11-16 추가 확인은 아래 한국 판매 경로·표시 가격의 범위이며 실험실 수치를 새로 측정하거나 모든 옵션의 재고를 확인한 것은 아닙니다.",
      "sources": [{"label":"뉴발란스 한국 공식 검색 범위","url":"https://www.nbkorea.com/product/searchResult.action?schWord=1080%2520V14","note":"현재 검색 0건. 품절상품 제외 설정은 별도 확인하지 못해 전체 미판매로 해석하지 않습니다."},{"label":"RunRepeat 1080 V14","url":"https://runrepeat.com/new-balance-fresh-foam-x-1080-v14","note":"공시 검체 정책:남성US9. 개별 검체SKU·폭은 미확인. 285g · 37/32.8mm · 드롭 4.2mm. SA 142/128 · ER 58/59.4%. "},{"label":"Doctors of Running 착화 리뷰","url":"https://www.doctorsofrunning.com/new-balance-fresh-foam-x-1080-v14/","note":"DOR 소개 남성 300g(US9.5)·여성 235g(US8),38/32mm·드롭 6mm. RR285g·37.0/32.8mm·4.2mm와 성별·사이즈 조건을 구분합니다."},{"label":"RunRepeat 측정법","url":"https://runrepeat.com/testing-methodology","note":"내부 최광폭·엄지 너비·외부 플랫폼 폭은 다른 값입니다. AC와HA는 직접 비교하지 않습니다. 시점·측정법 버전의 차이를 구분하세요."},{"label":"공식 등록 갤러리아타임월드 뉴발란스 — 확인 SKU 제품출시가","url":"https://www.galleria.co.kr/goods/initDetailGoods.action?goods_no=2410485898","note":"남성 4E M1080B14 / NBPFFS102E 제품출시가 199,000원. 해당 페이지 판매종료 표시. 다른 폭·현재 모델 전체 MSRP로 옮기지 않습니다."},{"label":"뉴발란스 한국 공식 매장찾기","url":"https://www.nbkorea.com/support/searchShopList.action","note":"공개 매장검색의 타임월드 8층 뉴발란스와 상품 A/S 매장 신원이 일치했습니다. Kids5층 매장은 구분했습니다."}],
      "limitations": [
        "질환 예방·치료 효과, 공통 최적 페이스와 수명km는 확인하지 못해 관련 등급·수명·km당 비용을 비웁니다.",
        "에디터 평점·1~10점·발볼 및 계절 적합성 분류는 실험실 단위나 임상 효과가 아닙니다.",
        "판매·재고는 확인한SKU·성별·폭·시점에만 적용합니다. 미확인을 미판매·단종·미출시로 해석하지 않습니다.",
        "2026-11-11 쿠팡 연결 점검: 모델명·선택 정보를 대조했습니다. 일부 다른 옵션의 표시로 현재 선택의 품절을 판정하지 않습니다. 모델 전체의 단종·전국 재고 상태를 뜻하지 않습니다."
      ]
    },
  };
