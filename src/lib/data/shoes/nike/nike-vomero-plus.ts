import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-09. 명시한 범위와 한계는 verification 참조.
export const shoe: Shoe = {
    id: "nike-vomero-plus",
    slug: "nike-vomero-plus",
    brand: "Nike",
    name: "보메로 플러스",
  imageCaption: "vomero plus 사진(HV8150-002 · 블랙/쿨 그레이/메탈릭 다크 그레이/화이트)은 Nike 공식 상품 갤러리와 모델·색상·구도를 대조했습니다. 사진 품번을 한국 판매 규격·가격으로 읽지 마세요.",
  imageSource: {"title":"Nike 공식 상품 갤러리","url":"https://www.nike.com/kr/t/나이키-보메로-플러스-남성-로드-러닝화-SUmL0LYm/HV8150-002"},
    image: "/images/shoes/nike/vomero-plus/side.webp",
    images: [
      "/images/shoes/nike/vomero-plus/side.webp",
      "/images/shoes/nike/vomero-plus/outsole.webp",
      "/images/shoes/nike/vomero-plus/top.webp",
      "/images/shoes/nike/vomero-plus/pair.webp"
    ],
    category: "쿠션화",
    price: 219000,
    description: "전장 ZoomX 폼 구조의 보메로 플러스. 실험실 289g·힐/전족부 42.3/32.7mm. 한국 확인 정가 219,000원.",
    oneliner: "289g 실험실 무게 · 전장 ZoomX 폼",
    editorComment: "2026-11-11 원문 대조. 한국 공식 SKU의 상세·재고 관찰은 2026-11-09 기록 기준입니다. 한국 공식 남성 레귤러 IM8336-100·여성 IR7597-170 정가 219,000원, 남성 와이드 IH3251-001 정가 209,000원으로 SKU별 차이가 있습니다. 대표 가격은 남성 레귤러 SKU 기준입니다. 2026-11-09 확인 당시 남성 확인SKU에는 일부 사이즈 옵션이 표시됐고 여성 IR7597-170은 품절 표시였습니다. 현재 사이즈별 결제 가능 여부·재고와 여성 와이드·문자 폭코드는 재확인하지 못했습니다. 한국 공시 남성 292g(280mm)·여성 242g(250mm),드롭 10mm. DOR 소개 남성 281g(US9)·여성 243g(US8),43/33mm·10mm와 RR289g·42.3/32.7mm·9.6mm는 조건이 다릅니다. RR 개별 검체 사이즈·폭 라벨은 이번에 독립 확인하지 못했습니다. RR은 ZoomX를 TPE 기반이라고 설명하지만 제조사 세부 화학 배합은 미확인입니다. 실험실 SA·에너지 리턴은 무릎 보호·회복 촉진·반복 장거리 효능을 검증한 값이 아닙니다. DOR의 Matt(남성US10)은 길이가 맞고 보통~낮은 볼륨, 테이퍼 앞코와 패딩·카운터 압박을 언급했습니다. 눌리기보다 튕기는 체감과 부드러운 힐 전환을 느꼈으나, 개인적으로 속도를 올릴 때 둔했고 매우 긴 회차에서는 충분히 안정적이지 않았다고 평가했습니다. 이 경험을 전 러너의 최적 페이스나 30km 후 피로 감소로 바꾸지 않습니다. 한국 남성 와이드 IH3251-001은 확인했지만 여성 와이드 부재를 확정하지 않습니다. RR 내부 최광폭 94.6mm·엄지 71.1mm·높이 26.2mm는 길이와 볼륨을 전부 설명하지 못합니다. 자체 착화 후기가 아닌 원문 기반 에디터 분석입니다.",
    tags: [
      "쿠션화",
      "맥스쿠션",
      "장거리"
    ],
    specs: {
      "weight": 289,
      "drop": 9.6
    },
    biomechanics: {
      "stackHeight": {
        "heel": 42.3,
        "forefoot": 32.7
      },
      "drop": 9.6,
      "carbonPlate": false,
      "plateType": null,
      "midsoleType": "전장 ZoomX 폼"
    },
    koreanFootFit: {
      "wideOptions": true
    },
    targetUsers: {
      "recommended": [
        "전장 ZoomX의 압축·전환을 시착 비교하려는 러너",
        "남성 와이드SKU와 레귤러의 고정을 비교하려는 러너"
      ],
      "notRecommended": [
        "카운터 압박·앞코 테이퍼가 불편한 경우",
        "직접 착화에서 긴 회차의 고정이 맞지 않는 경우"
      ]
    },
    features: [
      "전장 ZoomX 폼",
      "289g · 힐/전족부 42.3/32.7mm (RunRepeat)",
      "힐/전족부 SA 147/131 · 에너지 리턴 67.1/68.8% (RunRepeat). RR은 ZoomX를 TPE 기반이라고 설명하지만 제조사 세부 화학 배합은 미확인입니다. 실험실 SA·에너지 리턴은 무릎 보호·회복 촉진·반복 장거리 효능을 검증한 값이 아닙니다.",
      "한국 남성 와이드 IH3251-001은 확인했지만 여성 와이드 부재를 확정하지 않습니다. RR 내부 최광폭 94.6mm·엄지 71.1mm·높이 26.2mm는 길이와 볼륨을 전부 설명하지 못합니다."
    ],
    priceAnalysis: {
      "msrp": 219000,
      "priceTier": "premium",
      "alternatives": [
        "hoka-bondi-9",
        "brooks-glycerin-22"
      ]
    },
    detailedSpecs: {
      "weight": "289g (RunRepeat 공시 검체 정책:남성US9). 한국 공시 남성 292g(280mm)·여성 242g(250mm),드롭 10mm. DOR 소개 남성 281g(US9)·여성 243g(US8),43/33mm·10mm와 RR289g·42.3/32.7mm·9.6mm는 조건이 다릅니다. RR 개별 검체 사이즈·폭 라벨은 이번에 독립 확인하지 못했습니다.",
      "stackHeight": "42.3/32.7mm (RunRepeat 힐/전족부 실측)",
      "drop": "9.6mm (RunRepeat 실측). 출처별 공시 조건은 무게 항목에 구분.",
      "midsole": "전장 ZoomX 폼 · 32.5 AC(Asker C) · 힐/전족부 SA 147/131 · 에너지 리턴 67.1/68.8%. RR은 ZoomX를 TPE 기반이라고 설명하지만 제조사 세부 화학 배합은 미확인입니다. 실험실 SA·에너지 리턴은 무릎 보호·회복 촉진·반복 장거리 효능을 검증한 값이 아닙니다.",
      "plate": "비플레이트 구조. 직접 시험한 RTINGS 리뷰의 Plate None 표기로 확인했습니다. RunRepeat의 구조 설명 미기재만으로 판단한 값은 아닙니다.",
      "width": "RunRepeat 내부 최광폭 94.6mm / 엄지 부위 71.1mm / 엄지 높이 26.2mm. 한국 남성 와이드 IH3251-001은 확인했지만 여성 와이드 부재를 확정하지 않습니다. RR 내부 최광폭 94.6mm·엄지 71.1mm·높이 26.2mm는 길이와 볼륨을 전부 설명하지 못합니다.",
      "durability": "검증된 공통 수명km 미확인. 짧은 착화·마모 깊이를 수명km로 환산하지 않습니다.",
      "price": "한국 공식 남성 레귤러 IM8336-100·여성 IR7597-170 정가 219,000원, 남성 와이드 IH3251-001 정가 209,000원으로 SKU별 차이가 있습니다. 대표 가격은 남성 레귤러 SKU 기준입니다. 2026-11-09 확인 당시 남성 확인SKU에는 일부 사이즈 옵션이 표시됐고 여성 IR7597-170은 품절 표시였습니다. 현재 사이즈별 결제 가능 여부·재고와 여성 와이드·문자 폭코드는 재확인하지 못했습니다."
    },
    reviews: [
      {
        "userType": "원문 기반 에디터 분석",
        "source": "editor",
        "sourceUrl": "https://runrepeat.com/nike-vomero-plus",
        "text": "289g과 SA 147/131·에너지 리턴 67.1/68.8%는 해외 실험실 검체의 값이며 기록 향상률·임상 효과가 아닙니다. RR은 ZoomX를 TPE 기반이라고 설명하지만 제조사 세부 화학 배합은 미확인입니다. 실험실 SA·에너지 리턴은 무릎 보호·회복 촉진·반복 장거리 효능을 검증한 값이 아닙니다. 한국 남성 와이드 IH3251-001은 확인했지만 여성 와이드 부재를 확정하지 않습니다. RR 내부 최광폭 94.6mm·엄지 71.1mm·높이 26.2mm는 길이와 볼륨을 전부 설명하지 못합니다."
      },
      {
        "userType": "외부 착화 의견 요약 · Doctors of Running",
        "source": "editor",
        "sourceUrl": "https://www.doctorsofrunning.com/nike-vomero-plus-review-2025/",
        "text": "DOR의 Matt(남성US10)은 길이가 맞고 보통~낮은 볼륨, 테이퍼 앞코와 패딩·카운터 압박을 언급했습니다. 눌리기보다 튕기는 체감과 부드러운 힐 전환을 느꼈으나, 개인적으로 속도를 올릴 때 둔했고 매우 긴 회차에서는 충분히 안정적이지 않았다고 평가했습니다. 이 경험을 전 러너의 최적 페이스나 30km 후 피로 감소로 바꾸지 않습니다."
      }
    ],
    similarShoes: [
      "nike-vomero-18",
      "hoka-bondi-9",
      "new-balance-1080-v14",
      "nike-vomero-premium"
    ],
    relatedPosts: [
      {
        "slug": "nike-vomero-18-vs-vomero-plus-max-cushion-2026",
        "title": "보메로 18 vs 플러스 — 실측 앞쪽 스택·한국 와이드·SKU별 가격"
      }
    ],
    purchaseLinks: [
      {
        "store": "네이버",
        "url": "https://naver.me/Faeh6rMC",
        "note": "2026-11-13 판매 페이지 확인: 보메로 플러스 IH2268-100 리버스 스우시 색상 상품입니다. 선택 사이즈·최종 가격·현재 재고와 결제 가능 여부는 판매처에서 확인하세요."
      },
      {
        "store": "쿠팡",
        "url": "https://link.coupang.com/a/g5Y1xkHLEW",
        "note": "2026-11-10 연결 상품의 모델명·선택 정보를 대조했습니다. 사이즈·폭·구성·최종 가격과 현재 재고는 판매처에서 확인하세요."
      }
    ],
    verification: {
      "checkedAt": "2026-11-11",
      "scope": "2026-11-09 한국 공식 SKU 관찰 기록과 2026-11-11 공개 원문의 수치·구조·착화 의견을 대조했습니다. 현재 재고·결제 가능 여부를 확인한 것은 아닙니다.",
      "sources": [
        {
          "label": "RTINGS 보메로 플러스 구조 시험",
          "url": "https://www.rtings.com/running-shoes/reviews/nike/vomero-plus",
          "note": "직접 시험한 모델에 Plate None을 명시합니다. RTINGS의 다른 측정값을 RunRepeat 검체 값과 섞지 않습니다."
        },
        {
          "label": "한국 공식 men · 레귤러 · IM8336-100",
          "url": "https://www.nike.com/kr/t/보메로-플러스-남성-로드-러닝화-SUmL0LYm/IM8336-100",
          "note": "한국 공식 남성 레귤러 IM8336-100·여성 IR7597-170 정가 219,000원, 남성 와이드 IH3251-001 정가 209,000원으로 SKU별 차이가 있습니다. 대표 가격은 남성 레귤러 SKU 기준입니다. 2026-11-09 확인 당시 남성 확인SKU에는 일부 사이즈 옵션이 표시됐고 여성 IR7597-170은 품절 표시였습니다. 현재 사이즈별 결제 가능 여부·재고와 여성 와이드·문자 폭코드는 재확인하지 못했습니다."
        },
        {
          "label": "한국 공식 men · 와이드 · IH3251-001",
          "url": "https://www.nike.com/kr/t/나이키-보메로-플러스-남성-로드-러닝화와이드-SUmL0LYm/IH3251-001",
          "note": "한국 공식 남성 레귤러 IM8336-100·여성 IR7597-170 정가 219,000원, 남성 와이드 IH3251-001 정가 209,000원으로 SKU별 차이가 있습니다. 대표 가격은 남성 레귤러 SKU 기준입니다. 2026-11-09 확인 당시 남성 확인SKU에는 일부 사이즈 옵션이 표시됐고 여성 IR7597-170은 품절 표시였습니다. 현재 사이즈별 결제 가능 여부·재고와 여성 와이드·문자 폭코드는 재확인하지 못했습니다."
        },
        {
          "label": "Nike 한국 공식 여성 IR7597-170",
          "url": "https://www.nike.com/kr/t/나이키-보메로-플러스-여성-로드-러닝화-6gudqavg",
          "note": "한국 공식 남성 레귤러 IM8336-100·여성 IR7597-170 정가 219,000원, 남성 와이드 IH3251-001 정가 209,000원으로 SKU별 차이가 있습니다. 대표 가격은 남성 레귤러 SKU 기준입니다. 2026-11-09 확인 당시 남성 확인SKU에는 일부 사이즈 옵션이 표시됐고 여성 IR7597-170은 품절 표시였습니다. 현재 사이즈별 결제 가능 여부·재고와 여성 와이드·문자 폭코드는 재확인하지 못했습니다."
        },
        {
          "label": "RunRepeat 보메로 플러스",
          "url": "https://runrepeat.com/nike-vomero-plus",
          "note": "공시 검체 정책:남성US9. 개별 검체SKU·폭은 미확인. 289g · 42.3/32.7mm · 드롭 9.6mm. SA 147/131 · ER 67.1/68.8%. RR은 ZoomX를 TPE 기반이라고 설명하지만 제조사 세부 화학 배합은 미확인입니다. 실험실 SA·에너지 리턴은 무릎 보호·회복 촉진·반복 장거리 효능을 검증한 값이 아닙니다."
        },
        {
          "label": "Doctors of Running 착화 리뷰",
          "url": "https://www.doctorsofrunning.com/nike-vomero-plus-review-2025/",
          "note": "한국 공시 남성 292g(280mm)·여성 242g(250mm),드롭 10mm. DOR 소개 남성 281g(US9)·여성 243g(US8),43/33mm·10mm와 RR289g·42.3/32.7mm·9.6mm는 조건이 다릅니다. RR 개별 검체 사이즈·폭 라벨은 이번에 독립 확인하지 못했습니다."
        },
        {
          "label": "RunRepeat 측정법",
          "url": "https://runrepeat.com/testing-methodology",
          "note": "내부 최광폭·엄지 너비·외부 플랫폼 폭은 다른 값입니다. AC와HA는 직접 비교하지 않습니다. 시점·측정법 버전의 차이를 구분하세요."
        }
      ],
      "limitations": [
        "질환 예방·치료 효과, 공통 최적 페이스와 수명km는 확인하지 못해 관련 등급·수명·km당 비용을 비웁니다.",
        "에디터 평점·1~10점·발볼 및 계절 적합성 분류는 실험실 단위나 임상 효과가 아닙니다.",
        "판매·재고는 확인한SKU·성별·폭·시점에만 적용합니다. 미확인을 미판매·단종·미출시로 해석하지 않습니다."
      ]
    },
    readerGuide: {
      "checkedAt": "2026-12-06",
      "fitFor": [
        {
          "title": "통통 튀는 반발과 뛰어난 충격 흡수",
          "detail": "충격 흡수는 뒤꿈치 147 SA·앞발 131 SA, 앞발 에너지 리턴은 68.8%(평균 61.5%)입니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "이지런·회복주용",
          "detail": "RunRepeat가 누구에게나 잘 맞는 쉬운 날·회복용 신발로 꼽았습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "뒤꿈치 착지에 안정감과 높은 드롭",
          "detail": "뒤꿈치 바닥 폭 99.2mm로 평균(91.1mm)보다 넓고 실측 드롭은 9.6mm입니다.",
          "refs": [
            1
          ]
        }
      ],
      "reconsider": [
        {
          "title": "무게가 신경 쓰인다",
          "detail": "289g으로 평균(261g)보다 28g 무겁습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "풀 ZoomX가 꼭 필요하지 않다",
          "detail": "가격이 높아 모든 러너에게 필요한 구성은 아니라는 평가입니다.",
          "refs": [
            1
          ]
        }
      ],
      "metrics": [
        {
          "label": "뒤꿈치 충격 흡수",
          "value": 147,
          "unit": " SA",
          "decimals": 0,
          "average": 131,
          "range": [
            100,
            170
          ],
          "note": "평균보다 많이 흡수"
        },
        {
          "label": "앞발 에너지 리턴",
          "value": 68.8,
          "unit": "%",
          "decimals": 1,
          "average": 61.5,
          "range": [
            45,
            85
          ],
          "note": "평균보다 높음"
        },
        {
          "label": "무게",
          "value": 289,
          "unit": "g",
          "decimals": 0,
          "average": 261,
          "range": [
            180,
            340
          ],
          "note": "평균보다 28g 무거움"
        },
        {
          "label": "뒤꿈치 바닥 폭",
          "value": 99.2,
          "unit": "mm",
          "decimals": 1,
          "average": 91.1,
          "range": [
            80,
            105
          ],
          "note": "평균보다 넓음"
        }
      ],
      "metricsNote": "RunRepeat가 남성 US9 한 켤레를 잰 값(측정법 2.6)입니다. 평균은 같은 시험을 거친 신발들의 값입니다.",
      "metricsRefs": [
        1
      ],
      "fitChecklist": [
        {
          "title": "발볼 양옆",
          "detail": "94.6mm로 평균(95.2mm) 수준입니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "엄지발가락 옆",
          "detail": "71.1mm로 평균(73.2mm)보다 2.1mm 좁습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "발톱 윗면",
          "detail": "앞코 높이 26.2mm로 평균(27.0mm)보다 조금 낮습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "길이",
          "detail": "RunRepeat 독자 투표 505건은 「평소 사이즈」입니다.",
          "refs": [
            1
          ]
        }
      ],
      "sources": [
        {
          "label": "RunRepeat 보메로 플러스 (측정법 2.6)",
          "url": "https://runrepeat.com/nike-vomero-plus",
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
