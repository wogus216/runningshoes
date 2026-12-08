import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-09. 확인 범위와 한계는 verification 참조.
export const shoe: Shoe = {
    id: "mizuno-hyperwarp-pro",
    slug: "mizuno-hyperwarp-pro",
    brand: "Mizuno",
    name: "하이퍼워프 프로",
    imageCaption: "하이퍼워프 프로 사진(J1GC267201 · White/Lightning Yellow/Hyper Blue)입니다. 공식 상품 사진과 대조했으며 구매할 성별·폭·색상 옵션과 구분하세요.",
    imageSource: {"title":"Mizuno 공식 상품 갤러리","url":"https://emea.mizuno.com/eu/en/hyperwarp-pro/J1GC267201.html"},
    image: "/images/shoes/mizuno/hyperwarppro/side.webp",
    images: [
      "/images/shoes/mizuno/hyperwarppro/side.webp",
      "/images/shoes/mizuno/hyperwarppro/top.webp",
      "/images/shoes/mizuno/hyperwarppro/outsole.webp",
      "/images/shoes/mizuno/hyperwarppro/front.webp",
      "/images/shoes/mizuno/hyperwarppro/back.webp",
    ],
    category: "레이싱",
    price: 249000,
    description: "ENERZY XP · 카본 혼합 나일론 판재(DOR) 구조의 하이퍼워프 프로. 한국 제조사 공시·270mm 한쪽 (독립 실측 아님) 200g·39/33.5mm. 한국 확인 가격 249,000원.",
    oneliner: "ENERZY XP · 카본 혼합 나일론 판재(DOR) · 200g (한국 제조사 공시·270mm 한쪽 (독립 실측 아님))",
    editorComment: "2026-11-09 원문 재확인. 한국 확인 두 상품은 보통(2E), 정가 249,000원·확인시 판매 199,200원입니다. J1GC268999: 250/255/260/265/270/275/280/285mm 선택 가능; J1GC267281: 250/255/260/265/270/275/280/285/290mm 선택 가능. 같은 SKU가 MEN/WOMEN 목록에 함께 보이나 상품 자체 성별 명시는 미확인이라 남녀 전용·공용을 확정하지 않습니다. 다른 한국 4E 상품도 미확인입니다. 한국 공시는 270mm 한쪽 약 200g·39/33.5mm·5.5mm입니다. 독립 랩 실측이 아니며 상세 이미지의 제조년월은 출시일이 아닙니다. DOR 소개는 남성 US9/여성 US10.5 201g·39/33.5mm·5.5mm입니다. 한국 270mm 한쪽 약 200g과 DOR 남성 US9/여성 US10.5 소개 201g은 다른 조건입니다. DOR는 ENERZY XP를 supercritical TPEE로 설명합니다. 이를 모든 PEBA보다 안정적이라고 단정하지 않습니다. RR 정확모델 파이프라인은 Will be tested이며 RunRepeat 랩 수치·400km 수명·108mm 발볼 임계값은 미확인으로 제거했습니다. DOR Matt(남성 US10)은 약간 짧고 낮은 볼륨·혀 뭉침·끈 압박·측면 움직임을 느꼈습니다. 외측 플레어·판재 연장에 의한 힐·중족의 거친 전환과 안쪽 밀림은 불편했다고 적었습니다. Andrea는 평소 여성 US9.5에서 US10으로 올린 뒤 폭·볼륨·고정이 편했고 같은 플레어가 자신의 외측 중족 착지에 잘 맞았다고 적었습니다. 서로 반대인 체감을 평균내어 발목 불안정 러너에게 추천하지 않습니다. 정확한 동세대 RR의 내부 최광폭·엄지 너비·높이는 미확인입니다. 한국 기본 2E를 독립 검체 치수나 모든 넓은 발의 적합성으로 바꾸지 않습니다. 자체 착화 후기가 아닌 원문 기반 에디터 분석입니다.",
    tags: [
      "레이싱",
      "슈퍼트레이너",
      "카본 혼합 나일론(DOR)",
      "겸용"
    ],
    specs: {
      "weight": 200,
      "drop": 5.5
    },
    biomechanics: {
      "stackHeight": {
        "heel": 39,
        "forefoot": 33.5
      },
      "drop": 5.5,
      "carbonPlate": true,
      "plateType": "carbon-infused nylon (DOR); not pure carbon fiber",
      "midsoleType": "ENERZY XP · 카본 혼합 나일론 판재(DOR)"
    },
    koreanFootFit: {},
    targetUsers: {
      "recommended": [
        "실제 2E 상품의 앞코·발등·힐 고정을 시착 비교하려는 러너",
        "낮은 로커·판재 전환이 자신의 주행에 맞는지 확인하려는 러너"
      ],
      "notRecommended": [
        "직접 착화에서 앞코 압박·전환 불편이 생기는 경우",
        "다른 세대·다른 모델 실측이 혼용된 매물"
      ]
    },
    features: [
      "ENERZY XP · 카본 혼합 나일론 판재(DOR)",
      "200g · 39/33.5mm · 드롭 5.5mm (한국 제조사 공시·270mm 한쪽 (독립 실측 아님))",
      "한국 공식 명칭은 Mizuno Wave, DOR는 carbon-infused nylon plate입니다. 순수 카본 섬유와 구분하고 함량·정확 조성은 미확인으로 둡니다.",
      "정확한 동세대 RR의 내부 최광폭·엄지 너비·높이는 미확인입니다. 한국 기본 2E를 독립 검체 치수나 모든 넓은 발의 적합성으로 바꾸지 않습니다."
    ],
    priceAnalysis: {
      "msrp": 249000,
      "priceTier": "super-premium",
      "alternatives": [
        "hoka-mach-x-3",
        "asics-superblast-2",
        "saucony-endorphin-trainer"
      ]
    },
    detailedSpecs: {
      "weight": "200g (한국 제조사 공시·270mm 한쪽 (독립 실측 아님)). 한국 공시는 270mm 한쪽 약 200g·39/33.5mm·5.5mm입니다. 독립 랩 실측이 아니며 상세 이미지의 제조년월은 출시일이 아닙니다. DOR 소개는 남성 US9/여성 US10.5 201g·39/33.5mm·5.5mm입니다.",
      "stackHeight": "39/33.5mm (한국 제조사 공시·270mm 한쪽 (독립 실측 아님), 힐/전족부). 출처별 다른 공시는 무게 항목 참조.",
      "drop": "5.5mm (한국 제조사 공시·270mm 한쪽 (독립 실측 아님)). 한국 공시는 270mm 한쪽 약 200g·39/33.5mm·5.5mm입니다. 독립 랩 실측이 아니며 상세 이미지의 제조년월은 출시일이 아닙니다. DOR 소개는 남성 US9/여성 US10.5 201g·39/33.5mm·5.5mm입니다.",
      "midsole": "ENERZY XP · 카본 혼합 나일론 판재(DOR). RunRepeat 방식의 SA·AC/HA 실측은 없습니다. RTINGS 실측(에너지 리턴·충격 흡수량)은 위 「실험실 수치」에 따로 적었습니다. 한국 270mm 한쪽 약 200g과 DOR 남성 US9/여성 US10.5 소개 201g은 다른 조건입니다. DOR는 ENERZY XP를 supercritical TPEE로 설명합니다. 이를 모든 PEBA보다 안정적이라고 단정하지 않습니다. RR 정확모델 파이프라인은 Will be tested이며 RunRepeat 랩 수치·400km 수명·108mm 발볼 임계값은 미확인으로 제거했습니다.",
      "plate": "한국 공식 명칭은 Mizuno Wave, DOR는 carbon-infused nylon plate입니다. 순수 카본 섬유와 구분하고 함량·정확 조성은 미확인으로 둡니다.",
      "width": "RunRepeat 내부 치수는 없습니다. RTINGS 내부 형상 측정은 위 「매장에서 확인할 곳」에 적었습니다. 정확한 동세대 RR의 내부 최광폭·엄지 너비·높이는 미확인입니다. 한국 기본 2E를 독립 검체 치수나 모든 넓은 발의 적합성으로 바꾸지 않습니다.",
      "durability": "검증된 공통 수명 km 미확인. 국소 마모·짧은 착화 후기를 주행 수명으로 환산하지 않습니다.",
      "price": "한국 확인 두 상품은 보통(2E), 정가 249,000원·확인시 판매 199,200원입니다. J1GC268999: 250/255/260/265/270/275/280/285mm 선택 가능; J1GC267281: 250/255/260/265/270/275/280/285/290mm 선택 가능. 같은 SKU가 MEN/WOMEN 목록에 함께 보이나 상품 자체 성별 명시는 미확인이라 남녀 전용·공용을 확정하지 않습니다. 다른 한국 4E 상품도 미확인입니다."
    },
    reviews: [
      {
        "userType": "원문 기반 에디터 분석",
        "source": "editor",
        "sourceUrl": "https://www.doctorsofrunning.com/mizuno-hyperwarp-pro-review-2026/",
        "text": "한국 공시는 270mm 한쪽 약 200g·39/33.5mm·5.5mm입니다. 독립 랩 실측이 아니며 상세 이미지의 제조년월은 출시일이 아닙니다. DOR 소개는 남성 US9/여성 US10.5 201g·39/33.5mm·5.5mm입니다. 한국 270mm 한쪽 약 200g과 DOR 남성 US9/여성 US10.5 소개 201g은 다른 조건입니다. DOR는 ENERZY XP를 supercritical TPEE로 설명합니다. 이를 모든 PEBA보다 안정적이라고 단정하지 않습니다. RR 정확모델 파이프라인은 Will be tested이며 RunRepeat 랩 수치·400km 수명·108mm 발볼 임계값은 미확인으로 제거했습니다."
      },
      {
        "userType": "외부 착화 의견 요약 · Doctors of Running",
        "source": "editor",
        "sourceUrl": "https://www.doctorsofrunning.com/mizuno-hyperwarp-pro-review-2026/",
        "text": "DOR Matt(남성 US10)은 약간 짧고 낮은 볼륨·혀 뭉침·끈 압박·측면 움직임을 느꼈습니다. 외측 플레어·판재 연장에 의한 힐·중족의 거친 전환과 안쪽 밀림은 불편했다고 적었습니다. Andrea는 평소 여성 US9.5에서 US10으로 올린 뒤 폭·볼륨·고정이 편했고 같은 플레어가 자신의 외측 중족 착지에 잘 맞았다고 적었습니다. 서로 반대인 체감을 평균내어 발목 불안정 러너에게 추천하지 않습니다."
      }
    ],
    similarShoes: [
      "hoka-mach-x-3",
      "asics-superblast-2",
      "saucony-endorphin-trainer",
      "mizuno-hyperwarp-elite"
    ],
    relatedPosts: [
      {
        "slug": "running-shoe-plate-guide-2026",
        "title": "러닝화 플레이트 읽는 법 — 판·로드·소재·최신 대회 규정"
      }
    ],
    purchaseLinks: [],
    verification: {
      "checkedAt": "2026-11-09",
      "scope": "한국 상품 조건, 해외 실험실·제조사 공시와 외부 착화 의견의 확인 범위를 구분했습니다. 제품 전체 검증 완료 표지가 아닙니다.",
      "sources": [
        {
          "label": "한국 J1GC268999 · 보통 2E",
          "url": "https://kor.mizuno.com/product/detail.html?product_no=12337&cate_no=803&display_group=1&mall=sports",
          "note": "정가·표시 할인은 확인 상품 범위. 실제 재고는 변동 가능."
        },
        {
          "label": "J1GC268999 공식 상세 이미지",
          "url": "https://kor.mizuno.com/web/product/26aw_detail_page/J1GC268999-D.jpg",
          "note": "270mm 한쪽 무게·굽높이·offset·2E 확인. 제조년월은 출시일 아님."
        },
        {
          "label": "한국 J1GC267281 · 보통 2E",
          "url": "https://kor.mizuno.com/product/detail.html?product_no=12099&cate_no=803&display_group=1&mall=sports",
          "note": "정가·표시 할인은 확인 상품 범위. 실제 재고는 변동 가능."
        },
        {
          "label": "J1GC267281 공식 상세 이미지",
          "url": "https://cafe24img.poxo.com/mizunokorea/web/product/26aw_detail_page/J1GC267281-D.jpg",
          "note": "270mm 한쪽 무게·굽높이·offset·2E 확인. 제조년월은 출시일 아님."
        },
        {
          "label": "RunRepeat 자체 검색 확인 범위",
          "url": "https://runrepeat.com/search?q=Hyperwarp",
          "note": "동세대 정확모델 랩 미확보. 후속 Elite2/Pure2를 전용하지 않음."
        },
        {
          "label": "RunRepeat 정확 모델 테스트 계획 확인 범위",
          "url": "https://runrepeat.com/shoe-pipeline",
          "note": "Pro=Will be tested. Elite2/Pure2는 초대와 별개 모델."
        },
        {
          "label": "Doctors of Running 동세대 원문",
          "url": "https://www.doctorsofrunning.com/mizuno-hyperwarp-pro-review-2026/",
          "note": "한국 공시는 270mm 한쪽 약 200g·39/33.5mm·5.5mm입니다. 독립 랩 실측이 아니며 상세 이미지의 제조년월은 출시일이 아닙니다. DOR 소개는 남성 US9/여성 US10.5 201g·39/33.5mm·5.5mm입니다."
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
        "동세대 독립 실험실 자료 미확인. 제조사 공시와 DOR 소개를 독립 실측으로 표시하지 않음.",
        "2026-11-11 쿠팡 연결 점검: 판매처의 실제 상품 없음 안내를 확인해 해당 연결을 제외했습니다. 모델 전체의 단종·전국 재고 상태를 뜻하지 않습니다."
      ]
    },
    readerGuide: {
      "checkedAt": "2026-12-07",
      "fitFor": [
        {
          "title": "마라톤 레이스에서 안정감을 원한다",
          "detail": "RTINGS는 장거리 레이스용 안정 지향 슈퍼슈즈로, 엘리트보다 덜 공격적이고 더 단단하고 예측 가능한 주행이라고 평가했습니다. 바깥 밑창 앞쪽 폭이 114mm로 엘리트(108mm)·퓨어(110mm)보다 넓습니다.",
          "refs": [
            1
          ]
        },
        {
          "title": "뒤꿈치 쿠션이 넉넉해야 한다",
          "detail": "RTINGS가 장점으로 꼽은 부분입니다. 실측 뒤꿈치 높이 39.4mm로 세 모델 중 가장 높고, Running Warehouse가 공개한 Heeluxe 뒤꿈치 충격 흡수도 83~86%로 엘리트(80~82%)보다 높은 구간입니다.",
          "refs": [
            1,
            8
          ]
        },
        {
          "title": "대회와 빠른 훈련을 한 켤레로",
          "detail": "DOR은 슈퍼 트레이너로 분류했고, Runner's World는 레이스화보다 퍼포먼스 트레이너에 더 맞는다고 했습니다.",
          "refs": [
            6,
            7
          ]
        }
      ],
      "reconsider": [
        {
          "title": "통통 튀는 반발을 원한다",
          "detail": "TPEE 계열 이중 미드솔에, 판은 순수 카본이 아닌 나일론 계열 웨이브 판입니다. RTINGS는 엘리트의 추진감 일부를 차분함과 맞바꿨다고 했고, Running Warehouse가 공개한 Heeluxe 에너지 리턴도 67~69%로 엘리트(80~82%)보다 낮은 구간입니다.",
          "refs": [
            1,
            5,
            8
          ]
        },
        {
          "title": "길이나 발가락 위 공간이 빠듯하면 불편하다",
          "detail": "RTINGS는 짧게 나오고 앞코 높이가 낮다고 했고(정사이즈 기준보다 3.9mm 낮음), DOR 리뷰어 두 명 모두 반 치수 짧다고 했습니다.",
          "refs": [
            1,
            6
          ]
        },
        {
          "title": "바깥쪽으로 넓게 퍼진 밑창이 낯설다",
          "detail": "DOR 리뷰어 의견이 갈렸습니다. Matt는 바깥쪽 밑창 퍼짐과 짧은 길이 때문에 매우 불편했고 뒤꿈치 쪽 전환이 투박하다고 했지만, Andrea는 같은 구조가 자신의 주법에 잘 맞았다고 했습니다.",
          "refs": [
            6
          ]
        }
      ],
      "metrics": [
        {
          "label": "무게",
          "value": 198.7,
          "unit": "g",
          "decimals": 1,
          "range": [
            120,
            260
          ],
          "note": "같은 시험에서 엘리트 167.0g · 퓨어 139.1g"
        },
        {
          "label": "뒤꿈치 높이",
          "value": 39.4,
          "unit": "mm",
          "decimals": 1,
          "range": [
            25,
            45
          ],
          "note": "앞발 32.7mm · 드롭 6.7mm"
        },
        {
          "label": "앞발 에너지 리턴",
          "value": 80.9,
          "unit": "%",
          "decimals": 1,
          "range": [
            60,
            90
          ],
          "note": "같은 시험에서 엘리트 82.0% · 퓨어 84.3%"
        },
        {
          "label": "뒤꿈치 충격 흡수량 (1100N)",
          "value": 10.31,
          "unit": " J",
          "decimals": 2,
          "range": [
            5,
            15
          ],
          "note": "같은 시험에서 엘리트 9.13J · 퓨어 8.76J (클수록 많이 흡수)"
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
            "listed": "약 200g",
            "measured": "198.7g"
          },
          {
            "label": "뒤꿈치 높이",
            "listed": "39.0mm",
            "measured": "39.4mm"
          },
          {
            "label": "앞발 높이",
            "listed": "33.5mm",
            "measured": "32.7mm"
          },
          {
            "label": "드롭",
            "listed": "5.5mm",
            "measured": "6.7mm"
          }
        ],
        "note": "공시는 한국·일본 공식의 270mm 한쪽 기준, 실측은 RTINGS가 잰 남성 US 9 한 켤레입니다. 미국 공식도 Size 9 기준 7.05oz(약 200g)·같은 높이로 적었습니다. 앞발이 공시보다 0.8mm 낮게 재여 드롭이 1.2mm 큽니다. Running Warehouse(인솔 위까지, 뒤꿈치 중앙)는 46mm, Runner's World는 46.5mm로 재 RTINGS보다 약 7mm 높았고, Running Warehouse는 뒤꿈치 경사 덕분에 World Athletics 기준으로는 40mm 이내라고 덧붙였습니다. 공시와 실측을 평균내지 않습니다."
      },
      "fitChecklist": [
        {
          "title": "길이",
          "detail": "RTINGS와 DOR 모두 짧게 나온다고 했습니다(DOR 리뷰어 Matt는 남성 US 10, Andrea는 여성 US 9.5가 평소 사이즈). 평소 사이즈와 5mm 큰 사이즈를 함께 신어 보세요.",
          "refs": [
            1,
            6
          ]
        },
        {
          "title": "발 중간(아치)",
          "detail": "RTINGS 측정에서 아치 폭이 정사이즈 기준보다 9.6mm 좁았고, 아치 부분이 조일 수 있다고 했습니다. Running Warehouse(Heeluxe SmartLast 측정)도 중족부를 「좁음」으로 분류했습니다.",
          "refs": [
            1,
            8
          ]
        },
        {
          "title": "앞볼·발가락 옆",
          "detail": "RTINGS 측정에서 앞볼 폭은 기준보다 3.9mm 좁지만 발가락 쪽은 0.4mm 차이로, 발가락이 옆으로 펼 공간은 충분하다는 평가입니다. Running Warehouse는 앞코를 「약간 좁음」으로 분류했습니다.",
          "refs": [
            1,
            8
          ]
        },
        {
          "title": "발톱 윗면",
          "detail": "RTINGS 측정에서 앞코 높이가 기준보다 3.9mm 낮아 위쪽 공간이 적다는 평가입니다.",
          "refs": [
            1
          ]
        }
      ],
      "fitNote": {
        "text": "미즈노 일본 공식 표기상 인솔은 떼어낼 수 없고, 폭은 2E 상당(보통)입니다.",
        "refs": [
          4
        ]
      },
      "sources": [
        {
          "label": "RTINGS 하이퍼워프 프로 (시험법 v0.12)",
          "url": "https://www.rtings.com/running-shoes/reviews/mizuno/hyperwarp-pro-carbon-fiber",
          "note": "자비 구입 · 제휴 수익 고지"
        },
        {
          "label": "RTINGS 러닝화 시험 방법",
          "url": "https://www.rtings.com/running-shoes/learn/how-we-test"
        },
        {
          "label": "미즈노 한국 공식 상세 이미지 (J1GC2689)",
          "url": "https://kor.mizuno.com/web/product/26aw_detail_page/J1GC268999-D.jpg",
          "note": "270mm 한쪽 무게·굽높이·OFFSET"
        },
        {
          "label": "미즈노 일본 공식 (J1GC2672)",
          "url": "https://jpn.mizuno.com/ec/g/gJ1GC267281230/"
        },
        {
          "label": "미즈노 미국 공식",
          "url": "https://usa.mizuno.com/running-hyperwarp-pro-unisex",
          "note": "카본 섬유 혼합 나일론 웨이브 판 표기"
        },
        {
          "label": "DOR 하이퍼워프 프로 리뷰",
          "url": "https://www.doctorsofrunning.com/mizuno-hyperwarp-pro-review-2026/",
          "note": "리뷰용 무상 제공"
        },
        {
          "label": "Runner's World 하이퍼워프 엘리트 리뷰 (프로 비교 포함)",
          "url": "https://www.runnersworld.com/gear/a71460438/mizuno-hyperwarp-elite-review/"
        },
        {
          "label": "Running Warehouse 하이퍼워프 프로",
          "url": "https://www.runningwarehouse.com/Mizuno_Hyperwarp_Pro/descpage-MHWP40.html",
          "note": "판매처 자체 측정 · Heeluxe 맞음새·충격 시험"
        }
      ],
      "limitations": [
        "실측은 RTINGS가 시험한 한 켤레(남성 US 9)의 값이라 다른 사이즈·성별에 그대로 적용되지 않습니다. RunRepeat에는 이 모델의 랩 페이지가 없습니다(12월 7일 확인).",
        "RTINGS는 비교 집단 평균을 공개하지 않아 수치를 평균과 비교하지 못했습니다. Heeluxe 값은 구간으로만 공개돼 정확한 수치를 알 수 없습니다. 미즈노 공시값은 제조사 표기이며 독립 실측이 아닙니다.",
        "판 소재 표기는 미즈노 미국(카본 섬유 혼합 나일론)·일본(식물 유래 Rilsan® 소재)이 서로 다르고, RTINGS는 플라스틱 판으로 분류했습니다. 카본 함량은 확인하지 못했습니다.",
        "RTINGS·DOR·Runner's World의 평가 문장은 해외 리뷰어의 판단이며, 수명 km와 부상 예방 효과는 확인된 자료가 없어 적지 않았습니다.",
        "한국 가격·구매처는 상단 가격 표기와 아래 구매처 기준이며 확인일이 다를 수 있습니다."
      ]
    },
  };
