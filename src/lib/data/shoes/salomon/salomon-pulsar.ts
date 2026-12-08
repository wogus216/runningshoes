import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-10. 확인 범위와 한계는 verification 참조.
export const shoe: Shoe = {
    id: "salomon-pulsar",
    slug: "salomon-pulsar",
    priceCheck: {
      "kind": "unconfirmed",
      "checkedAt": "2026-11-24",
      "url": "https://salomon.co.kr/collections/sal_men_ftw_trailrunning",
      "note": "일반 펄사의 한국 상세 본문과 정가를 확보하지 못했습니다. S/LAB 펄사 4는 별도입니다."
    },
    brand: "Salomon",
    name: "펄사",
    imageCaption: "펄사 사진(L49230100 · Fiery Red / Vanilla Ice / Black)입니다. 공식 상품 사진과 대조했으며 구매할 성별·폭·색상 옵션과 구분하세요.",
    imageSource: {"title":"Salomon 공식 상품 갤러리","url":"https://www.salomon.com/en-us/product/pulsar-li8495/L49230100?sizeId=L49230100037"},
    image: "/images/shoes/salomon/pulsar/side.webp",
    images: [
      "/images/shoes/salomon/pulsar/side.webp",
      "/images/shoes/salomon/pulsar/angle.webp",
      "/images/shoes/salomon/pulsar/back.webp",
      "/images/shoes/salomon/pulsar/top.webp",
      "/images/shoes/salomon/pulsar/outsole.webp"
    ],
    category: "트레일",
    description: "미국 공식 L47887800 일반 PULSAR는 optiFOAM²·quickLACE·All-Terrain contaGRIP을 안내합니다. S/LAB·Pulsar Trail 계열과 구분하고 제조사 사양과 독립 실측을 나눕니다.",
    oneliner: "일반 PULSAR L47887800 · optiFOAM² · 제조사 드롭 6mm",
    editorComment: "2026-11-10 원문 재확인. 한국 L47887800·L49230100 검색 후보는 있었지만 상품 원문이 404여서 가격·상품코드·폭·재고를 확정하지 않았습니다. 검색 후보 210,000원을 확인된 한국 정가로 사용하지 않습니다. 2026-11-12 미국 공식 L47887800 일반 PULSAR 본문을 확인했습니다. optiFOAM²·All-Terrain contaGRIP·quickLACE와 제조사 드롭 6mm·러그 4mm·무게 10oz 표기가 있습니다. 무게 기준 사이즈·전체 스택·폼 고분자·판 유무·독립 랩은 미확인입니다. 국내 가격·폭·재고 확인과는 별개입니다. 500km 수명·40km 한계·Sense Ride의 단종 후계라는 기존 설명을 입증하지 못해 제거했습니다. 원문 미확인을 단종·미출시·전국 재고 없음으로 해석하지 않습니다. 정확 일반 Pulsar의 DOR 리뷰를 찾지 못했습니다. Trail Pro2·S/LAB Pulsar4의 개인 착화 의견을 가져오지 않습니다. 정확 모델의 내부 치수·한국 폭 옵션은 미확인입니다. 실제 상품명·코드와 앞코 높이·길이·중족 고정을 확인하세요. 반 사이즈 다운을 일괄 권하지 않습니다. 자체 착화 후기가 아닌 원문 기반 에디터 분석입니다.",
    tags: [
      "트레일"
    ],
    targetUsers: {
      "recommended": [
        "구매하려는 상품의 정확 이름과 코드를 먼저 확인하려는 러너"
      ],
      "notRecommended": [
        "다른 Pulsar 계열의 실측을 일반 Pulsar 값으로 소개하는 매물"
      ]
    },
    features: [
      "2026-11-12 미국 공식 L47887800 일반 PULSAR 본문을 확인했습니다. optiFOAM²·All-Terrain contaGRIP·quickLACE와 제조사 드롭 6mm·러그 4mm·무게 10oz 표기가 있습니다. 무게 기준 사이즈·전체 스택·폼 고분자·판 유무·독립 랩은 미확인입니다. 국내 가격·폭·재고 확인과는 별개입니다.",
      "정확 모델의 내부 치수·한국 폭 옵션은 미확인입니다. 실제 상품명·코드와 앞코 높이·길이·중족 고정을 확인하세요. 반 사이즈 다운을 일괄 권하지 않습니다."
    ],
    priceAnalysis: {
      "priceTier": "premium",
      "alternatives": [
        "hoka-speedgoat-6",
        "salomon-ultra-glide-4"
      ]
    },
    detailedSpecs: {
      "weight": "미국 제조사 L47887800 표시 10oz(기준 사이즈 미공개). g 환산값이나 독립 랩 실측으로 제시하지 않습니다.",
      "stackHeight": "정확 일반 PULSAR의 전체 스택 높이는 이번 제조사 본문에서 미확인입니다. 다른 Pulsar 계열의 수치를 대입하지 않습니다.",
      "drop": "미국 제조사 L47887800 공시 6mm. 독립 실측 드롭은 미확인입니다.",
      "midsole": "미국 L47887800의 optiFOAM². 기본 고분자·배합비는 미공개입니다. All-Terrain contaGRIP·endoFit·sensiFIT·quickLACE를 함께 명시하지만 폼의 화학 조성과는 별개입니다.",
      "plate": "정확 일반 PULSAR의 별도 플레이트 유무·재료는 이번 제조사 본문에서 미확인입니다. optiFOAM² 확인만으로 판 유무를 판단하지 않습니다.",
      "width": "동세대 독립 랩 내부 치수 미확인. 정확 모델의 내부 치수·한국 폭 옵션은 미확인입니다. 실제 상품명·코드와 앞코 높이·길이·중족 고정을 확인하세요. 반 사이즈 다운을 일괄 권하지 않습니다.",
      "durability": "검증된 공통 수명 km 미확인. 국소 마모·짧은 착화 후기를 주행 수명으로 환산하지 않습니다.",
      "price": "한국 L47887800·L49230100 검색 후보는 있었지만 상품 원문이 404여서 가격·상품코드·폭·재고를 확정하지 않았습니다. 검색 후보 210,000원을 확인된 한국 정가로 사용하지 않습니다."
    },
    reviews: [
      {
        "userType": "원문 기반 에디터 분석",
        "source": "editor",
        "sourceUrl": "https://www.salomon.com/en-us/product/pulsar-li8495/L47887800",
        "text": "2026-11-12 미국 공식 L47887800 일반 PULSAR 본문을 확인했습니다. optiFOAM²·All-Terrain contaGRIP·quickLACE와 제조사 드롭 6mm·러그 4mm·무게 10oz 표기가 있습니다. 무게 기준 사이즈·전체 스택·폼 고분자·판 유무·독립 랩은 미확인입니다. 국내 가격·폭·재고 확인과는 별개입니다. 500km 수명·40km 한계·Sense Ride의 단종 후계라는 기존 설명을 입증하지 못해 제거했습니다. 원문 미확인을 단종·미출시·전국 재고 없음으로 해석하지 않습니다."
      },
      {
        "userType": "원문 기반 확인 범위 · 착화 후기 미확인",
        "source": "editor",
        "sourceUrl": "https://salomon.co.kr/collections/sal_men_ftw_trailrunning",
        "text": "정확 일반 Pulsar의 DOR 리뷰를 찾지 못했습니다. Trail Pro2·S/LAB Pulsar4의 개인 착화 의견을 가져오지 않습니다."
      }
    ],
    similarShoes: [
      "hoka-speedgoat-6",
      "salomon-ultra-glide-4"
    ],
    purchaseLinks: [],
    relatedPosts: [
      {
        "slug": "speedgoat-6-vs-pulsar-vs-metafuji-trail-2026",
        "title": "스피드고트 6 vs 펄사 vs 메타후지 — 카본 강성·앞코·험로 전환 비교"
      },
      {
        "slug": "speedgoat-6-vs-pulsar-vs-terrex-agravic-trail-2026",
        "title": "스피드고트 6 vs 펄사 vs 아그라빅 4 — 만능 접지 대신 노면·앞코·고정으로 고르기"
      },
      {
        "slug": "salomon-pulsar-vs-ultra-glide-vs-s-lab-trail-2026",
        "title": "살로몬 트레일 3종 비교 — 펄사 확인 공백, 울트라 글라이드 4·S/LAB4의 실제 선택점"
      }
    ],
    verification: {
      "checkedAt": "2026-11-12",
      "scope": "11월 12일 미국 L47887800 일반 PULSAR의 제조사 소재·일부 사양을 추가 확인했습니다. 국내 상품·별도 색상·독립 랩·개인 착화·현재 재고의 검증 완료 표지가 아닙니다.",
      "sources": [
        {
          "label": "한국 남성 트레일 목록",
          "url": "https://salomon.co.kr/collections/sal_men_ftw_trailrunning",
          "note": "목록 원문 확인. 정확 일반 Pulsar 상품 두 후보는 404로 미확인. 현행 전체 판매 부재를 뜻하지 않음."
        },
        {
          "label": "RunRepeat 측정법",
          "url": "https://runrepeat.com/testing-methodology",
          "note": "AC·HA·HC, SA·에너지 리턴, BR·구방식 1~5와 내부/외부 폭을 구분합니다. 일반 정책은 개별 라벨 확인과 다릅니다."
        },
        {
          "label": "Salomon 미국 일반 PULSAR L47887800 · 2026-11-12",
          "url": "https://www.salomon.com/en-us/product/pulsar-li8495/L47887800",
          "note": "2026-11-12 미국 공식 L47887800 일반 PULSAR 본문을 확인했습니다. optiFOAM²·All-Terrain contaGRIP·quickLACE와 제조사 드롭 6mm·러그 4mm·무게 10oz 표기가 있습니다. 무게 기준 사이즈·전체 스택·폼 고분자·판 유무·독립 랩은 미확인입니다. 국내 가격·폭·재고 확인과는 별개입니다."
        }
      ],
      "limitations": [
        "모델별 임상 예방·치료 등급, 공통 최적 페이스·주행 수명·km당 비용은 미확인으로 제거했습니다.",
        "에디터 평점·1~10점·발볼 및 계절 분류·구매 링크는 모든 항목을 새로 검증한 수치나 임상 효과가 아닙니다.",
        "판매 조건은 확인한 상품·시점에 한정합니다. 미확인을 미출시·단종·전국 재고 없음으로 해석하지 않습니다.",
        "동세대 독립 실험실 자료 미확인. 제조사 공시와 DOR 소개를 독립 실측으로 표시하지 않음.",
        "정확한 동세대 DOR 개별 착화 리뷰 미확인. 다른 세대로 대체하지 않음.",
        "미국 L47887800 제조사 명칭·일부 사양은 추가 확인했으나 국내 가격·폭·전체 스택·독립 랩은 미확인입니다. 사진의 L49230100과 사양 확인 코드 L47887800은 색상 코드를 구분합니다.",
        "2026-11-10 구매 연결 점검: 네이버 등록상품의 이름·버전·품번이 이 페이지 모델과 다르거나 정확한 동일성을 확인하지 못해 연결을 제외했습니다. 판매자의 상품명만으로 다른 세대·변형을 동일 모델로 취급하지 않습니다.",
        "2026-11-11 쿠팡 연결 점검: 연결 제목은 펄사 트레일이며 정확한 일반Pulsar 상품 코드를 확인하지 못해 연결을 보류했습니다. 모델 전체의 단종·전국 재고 상태를 뜻하지 않습니다."
      ]
    },
  };
