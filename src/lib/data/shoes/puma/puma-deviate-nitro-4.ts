import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-10. 확인 범위와 한계는 verification 참조.
export const shoe: Shoe = {
    id: "puma-deviate-nitro-4",
    slug: "puma-deviate-nitro-4",
    brand: "Puma",
    name: "디비에이트 나이트로 4",
    imageCaption: "디비에이트 나이트로 4 사진(312123-02 · PUMA White-Feather Gray)입니다. 공식 상품 사진과 대조했으며 구매할 성별·폭·색상 옵션과 구분하세요.",
    imageSource: {"title":"PUMA 공식 상품 갤러리","url":"https://kr.puma.com/kr/ko/pd/deviate-nitro-4/312123.html?dwvar_312123_color=02"},
    image: "/images/shoes/puma/deviatenitro4/side.webp",
    images: [
      "/images/shoes/puma/deviatenitro4/side.webp",
      "/images/shoes/puma/deviatenitro4/front.webp",
      "/images/shoes/puma/deviatenitro4/back.webp",
      "/images/shoes/puma/deviatenitro4/angle.webp",
      "/images/shoes/puma/deviatenitro4/top.webp"
    ],
    category: "쿠션화",
    price: 219000,
    description: "두 NITRO 층 · 카본 합성 PWRPLATE · PUMAGRIP 구조의 디비에이트 나이트로 4. RunRepeat 실험실 검체 247g·33.6/26.6mm. 한국 확인 가격 219,000원.",
    oneliner: "두 NITRO 층 · 카본 합성 PWRPLATE · PUMAGRIP · 247g (RunRepeat 실험실 검체)",
    editorComment: "2026-11-10 원문 재확인. 2026-11-10 남성 312123_27 실시간 정가 219,000원·표시판매가 122,640원을 확인했습니다.250~290은 재고없음 문구가 없고 295~325는 재고없음이 표시됐으나 실제 사이즈 선택·결제는 시험하지 않았습니다. 여성 312124_30의 175,200원 등은 캐시이며 와이드·실시간 전체 재고는 미확인입니다. 한국 250g(UK8)·38/30mm·8mm, DOR250g(남성US9)/205g(여성US8)·38/30mm·8mm, RR247g·33.6/26.6mm·7mm입니다. 한국 여성 페이지도 같은 250g UK8 문구를 반복해 여성US8검체로 읽지 않습니다. 주폼 33.2AC는 아래쪽이며 보조 19.9AC의 정확 위치는 미확인입니다. 갑피·힐패딩 각 1/5와 아웃솔마모 0.6mm는 부위별 시험입니다.800km·km당 274원·다른신발 640km연구 전용·한국와이드 보장을 철회합니다. DOR David(남성US9.5)는 정사이즈·낮은 볼륨, 약간 여유 있는 전족과 로고의 외측 압박을 적었지만 힐 슬립은 없었습니다. Andrea(여성US9.5)는 전족 공간은 좋고 좁은 중족의 걸침도 불편하지 않았으나 유연한 중족에서 매우 단단한 전족으로 넘어가는 전환이 맞지 않았고 강도를 높일수록 불편했습니다. David가 선호한 반응을 모두의 경험으로 합치지 않습니다. RR 내부 최광폭 93.8mm·엄지 70.6mm·높이 26.1mm입니다. 2026-12-07 한국 공식몰에 와이드 상품(312901, 정가 219,000원·할인 89,000원)이 있었고, 공식 설명은 일반 제품보다 넓은 토박스와 인스텝입니다. 와이드 치수는 실측되지 않았으니 개인의 길이·발등·힐 고정을 따로 확인합니다. 자체 착화 후기가 아닌 원문 기반 에디터 분석입니다.",
    tags: [
      "슈퍼트레이너",
      "PWRPLATE",
      "업템포 러닝",
      "듀얼폼"
    ],
    specs: {
      "weight": 247,
      "drop": 7
    },
    biomechanics: {
      "stackHeight": {
        "heel": 33.6,
        "forefoot": 26.6
      },
      "drop": 7,
      "carbonPlate": true,
      "plateType": "Carbon composite PWRPLATE",
      "midsoleType": "두 NITRO 층 · 카본 합성 PWRPLATE · PUMAGRIP"
    },
    koreanFootFit: { wideOptions: true },
    targetUsers: {
      "recommended": [
        "실제 규격에서 어퍼 압박·로커 전환을 비교하려는 러너",
        "공시와 실측의 검체 조건을 나누어 확인하려는 러너"
      ],
      "notRecommended": [
        "시착에서 발등 압박·힐 슬립·전환 불편이 지속되는 경우",
        "광고 수명이나 한 위치 너비로 개인 적합을 보장받으려는 경우"
      ]
    },
    features: [
      "두 NITRO 층 · 카본 합성 PWRPLATE · PUMAGRIP",
      "247g · 33.6/26.6mm · 드롭 7mm (RunRepeat 실험실 검체)",
      "카본 합성 PWRPLATE. RR의 상부 순수PEBA·하부PEBA/EVA 설명과 공식의 두 NITRO 폼을 구분합니다.",
      "RR 내부 최광폭 93.8mm·엄지 70.6mm·높이 26.1mm입니다. 2026-12-07 한국 공식몰에 와이드 상품(312901, 정가 219,000원·할인 89,000원)이 있었고, 공식 설명은 일반 제품보다 넓은 토박스와 인스텝입니다. 와이드 치수는 실측되지 않았으니 개인의 길이·발등·힐 고정을 따로 확인합니다."
    ],
    priceAnalysis: {
      "msrp": 219000,
      "priceTier": "high",
      "alternatives": [
        "saucony-endorphin-speed-5",
        "asics-sonicblast",
        "nike-zoom-fly-6"
      ]
    },
    reviews: [
      {
        "userType": "원문 기반 에디터 분석",
        "source": "editor",
        "sourceUrl": "https://runrepeat.com/puma-deviate-nitro-4",
        "text": "한국 250g(UK8)·38/30mm·8mm, DOR250g(남성US9)/205g(여성US8)·38/30mm·8mm, RR247g·33.6/26.6mm·7mm입니다. 한국 여성 페이지도 같은 250g UK8 문구를 반복해 여성US8검체로 읽지 않습니다. 주폼 33.2AC는 아래쪽이며 보조 19.9AC의 정확 위치는 미확인입니다. 갑피·힐패딩 각 1/5와 아웃솔마모 0.6mm는 부위별 시험입니다.800km·km당 274원·다른신발 640km연구 전용·한국와이드 보장을 철회합니다."
      },
      {
        "userType": "외부 착화 의견 요약 · Doctors of Running",
        "source": "editor",
        "sourceUrl": "https://www.doctorsofrunning.com/puma-deviate-nitro-4-review-2026/",
        "text": "DOR David(남성US9.5)는 정사이즈·낮은 볼륨, 약간 여유 있는 전족과 로고의 외측 압박을 적었지만 힐 슬립은 없었습니다. Andrea(여성US9.5)는 전족 공간은 좋고 좁은 중족의 걸침도 불편하지 않았으나 유연한 중족에서 매우 단단한 전족으로 넘어가는 전환이 맞지 않았고 강도를 높일수록 불편했습니다. David가 선호한 반응을 모두의 경험으로 합치지 않습니다."
      }
    ],
    detailedSpecs: {
      "weight": "247g (RunRepeat 실험실 검체). 한국 250g(UK8)·38/30mm·8mm, DOR250g(남성US9)/205g(여성US8)·38/30mm·8mm, RR247g·33.6/26.6mm·7mm입니다. 한국 여성 페이지도 같은 250g UK8 문구를 반복해 여성US8검체로 읽지 않습니다.",
      "stackHeight": "33.6/26.6mm (RunRepeat 실험실 검체, 힐/전족부). 출처별 다른 공시는 무게 항목 참조.",
      "drop": "7mm (RunRepeat 실험실 검체). 한국 250g(UK8)·38/30mm·8mm, DOR250g(남성US9)/205g(여성US8)·38/30mm·8mm, RR247g·33.6/26.6mm·7mm입니다. 한국 여성 페이지도 같은 250g UK8 문구를 반복해 여성US8검체로 읽지 않습니다.",
      "midsole": "두 NITRO 층 · 카본 합성 PWRPLATE · PUMAGRIP. 주폼 33.2AC·보조 19.9AC, 힐/전족부 SA 130/102·에너지 리턴 58.1/70%. 주폼 33.2AC는 아래쪽이며 보조 19.9AC의 정확 위치는 미확인입니다. 갑피·힐패딩 각 1/5와 아웃솔마모 0.6mm는 부위별 시험입니다.800km·km당 274원·다른신발 640km연구 전용·한국와이드 보장을 철회합니다.",
      "plate": "카본 합성 PWRPLATE. RR의 상부 순수PEBA·하부PEBA/EVA 설명과 공식의 두 NITRO 폼을 구분합니다.",
      "width": "RR 내부 최광폭 93.8mm·엄지 부위 70.6mm·높이 26.1mm. RR 내부 최광폭 93.8mm·엄지 70.6mm·높이 26.1mm입니다. 2026-12-07 한국 공식몰에 와이드 상품(312901, 정가 219,000원·할인 89,000원)이 있었고, 공식 설명은 일반 제품보다 넓은 토박스와 인스텝입니다. 와이드 치수는 실측되지 않았으니 개인의 길이·발등·힐 고정을 따로 확인합니다.",
      "durability": "검증된 공통 수명 km 미확인. 국소 마모·짧은 착화 후기를 주행 수명으로 환산하지 않습니다.",
      "price": "2026-11-10 남성 312123_27 실시간 정가 219,000원·표시판매가 122,640원을 확인했습니다.250~290은 재고없음 문구가 없고 295~325는 재고없음이 표시됐으나 실제 사이즈 선택·결제는 시험하지 않았습니다. 여성 312124_30의 175,200원 등은 캐시이며 와이드·실시간 전체 재고는 미확인입니다."
    },
    similarShoes: [
      "saucony-endorphin-speed-5",
      "asics-sonicblast",
      "nike-zoom-fly-6",
      "hoka-mach-x-3"
    ],
    relatedPosts: [
      {
        "slug": "running-shoe-plate-guide-2026",
        "title": "러닝화 플레이트 읽는 법 — 판·로드·소재·최신 대회 규정"
      }
    ],
    purchaseLinks: [
      {
        "store": "네이버",
        "url": "https://naver.me/F93JaTgb",
        "note": "2026-11-13 판매 페이지 확인: 남성 디비에이트 나이트로 4 31212304 구매대행 상품입니다. 선택 사이즈·최종 가격·현재 재고와 결제 가능 여부는 판매처에서 확인하세요."
      },
      {
        "store": "쿠팡",
        "url": "https://link.coupang.com/a/g5Y85HRpvw",
        "note": "2026-11-11 판매처가 와이드·312901-03으로 표기한 상품입니다. 품절 임박은 품절 확인이 아닙니다. 최종 옵션·현재 판매 상태·가격은 판매처에서 확인하세요."
      }
    ],
    verification: {
      "checkedAt": "2026-11-10",
      "scope": "한국 상품 조건, 해외 실험실·제조사 공시와 외부 착화 의견의 확인 범위를 구분했습니다. 제품 전체 검증 완료 표지가 아닙니다.",
      "sources": [
        {
          "label": "한국 공식 캐시 312123_27 · men: KR male running category plus non-Wns product",
          "url": "https://kr.puma.com/kr/ko/pd/%EB%94%94%EB%B9%84%EC%97%90%EC%9D%B4%ED%8A%B8-%EB%82%98%EC%9D%B4%ED%8A%B8%EB%A1%9C-4-%3Cbr%3Edeviate-nitro-4/312123.html?dwvar_312123_color=27&dwvar_312123_size=0240",
          "note": "219000원 정가·219000원 캐시 판매가. 3 weeks ago relative label; 현재 폭·재고 미확인."
        },
        {
          "label": "한국 공식 캐시 312123_30 · men",
          "url": "https://kr.puma.com/kr/ko/pd/%EB%94%94%EB%B9%84%EC%97%90%EC%9D%B4%ED%8A%B8-%EB%82%98%EC%9D%B4%ED%8A%B8%EB%A1%9C-4-%3Cbr%3Edeviate-nitro-4/312123.html?dwvar_312123_color=30&dwvar_312123_size=0220",
          "note": "219000원 정가·122640원 캐시 판매가. 3 days ago relative label; 현재 폭·재고 미확인."
        },
        {
          "label": "한국 공식 캐시 312124_30 · women",
          "url": "https://kr.puma.com/kr/ko/pd/%EB%94%94%EB%B9%84%EC%97%90%EC%9D%B4%ED%8A%B8-%EB%82%98%EC%9D%B4%ED%8A%B8%EB%A1%9C-4-%EC%9A%B0%EB%A8%BC%EC%8A%A4-%3Cbr%3Edeviate-nitro-4-wns/312124.html?dwvar_312124_color=30",
          "note": "219000원 정가·175200원 캐시 판매가. 2 months ago relative label; 현재 폭·재고 미확인."
        },
        {
          "label": "한국 공식 남성 실시간 확인",
          "url": "https://kr.puma.com/kr/ko/pd/%EB%94%94%EB%B9%84%EC%97%90%EC%9D%B4%ED%8A%B8-%EB%82%98%EC%9D%B4%ED%8A%B8%EB%A1%9C-4-%3Cbr%3Edeviate-nitro-4/312123.html?dwvar_312123_color=27",
          "note": "312123_27 정가 219,000·표시 122,640원. 사이즈별 문구만 관찰, 선택·결제 미시험."
        },
        {
          "label": "RunRepeat 동세대 실험실 원문",
          "url": "https://runrepeat.com/puma-deviate-nitro-4",
          "note": "공시 일반 검체 정책은 남성 US9. 실제 검체 라벨·폭 미확인. 247g·33.6/26.6mm·7mm. 주폼 33.2AC는 아래쪽이며 보조 19.9AC의 정확 위치는 미확인입니다. 갑피·힐패딩 각 1/5와 아웃솔마모 0.6mm는 부위별 시험입니다.800km·km당 274원·다른신발 640km연구 전용·한국와이드 보장을 철회합니다."
        },
        {
          "label": "Doctors of Running 동세대 원문",
          "url": "https://www.doctorsofrunning.com/puma-deviate-nitro-4-review-2026/",
          "note": "한국 250g(UK8)·38/30mm·8mm, DOR250g(남성US9)/205g(여성US8)·38/30mm·8mm, RR247g·33.6/26.6mm·7mm입니다. 한국 여성 페이지도 같은 250g UK8 문구를 반복해 여성US8검체로 읽지 않습니다."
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
    readerGuide: {
      "checkedAt": "2026-12-06",
      "fitFor": [
        {
          "title": "민첩한 카본 슈퍼 트레이너",
          "detail": "RunRepeat가 스택이 높지 않은 민첩한 슈퍼 트레이너를 원하는 미드풋·포어풋 착지 러너에게 꼽았습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "데일리와 빠른 훈련을 카본화 한 켤레로",
          "detail": "앞발 에너지 리턴 70.0%로 평균(61.5%)보다 높습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "오래 쓸 훈련용 푸마 슈퍼슈즈",
          "detail": "밑창 마모 시험에서 패인 깊이가 0.6mm로 평균(1.1mm)보다 얕았습니다.",
          "refs": [
            1
          ]
        }
      ],
      "reconsider": [
        {
          "title": "잘 휘는 신발을 좋아한다",
          "detail": "카본 판 때문에 굽히는 힘이 22.7N으로 평균(15.6N)보다 크게 뻣뻣합니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "장거리 쿠션을 원한다",
          "detail": "요즘 맥스 스택 슈퍼 트레이너보다 장거리 쿠션이 조금 부족하다는 평가입니다. 뒤꿈치 충격 흡수는 130 SA(평균 131 SA)입니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "엄지 옆이 눌린다",
          "detail": "엄지 부위 폭 70.6mm로 평균(73.2mm)보다 좁습니다.",
          "refs": [
            1
          ]
        }
      ],
      "metrics": [
        {
          "label": "앞발 에너지 리턴",
          "value": 70.0,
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
          "label": "신발을 굽히는 힘",
          "value": 22.7,
          "unit": "N",
          "decimals": 1,
          "average": 15.6,
          "range": [
            5,
            30
          ],
          "note": "카본 판으로 평균보다 뻣뻣함"
        },
        {
          "label": "뒤꿈치 충격 흡수",
          "value": 130,
          "unit": " SA",
          "decimals": 0,
          "average": 131,
          "range": [
            100,
            170
          ],
          "note": "평균 수준"
        },
        {
          "label": "젖은 노면 접지",
          "value": 0.77,
          "unit": "",
          "decimals": 2,
          "average": 0.54,
          "range": [
            0.3,
            1.0
          ],
          "note": "평균보다 높음"
        }
      ],
      "metricsNote": "RunRepeat가 남성 US9 한 켤레를 잰 값(측정법 2.6)입니다. 평균은 같은 시험을 거친 신발들의 값입니다.",
      "metricsRefs": [
        1
      ],
      "fitChecklist": [
        {
          "title": "발볼 양옆",
          "detail": "93.8mm로 평균(95.2mm)보다 1.4mm 좁습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "엄지발가락 옆",
          "detail": "70.6mm로 평균(73.2mm)보다 2.6mm 좁습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "발톱 윗면",
          "detail": "앞코 높이 26.1mm로 평균(27.0mm)보다 조금 낮습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "길이",
          "detail": "RunRepeat 독자 투표 45건은 「평소 사이즈」입니다.",
          "refs": [
            1
          ]
        }
      ],
      "fitNote": {
        "text": "발볼이 넓다면 와이드 상품(312901)도 신어 보세요. 12월 7일 한국 공식몰에 정가 219,000원·할인 89,000원으로 있었고, 공식 설명은 일반 제품보다 넓은 토박스와 인스텝입니다. 위 치수는 일반 폭을 잰 값입니다.",
        "refs": [
          3
        ]
      },
      "sources": [
        {
          "label": "RunRepeat 디비에이트 나이트로 4 (측정법 2.6)",
          "url": "https://runrepeat.com/puma-deviate-nitro-4",
          "note": "소매 제휴 수익 공개"
        },
        {
          "label": "RunRepeat 측정법",
          "url": "https://runrepeat.com/testing-methodology"
        },
        {
          "label": "푸마 한국 공식몰 · 디비에이트 나이트로 4 와이드 (2026-12-07)",
          "url": "https://kr.puma.com/kr/ko/pd/%EB%94%94%EB%B9%84%EC%97%90%EC%9D%B4%ED%8A%B8-%EB%82%98%EC%9D%B4%ED%8A%B8%EB%A1%9C-4-%EC%99%80%EC%9D%B4%EB%93%9C-%3Cbr%3Edeviate-nitro-4-wide/312901.html"
        }
      ],
      "limitations": [
        "실측은 시험한 한 켤레의 값이라 다른 사이즈·성별·폭에 그대로 적용되지 않습니다.",
        "RunRepeat·DOR의 평가 문장은 해외 리뷰어의 판단이며, 수명 km와 부상 예방 효과는 확인된 자료가 없어 적지 않았습니다.",
        "한국 가격·구매처는 상단 가격 표기와 아래 구매처 기준이며 확인일이 다를 수 있습니다."
      ]
    },
  };
