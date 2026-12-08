import type { Shoe } from '@/types/shoe';

// 원문 추가 대조:2026-11-11. 확인 범위와 한계는 verification 참조.
export const shoe: Shoe = {
    id: "nike-ultrafly",
    slug: "nike-ultrafly",
    priceCheck: {
      "kind": "unconfirmed",
      "checkedAt": "2026-11-24",
      "url": "https://www.nike.com/kr/w/trail-running-shoes-1m67gz75jcnzy7ok",
      "note": "한국 공식 목록의 후속 ACG 상품과 초대 DX1978을 구분했습니다."
    },
    brand: "Nike",
    name: "울트라플라이",
  imageCaption: "2023 초대 Ultrafly 사진(DX1978-100 · White/Total Orange/Pale Ivory/Black)을 Nike 공개 상품 데이터와 대조했습니다. 후속 ACG Ultrafly 사진과 구분했으며 한국 현재 판매 규격·가격의 근거는 아닙니다.",
  imageSource: {"title":"Nike 공식 공개 상품 데이터 · 초대 DX1978","url":"https://api.nike.com/product_feed/threads/v3/?filter=marketplace%28US%29&filter=language%28en%29&filter=channelId%28d9a5bc42-4b9c-4976-858a-f159cf99c647%29&filter=productInfo.merchProduct.styleCode%28DX1978%29&count=100"},
    image: "/images/shoes/nike/ultrafly/side.webp",
    category: "트레일",
    description: "2023초대 전장 ZoomX · 중족 분기 카본 · Vibram Litebase 구조의 울트라플라이. RunRepeat 실험실 검체 299g·36.6/24.8mm. 한국 현재 정가 미확인.",
    oneliner: "2023초대 전장 ZoomX · 중족 분기 카본 · Vibram Litebase · 299g (RunRepeat 실험실 검체)",
    editorComment: "2026-11-11 원문 추가 대조. 한국 상품 검색은 2026-11-10 확인 범위입니다. 2026-11-10 초대 DX1978 계열의 한국 현행 상품을 확인하지 못했습니다. 현재 가격·판매 SKU·폭·재고는 미확인입니다. 후속 ACG Ultrafly는 다른 모델이므로 해당 판매 조건을 초대에 적용하지 않습니다. DOR 소개 300g(남성 US10)/249g(여성 US8)·38.5/30mm·8.5mm, RR 브랜드 286/249g(사이즈미확인)·38/29.5mm·8.5mm, 실제 299g·36.6/24.8mm·11.8mm 입니다. RunRepeat는 구방식 경도 9.8HA·러그 3.0mm·국소 밑창 마모 0.7mm를 보고했습니다. AC 경도와 접지계수는 미확인입니다. 국소 마모나 짧은 착화 후기로 개인의 주행 수명을 계산할 수 없습니다. DOR Matt(남성 US10)은정사이즈·넓지만낮은전족,보통~밀착중족·힐과끈으로해결된초기힐 슬립을적었습니다. 도로·정비된길·중간난도트레일의전환은좋았지만빠른지속주에서무게와느슨한연한노면의러그한계를느꼈습니다. 현지건조조건으로진흙은시험하지않았습니다. RR 내부 최광폭 95.8mm·엄지 76.7mm·높이 24.5mm 입니다. 넓은엄지부위와낮은 볼륨을함께확인하세요. RR 글로벌여성 Wide메타와비교표 Normal표기가달라한국 와이드보장으로쓰지않습니다. 자체 착화 후기가 아닌 원문 기반 에디터 분석입니다.",
    tags: [
      "트레일",
      "레이싱",
      "카본",
      "ZoomX"
    ],
    specs: {
      "weight": 299,
      "drop": 11.8
    },
    biomechanics: {
      "stackHeight": {
        "heel": 36.6,
        "forefoot": 24.8
      },
      "drop": 11.8,
      "carbonPlate": true,
      "plateType": "Forked midfoot carbon plate (RR, not full-length)",
      "midsoleType": "2023초대 전장 ZoomX · 중족 분기 카본 · Vibram Litebase"
    },
    koreanFootFit: {},
    targetUsers: {
      "recommended": [
        "초대모델의중족카본·낮은앞코전환을비교하려는 러너",
        "실제규격에서 Vaporweave높이·고정을확인하려는러너"
      ],
      "notRecommended": [
        "전장폼을전장플레이트로혼동한매물",
        "직접 착화에서앞코 윗면압박·힐 슬립이남는경우"
      ]
    },
    features: [
      "2023초대 전장 ZoomX · 중족 분기 카본 · Vibram Litebase",
      "299g · 36.6/24.8mm · 드롭 11.8mm (RunRepeat 실험실 검체)",
      "RR 은 중족의분기형카본이며 전장이아니라고명시합니다. 전장 ZoomX폼이 전장카본을뜻하지않습니다. DOR 카본 Flyplate명칭과구분합니다.",
      "RR 내부 최광폭 95.8mm·엄지 76.7mm·높이 24.5mm 입니다. 넓은엄지부위와낮은 볼륨을함께확인하세요. RR 글로벌여성 Wide메타와비교표 Normal표기가달라한국 와이드보장으로쓰지않습니다."
    ],
    priceAnalysis: {
      "priceTier": "super-premium",
      "alternatives": [
        "hoka-tecton-x-3",
        "asics-metafuji-trail"
      ]
    },
    detailedSpecs: {
      "weight": "299g (RunRepeat 실험실 검체). DOR 소개 300g(남성 US10)/249g(여성 US8)·38.5/30mm·8.5mm, RR 브랜드 286/249g(사이즈미확인)·38/29.5mm·8.5mm, 실제 299g·36.6/24.8mm·11.8mm 입니다.",
      "stackHeight": "36.6/24.8mm (RunRepeat 실험실 검체, 힐/전족부). 출처별 다른 공시는 무게 항목 참조.",
      "drop": "11.8mm (RunRepeat 실험실 검체). DOR 소개 300g(남성 US10)/249g(여성 US8)·38.5/30mm·8.5mm, RR 브랜드 286/249g(사이즈미확인)·38/29.5mm·8.5mm, 실제 299g·36.6/24.8mm·11.8mm 입니다.",
      "midsole": "2023초대 전장 ZoomX · 중족 분기 카본 · Vibram Litebase. 폼 경도 9.8 HA (구방식), AC 미확인. 힐/전족부 SA 134/91·에너지 리턴 66.2/68.5%. RunRepeat는 구방식 경도 9.8HA·러그 3.0mm·국소 밑창 마모 0.7mm를 보고했습니다. AC 경도와 접지계수는 미확인입니다. 국소 마모나 짧은 착화 후기로 개인의 주행 수명을 계산할 수 없습니다.",
      "plate": "RR 은 중족의분기형카본이며 전장이아니라고명시합니다. 전장 ZoomX폼이 전장카본을뜻하지않습니다. DOR 카본 Flyplate명칭과구분합니다.",
      "width": "RR 내부 최광폭 95.8mm·엄지 부위 76.7mm·높이 24.5mm. RR 내부 최광폭 95.8mm·엄지 76.7mm·높이 24.5mm 입니다. 넓은엄지부위와낮은 볼륨을함께확인하세요. RR 글로벌여성 Wide메타와비교표 Normal표기가달라한국 와이드보장으로쓰지않습니다.",
      "durability": "검증된 공통 수명 km 미확인. 국소 마모·짧은 착화 후기를 주행 수명으로 환산하지 않습니다.",
      "price": "2026-11-10 초대 DX1978 계열의 한국 현행 상품을 확인하지 못했습니다. 현재 가격·판매 SKU·폭·재고는 미확인입니다. 후속 ACG Ultrafly는 다른 모델이므로 해당 판매 조건을 초대에 적용하지 않습니다."
    },
    reviews: [
      {
        "userType": "원문 기반 에디터 분석",
        "source": "editor",
        "sourceUrl": "https://runrepeat.com/nike-ultrafly",
        "text": "DOR 소개 300g(남성 US10)/249g(여성 US8)·38.5/30mm·8.5mm, RR 브랜드 286/249g(사이즈미확인)·38/29.5mm·8.5mm, 실제 299g·36.6/24.8mm·11.8mm 입니다. RunRepeat는 구방식 경도 9.8HA·러그 3.0mm·국소 밑창 마모 0.7mm를 보고했습니다. AC 경도와 접지계수는 미확인입니다. 국소 마모나 짧은 착화 후기로 개인의 주행 수명을 계산할 수 없습니다."
      },
      {
        "userType": "외부 착화 의견 요약 · Doctors of Running",
        "source": "editor",
        "sourceUrl": "https://www.doctorsofrunning.com/nike-ultrafly-review-2023/",
        "text": "DOR Matt(남성 US10)은정사이즈·넓지만낮은전족,보통~밀착중족·힐과끈으로해결된초기힐 슬립을적었습니다. 도로·정비된길·중간난도트레일의전환은좋았지만빠른지속주에서무게와느슨한연한노면의러그한계를느꼈습니다. 현지건조조건으로진흙은시험하지않았습니다."
      }
    ],
    similarShoes: [
      "hoka-tecton-x-3",
      "asics-metafuji-trail"
    ],
    relatedPosts: [
      {
        "slug": "tecton-x-3-vs-ultrafly-vs-s-lab-pulsar-carbon-trail-2026",
        "title": "테크톤X3 vs 초대 울트라플라이 vs S/LAB 펄사 4 — 카본 구조·앞코 높이·고정 비교"
      },
      {
        "slug": "2026-best-trail-running-shoes",
        "title": "트레일 러닝화 7종 비교 —한국 산에서 확인할 노면·앞코·카본 전환"
      },
      {
        "slug": "running-shoe-plate-guide-2026",
        "title": "러닝화 플레이트 읽는 법 — 판·로드·소재·최신 대회 규정"
      }
    ],
    purchaseLinks: [],
    verification: {
      "checkedAt": "2026-11-11",
      "scope": "한국 상품 조건, 해외 실험실·제조사 공시와 외부 착화 의견의 확인 범위를 구분했습니다. 제품 전체 검증 완료 표지가 아닙니다.",
      "sources": [
        {
          "label": "한국 초대상품검색범위",
          "url": "https://www.nike.com/kr/",
          "note": "정확 DX1978상품미확인. ACG후속값대입안함."
        },
        {
          "label": "RunRepeat 동세대 실험실 원문",
          "url": "https://runrepeat.com/nike-ultrafly",
          "note": "공시 일반 검체 정책은 남성 US9. 실제 검체 라벨·폭 미확인. 299g·36.6/24.8mm·11.8mm. RunRepeat는 구방식 경도 9.8HA·러그 3.0mm·국소 밑창 마모 0.7mm를 보고했습니다. AC 경도와 접지계수는 미확인입니다. 국소 마모나 짧은 착화 후기로 개인의 주행 수명을 계산할 수 없습니다."
        },
        {
          "label": "Doctors of Running 동세대 원문",
          "url": "https://www.doctorsofrunning.com/nike-ultrafly-review-2023/",
          "note": "DOR 소개 300g(남성 US10)/249g(여성 US8)·38.5/30mm·8.5mm, RR 브랜드 286/249g(사이즈미확인)·38/29.5mm·8.5mm, 실제 299g·36.6/24.8mm·11.8mm 입니다."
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
        "판매 조건은 확인한 상품·시점에 한정합니다. 미확인을 미출시·단종·전국 재고 없음으로 해석하지 않습니다.",
        "2026-11-10 구매 연결 점검: 네이버 등록상품의 이름·버전·품번이 이 페이지 모델과 다르거나 정확한 동일성을 확인하지 못해 연결을 제외했습니다. 판매자의 상품명만으로 다른 세대·변형을 동일 모델로 취급하지 않습니다.",
        "2026-11-10 쿠팡 연결 점검: 연결 상품은 HF5668 계열 ACG 업그레이드판으로, 이 페이지의 초대 울트라플라이와 구분해 연결을 제외했습니다. 모델 전체의 단종·전국 재고 상태를 뜻하지 않습니다."
      ]
    },
  };
