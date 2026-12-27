import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-10. 확인 범위와 한계는 verification 참조.
export const shoe: Shoe = {
    id: "new-balance-sc-elite-v6",
    slug: "new-balance-sc-elite-v6",
    brand: "New Balance",
    name: "SC Elite V6",
    image: "/images/shoes/newbalance/scelitev6/side.webp",
    images: [
      "/images/shoes/newbalance/scelitev6/side.webp",
      "/images/shoes/newbalance/scelitev6/front.webp",
      "/images/shoes/newbalance/scelitev6/back.webp",
      "/images/shoes/newbalance/scelitev6/angle.webp",
      "/images/shoes/newbalance/scelitev6/outsole.webp"
    ],
    imageCaption: "SuperComp Elite v6 참고 사진입니다. 사진 속 제품의 정확한 품번·성별·폭은 미확인이므로 구매할 옵션과 구분하세요.",
    imageSource: { title: "세대 확인: New Balance 공식 자료", url: "https://store.newbalance.co.jp/press/2026/p-73276" },
    category: "레이싱",
    price: 389000,
    description: "Infinion · Energy Arc 카본 · FANTOMFIT 구조의 SC Elite V6. RunRepeat 실험실 검체 190g·38.5/24.6mm. 한국 공식 남성 NBPFGF718M / color45 / D 확인 정가 389,000원(11/14).",
    oneliner: "Infinion · Energy Arc 카본 · FANTOMFIT · 190g (RunRepeat 실험실 검체)",
    editorComment: "2026-11-10 원문 재확인. 2026-12-27 뉴발란스 공식몰 정가는 389,000원이고 남성 2E와 여성 D가 있었습니다. 선택 재고는 미확인입니다. 캐시 수량·알림·장바구니 버튼을 현재 재고로 쓰지 않습니다. DOR 소개 190g(남성US9.5)/155g(여성US7)·40/32mm·8mm와 RR190g·38.5/24.6mm·13.9mm를 나눕니다. 같은 190g을 동일 실제 사이즈로 보지 않습니다. RR은 공시 32mm가 중족에 가까운 위치이고 지정 전족 75% 위치는 24.6mm라고 설명합니다. 11/10 한국 공식 남성D NBPFGF718M 상품의 표시 판매가 389,000원은 확인했습니다. 현재 결제 가격·재고는 미확인입니다. RR 좁은 검체·투표와 Andrea의 편한 앞코는 조건이 다릅니다.13.9mm 정적 드롭을 주행 중 체감으로 고정하지 않고 300km 수명·v5대비 모든 개인의 기록 향상 보장을 제거했습니다. DOR 직접 403 뒤 원문 캐시를 확인했습니다. Andrea(여성US9.5)는 정사이즈의 편한 앞코·유연한 메시와 고정을 좋아했으나 혀 접힘에 주의했습니다. Matt(남성US10)는 낮고 밀착된 외측 테이퍼가 조금 짧게 느껴졌고 좁은 힐/중족에 더 많은 안정감이 필요했습니다. 두 사람의 반응성 선호가 모든 발의 적합을 뜻하지 않습니다. RR 내부 최광폭 90.7mm·엄지 71.4mm·높이 26.8mm입니다. 너비 하나로 발등·길이·힐 고정이나 한국 와이드 적합을 보장하지 않습니다. 실제 규격·양말에서 접촉과 전환을 확인하세요. 자체 착화 후기가 아닌 원문 기반 에디터 분석입니다. RR Width/Fit 본문은 이 검체를 US9·Regular D로 명시합니다. 개별 라벨·SKU·무게 보정 여부와 한국 판매 상품과의 동일성은 미확인입니다.",
    specs: {
      "weight": 190,
      "drop": 13.9
    },
    biomechanics: {
      "stackHeight": {
        "heel": 38.5,
        "forefoot": 24.6
      },
      "drop": 13.9,
      "carbonPlate": true,
      "plateType": "Full-length carbon-fibre Energy Arc plate (NB Japan official)",
      "midsoleType": "Infinion · Energy Arc 카본 · FANTOMFIT"
    },
    koreanFootFit: { wideOptions: true },
    targetUsers: {
      "recommended": [
        "실제 규격에서 앞코·힐 고정과 전환을 비교하려는 러너",
        "공시·실측·개인 체감의 조건을 구분하려는 러너"
      ],
      "notRecommended": [
        "시착에서 압박·마찰·불편한 전환이 남는 경우",
        "짧은 시험과 광고를 수명·개인 기록·임상 효과로 읽는 경우"
      ]
    },
    features: [
      "Infinion · Energy Arc 카본 · FANTOMFIT",
      "190g · 38.5/24.6mm · 드롭 13.9mm (RunRepeat 실험실 검체)",
      "카본과 Infinion은 확인했지만 폴리머는 RR A-TPU·DOR TPEE가 상충해 확정하지 않습니다. 다른 Infinion 제품의 조성을 그대로 대입하지 않습니다.",
      "RR 내부 최광폭 90.7mm·엄지 71.4mm·높이 26.8mm입니다. 너비 하나로 발등·길이·힐 고정이나 한국 와이드 적합을 보장하지 않습니다. 실제 규격·양말에서 접촉과 전환을 확인하세요."
    ],
    priceAnalysis: {
      "priceTier": "super-premium",
      "alternatives": [
        "nike-alphafly-3",
        "asics-metaspeed-sky-plus",
        "saucony-endorphin-elite-3"
      ]
    },
    reviews: [
      {
        "userType": "원문 기반 에디터 분석",
        "source": "editor",
        "sourceUrl": "https://runrepeat.com/new-balance-super-comp-elite-v-6",
        "text": "DOR 소개 190g(남성US9.5)/155g(여성US7)·40/32mm·8mm와 RR190g·38.5/24.6mm·13.9mm를 나눕니다. 같은 190g을 동일 실제 사이즈로 보지 않습니다. RR은 공시 32mm가 중족에 가까운 위치이고 지정 전족 75% 위치는 24.6mm라고 설명합니다. 2026-12-27 뉴발란스 공식몰 정가는 389,000원이고 남성 2E와 여성 D가 있었습니다. RR 좁은 검체·투표와 Andrea의 편한 앞코는 조건이 다릅니다.13.9mm 정적 드롭을 주행 중 체감으로 고정하지 않고 300km 수명·v5대비 모든 개인의 기록 향상 보장을 제거했습니다."
      },
      {
        "userType": "외부 착화 의견 요약 · Doctors of Running",
        "source": "editor",
        "sourceUrl": "https://www.doctorsofrunning.com/new-balance-supercomp-elite-v6-review/",
        "text": "DOR 직접 403 뒤 원문 캐시를 확인했습니다. Andrea(여성US9.5)는 정사이즈의 편한 앞코·유연한 메시와 고정을 좋아했으나 혀 접힘에 주의했습니다. Matt(남성US10)는 낮고 밀착된 외측 테이퍼가 조금 짧게 느껴졌고 좁은 힐/중족에 더 많은 안정감이 필요했습니다. 두 사람의 반응성 선호가 모든 발의 적합을 뜻하지 않습니다."
      }
    ],
    detailedSpecs: {
      "weight": "190g (RunRepeat 실험실 검체). DOR 소개 190g(남성US9.5)/155g(여성US7)·40/32mm·8mm와 RR190g·38.5/24.6mm·13.9mm를 나눕니다. 같은 190g을 동일 실제 사이즈로 보지 않습니다. RR은 공시 32mm가 중족에 가까운 위치이고 지정 전족 75% 위치는 24.6mm라고 설명합니다.",
      "stackHeight": "38.5/24.6mm (RunRepeat 실험실 검체, 힐/전족부). 출처별 다른 공시는 무게 항목 참조.",
      "drop": "13.9mm (RunRepeat 실험실 검체). DOR 소개 190g(남성US9.5)/155g(여성US7)·40/32mm·8mm와 RR190g·38.5/24.6mm·13.9mm를 나눕니다. 같은 190g을 동일 실제 사이즈로 보지 않습니다. RR은 공시 32mm가 중족에 가까운 위치이고 지정 전족 75% 위치는 24.6mm라고 설명합니다.",
      "midsole": "Infinion · Energy Arc 카본 · FANTOMFIT. 주폼 30.5AC, 힐/전족부 SA 148/101·에너지 리턴 75.3/79.4%. 11/10 한국 공식 남성D NBPFGF718M 상품의 표시 판매가 389,000원은 확인했습니다. 현재 결제 가격·재고는 미확인입니다. RR 좁은 검체·투표와 Andrea의 편한 앞코는 조건이 다릅니다.13.9mm 정적 드롭을 주행 중 체감으로 고정하지 않고 300km 수명·v5대비 모든 개인의 기록 향상 보장을 제거했습니다.",
      "plate": "카본과 Infinion은 확인했지만 폴리머는 RR A-TPU·DOR TPEE가 상충해 확정하지 않습니다. 다른 Infinion 제품의 조성을 그대로 대입하지 않습니다.",
      "width": "RR 내부 최광폭 90.7mm·엄지 부위 71.4mm·높이 26.8mm. RR 내부 최광폭 90.7mm·엄지 71.4mm·높이 26.8mm입니다. 너비 하나로 발등·길이·힐 고정이나 한국 와이드 적합을 보장하지 않습니다. 실제 규격·양말에서 접촉과 전환을 확인하세요. 2026-12-27 뉴발란스 공식몰에 남성 2E와 여성 D가 있었습니다.",
      "durability": "검증된 공통 수명 km 미확인. 국소 마모·짧은 착화 후기를 주행 수명으로 환산하지 않습니다.",
      "price": "2026-11-14 한국 공식 남성 NBPFGF718M / color45 / D의 할인 전 기준 가격과 현재 표시 판매가는 모두 389,000원으로 확인했습니다. 대표 가격은 이 선택 품번 기준입니다. 최초 출시가·다른 색상/성별/폭의 가격·쿠폰 적용 금액과 실제 결제 재고는 미확인입니다."
    },
    similarShoes: [
      "new-balance-sc-elite-v5",
      "nike-alphafly-3",
      "asics-metaspeed-sky-plus",
      "saucony-endorphin-elite-3"
    ],
    relatedPosts: [
      {
        "slug": "new-balance-sc-elite-v6-preview-2026",
        "title": "SC 엘리트v6 업데이트 —190g·측정 위치, Infinion 소재와 앞코 의견의 차이"
      }
    ],
    purchaseLinks: [
      {
        "store": "뉴발란스코리아",
        "url": "https://www.nbkorea.com/product/productDetail.action?colCode=45&styleCode=NBPFGF718M",
        "price": 389000,
        "isOfficial": true,
        "priceCheckedAt": "2026-11-10",
        "note": "SC Elite V6 남성 D, NBPFGF718M의 확인일 표시 가격입니다. 실제 선택 옵션·재고·결제 금액은 판매처에서 확인하세요."
      }
    ],
    tags: [
      "레이싱",
      "카본 플레이트",
      "Infinion",
      "대회용",
      "신상"
    ],
    verification: {
      "checkedAt": "2026-11-14",
      "scope": "한국 상품 조건, 해외 실험실·제조사 공시와 외부 착화 의견의 확인 범위를 구분했습니다. 제품 전체 검증 완료 표지가 아닙니다.",
      "sources": [
        {"label": "뉴발란스 한국 공식몰 ELITE 검색 · 폭", "url": "https://www.nbkorea.com/product/searchResult.action?schWord=ELITE", "note": "2026-12-27 뉴발란스 공식몰에 남성 2E와 여성 D가 있었습니다."},
        {
          "label": "한국 공식 NBPFGF718M / color45 / D — 2026-11-14 정가/판매가 구분",
          "url": "https://www.nbkorea.com/product/productDetail.action?colCode=45&styleCode=NBPFGF718M",
          "note": "2026-11-14 한국 공식 남성 NBPFGF718M / color45 / D의 할인 전 기준 가격과 현재 표시 판매가는 모두 389,000원으로 확인했습니다. 대표 가격은 이 선택 품번 기준입니다. 최초 출시가·다른 색상/성별/폭의 가격·쿠폰 적용 금액과 실제 결제 재고는 미확인입니다."
        },
        {
          "label": "한국 다른 규격·현재 구매 조건의 확인 한계",
          "url": "https://www.nbkorea.com/",
          "note": "이전 홈페이지 403 확인 기록입니다.11/10 남성D NBPFGF718M 정확 상품 표시 판매가 389,000원은 아래 별도 공식 상품 근거에 기록합니다. 다른 규격·현재 결제 재고는 미확인입니다."
        },
        {
          "label": "RunRepeat 동세대 실험실 원문",
          "url": "https://runrepeat.com/new-balance-super-comp-elite-v-6",
          "note": "11/12 RR Width/Fit 본문은 US9·Regular D 검체를 명시합니다. 개별 라벨·SKU·무게 보정 여부는 미확인. 190g·38.5/24.6mm·13.9mm. 11/10 한국 공식 남성D NBPFGF718M 상품의 표시 판매가 389,000원은 확인했습니다. 현재 결제 가격·재고는 미확인입니다. RR 좁은 검체·투표와 Andrea의 편한 앞코는 조건이 다릅니다.13.9mm 정적 드롭을 주행 중 체감으로 고정하지 않고 300km 수명·v5대비 모든 개인의 기록 향상 보장을 제거했습니다."
        },
        {
          "label": "Doctors of Running 동세대 원문",
          "url": "https://www.doctorsofrunning.com/new-balance-supercomp-elite-v6-review/",
          "note": "DOR 소개 190g(남성US9.5)/155g(여성US7)·40/32mm·8mm와 RR190g·38.5/24.6mm·13.9mm를 나눕니다. 같은 190g을 동일 실제 사이즈로 보지 않습니다. RR은 공시 32mm가 중족에 가까운 위치이고 지정 전족 75% 위치는 24.6mm라고 설명합니다."
        },
        {
          "label": "RunRepeat 측정법",
          "url": "https://runrepeat.com/testing-methodology",
          "note": "AC·HA·HC, SA·에너지 리턴, BR·구방식 1~5와 내부/외부 폭을 구분합니다. 일반 정책은 개별 라벨 확인과 다릅니다."
        }
      ],
      "limitations": [
        "모델별 임상 예방·치료 등급, 공통 최적 페이스·주행 수명·km당 비용은 미확인으로 제거했습니다.",
        "에디터 평점·1~10점·발볼 및 계절 분류·구매 링크는 모든 항목을 새로 검증한 수치나 임상 효과가 아닙니다.",
        "판매 조건은 확인한 상품·시점에 한정합니다. 미확인을 미출시·단종·전국 재고 없음으로 해석하지 않습니다."
      ]
    },
  };
