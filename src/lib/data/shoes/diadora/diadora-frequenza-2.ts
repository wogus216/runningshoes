import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-10. 확인 범위와 한계는 verification 참조.
export const shoe: Shoe = {
    id: "diadora-frequenza-2",
    slug: "diadora-frequenza-2",
    brand: "Diadora",
    name: "프리퀀자 2",
    imageCaption: "프리퀀자 2 LIGHT BLUE 사진입니다. 디아도라 한국 공식 상품 갤러리(상품번호 5646)와 대조했습니다.",
    imageSource: { title: "디아도라 한국 공식 상품 갤러리", url: "https://diadorakorea.com/product/detail.html?product_no=5646" },
    image: "/images/shoes/diadora/frequenza-2/side.webp",
    images: [
      "/images/shoes/diadora/frequenza-2/side.webp",
      "/images/shoes/diadora/frequenza-2/angle.webp",
      "/images/shoes/diadora/frequenza-2/top.webp",
      "/images/shoes/diadora/frequenza-2/outsole.webp"
    ],
    category: "데일리",
    price: 259000,
    description: "ANIMA N2(EVA 초임계 발포) 구조의 프리퀀자 2. RunRepeat 실험실 검체 227g·36.5/24.7mm. 한국 공식 D5151RRN05BLL 할인 전 공식 판매가 259,000원(11/13 선택 상품).",
    oneliner: "ANIMA N2(EVA 초임계 발포) · 227g (RunRepeat 실험실 검체)",
    editorComment: "2026-11-12 소재·구조 명칭 추가 대조. 제조사는 정확 프리퀀자 2의 ANIMA N2를 EVA SCF로 명시하지만 가스 종류는 적지 않습니다. RR의 질소 주입 설명은 외부 리뷰의 설명으로 구분하며 제조사 공개 가스 배합으로 제시하지 않습니다. 2026-11-10 원문 재확인. 2026-11-13 한국 공식 선택 공식 상품 D5151RRN05BLL의 할인 전 공식 판매가 259,000원, 표시 할인/판매가 109,000원을 본문에서 확인했습니다. 해당 품번의 기준 가격과 할인 가격을 구분하며 다른 성별·색상·폭·특별판의 동일 가격이나 실제 재고·결제 가능 여부를 뜻하지 않습니다. 공통SOLD OUT·장바구니·사이즈 목록을 현재 재고로 보지 않습니다. SKU숫자로 성별을 추정하지 않습니다. RR227g·36.5/24.7mm·11.8mm와 재전재 브랜드 230/201g(기준 사이즈 미확인)·36/28mm·8mm를 구분합니다. 한국 공시 무게·전체 스택은 미확인입니다. 11.8HA는 구방식이며AC 미확인입니다. 드롭 11.8mm와 경도 11.8HA는 다른 단위의 값입니다.23.9mm 앞코 높이를 확인하고 550km·한국 와이드 없음·고정 페이스 처방을 제거했습니다. 2026-11-30 iRun의 동세대 착화 리뷰를 대조했습니다. 검색에서 찾은 3세대의 개인 의견을 2에 옮기지 않습니다. 랩 수치만으로 모든 힐 착지 러너가 편하다고 보장하지 않습니다. RR 내부 최광폭 93.8mm·엄지 71.6mm·높이 23.9mm입니다. 다른 위치인 외부 바닥 폭과 구분하고 실제 규격·양말에서 고정을 확인하세요. 자체 착화 후기가 아닌 원문 기반 에디터 분석입니다.",
    tags: [
      "데일리",
      "경량",
      "템포 겸용",
      "뒤꿈치 착지",
      "고드롭"
    ],
    specs: {
      "weight": 227,
      "drop": 11.8
    },
    biomechanics: {
      stackHeight: { heel: 36.5, forefoot: 24.7 },
      drop: 11.8,
      midsoleType: 'ANIMA N2(EVA 초임계 발포)',
    },
    koreanFootFit: {},
    targetUsers: {
      "recommended": [
        "실제 규격에서 낮은 앞코·중족·힐 고정을 비교하려는 러너",
        "공시·랩·개인 체감과 원문 상충을 구분하려는 러너"
      ],
      "notRecommended": [
        "시착에서 압박·마찰·불편한 전환이 남는 경우",
        "국소 마모·개인 경험을 공통 수명·임상 효과로 읽는 경우"
      ]
    },
    features: [
      "ANIMA N2(EVA 초임계 발포)",
      "227g · 36.5/24.7mm · 드롭 11.8mm (RunRepeat 실험실 검체)",
      "정확 2의 별도 플레이트 유무·재료는 이번 원문에서 미확인입니다. 초대·3세대 구조로 채우지 않습니다.",
      "RR 내부 최광폭 93.8mm·엄지 71.6mm·높이 23.9mm입니다. 다른 위치인 외부 바닥 폭과 구분하고 실제 규격·양말에서 고정을 확인하세요."
    ],
    priceAnalysis: {
      "priceTier": "premium",
      "alternatives": [
        "hoka-mach-6",
        "adidas-adizero-evo-sl"
      ]
    },
    detailedSpecs: {
      "weight": "227g (RunRepeat 실험실 검체). RR227g·36.5/24.7mm·11.8mm와 재전재 브랜드 230/201g(기준 사이즈 미확인)·36/28mm·8mm를 구분합니다. 한국 공시 무게·전체 스택은 미확인입니다.",
      "stackHeight": "36.5/24.7mm (RunRepeat 실험실 검체, 힐/전족부). 출처별 다른 공시는 무게 항목 참조.",
      "drop": "11.8mm (RunRepeat 실험실 검체). RR227g·36.5/24.7mm·11.8mm와 재전재 브랜드 230/201g(기준 사이즈 미확인)·36/28mm·8mm를 구분합니다. 한국 공시 무게·전체 스택은 미확인입니다.",
      "midsole": "ANIMA N2(EVA 초임계 발포). 폼 경도 11.8 HA (구방식), AC 미확인. 힐/전족부 SA 161/113·에너지 리턴 59.4/62.7%. 11.8HA는 구방식이며AC 미확인입니다. 드롭 11.8mm와 경도 11.8HA는 다른 단위의 값입니다.23.9mm 앞코 높이를 확인하고 550km·한국 와이드 없음·고정 페이스 처방을 제거했습니다. 제조사는 정확 프리퀀자 2의 ANIMA N2를 EVA SCF로 명시하지만 가스 종류는 적지 않습니다. RR의 질소 주입 설명은 외부 리뷰의 설명으로 구분하며 제조사 공개 가스 배합으로 제시하지 않습니다.",
      "plate": "정확 2의 별도 플레이트 유무·재료는 이번 원문에서 미확인입니다. 초대·3세대 구조로 채우지 않습니다.",
      "width": "RR 내부 최광폭 93.8mm·엄지 부위 71.6mm·높이 23.9mm. RR 내부 최광폭 93.8mm·엄지 71.6mm·높이 23.9mm입니다. 다른 위치인 외부 바닥 폭과 구분하고 실제 규격·양말에서 고정을 확인하세요.",
      "durability": "검증된 공통 수명 km 미확인. 국소 마모·짧은 착화 후기를 주행 수명으로 환산하지 않습니다.",
      "price": "2026-11-13 한국 공식 선택 공식 상품 D5151RRN05BLL의 할인 전 공식 판매가 259,000원, 표시 할인/판매가 109,000원을 본문에서 확인했습니다. 해당 품번의 기준 가격과 할인 가격을 구분하며 다른 성별·색상·폭·특별판의 동일 가격이나 실제 재고·결제 가능 여부를 뜻하지 않습니다."
    },
    reviews: [
      {
        "userType": "원문 기반 에디터 분석",
        "source": "editor",
        "sourceUrl": "https://runrepeat.com/diadora-frequenza-2",
        "text": "RR227g·36.5/24.7mm·11.8mm와 재전재 브랜드 230/201g(기준 사이즈 미확인)·36/28mm·8mm를 구분합니다. 한국 공시 무게·전체 스택은 미확인입니다. 11.8HA는 구방식이며AC 미확인입니다. 드롭 11.8mm와 경도 11.8HA는 다른 단위의 값입니다.23.9mm 앞코 높이를 확인하고 550km·한국 와이드 없음·고정 페이스 처방을 제거했습니다."
      },
      {
        "userType": "리뷰어 착화 의견 · iRun",
        "source": "editor",
        "sourceUrl": "https://irunmagazine.com/gear/shoe-review-diadora-frequenza-2",
        "text": "iRun 리뷰어는 겨울철 도로에서 여러 차례 스피드 훈련에 사용했습니다. 가볍고 유연하며 반복 훈련 뒤에도 발밑 탄성이 유지됐다고 평가했습니다. 눈길에서 달린 개인 경험으로, 미끄러운 노면의 접지 성능은 따로 봐야 합니다."
      }
    ],
    similarShoes: [
      "hoka-mach-6",
      "adidas-adizero-evo-sl",
      "adidas-supernova-rise-2"
    ],
    purchaseLinks: [
      {
        "store": "디아도라 공식몰",
        "url": "https://www.diadorakorea.com/product/detail.html?product_no=5646",
        "price": 181300,
        "isOfficial": true,
        "priceCheckedAt": "2026-11-10",
        "note": "프리퀀자 2 LIGHT BLUE, D6151RRN04BLL의 확인일 표시 가격입니다. 실제 선택 옵션·재고·결제 금액은 판매처에서 확인하세요."
      }
    ],
    verification: {
      "checkedAt": "2026-11-30",
      "scope": "11월 12일에는 정확 제조사 제품의 소재·구조 명칭과 보존된 RR 원문 발췌를 추가 대조했습니다. 한국 판매 조건·랩 수치·착화 의견은 각 근거의 기존 확인 시점에 한정하며 제품 전체 검증 완료 표지가 아닙니다. / 2026-11-13 후속: 정확 한국 품번 기준 가격·할인가만 재확인. 기존 랩·리뷰·다른 성별·폭·색상에 대한 새 검증 아님. / 2026-11-30: RunRepeat 원문의 힐·전족부 스택과 드롭을 확인해 비교 항목에 연결했습니다. iRun의 같은 세대 직접 착화 의견을 추가했습니다.",
      "sources": [
        {
          "label": "iRun 동세대 착화 · 2026-11-30 대조",
          "url": "https://irunmagazine.com/gear/shoe-review-diadora-frequenza-2",
          "note": "리뷰어가 겨울철 도로 스피드 훈련에 반복 사용한 의견. 기사에 적힌 소개 스펙은 RunRepeat 실측과 따로 봅니다."
        },
        {
          "url": "https://diadorakorea.com/product/%ED%94%84%EB%A6%AC%ED%80%80%EC%9E%90-2-blue/4426/category/615/display/1/",
          "note": "2026-11-13 한국 공식 선택 공식 상품 D5151RRN05BLL의 할인 전 공식 판매가 259,000원, 표시 할인/판매가 109,000원을 본문에서 확인했습니다. 해당 품번의 기준 가격과 할인 가격을 구분하며 다른 성별·색상·폭·특별판의 동일 가격이나 실제 재고·결제 가능 여부를 뜻하지 않습니다. 기존 측정·실착 확인일과 구분하는 가격 후속 대조입니다.",
          "label": "한국 공식 선택 품번 기준 가격·할인가 재확인 · 2026-11-13"
        },
        {
          "label": "한국 공식 kr-running",
          "url": "https://diadorakorea.com/project/%EB%9F%AC%EB%8B%9D%ED%99%94/615/",
          "note": "opened_original_cached_body; 정확 모델명별 SKU·판매가·할인판매가와 여성 별도 상품 확인. 리스트 전반 SOLD OUT 표시는 캐시 템플릿이며 현재 재고 판정에 사용하지 않음."
        },
        {
          "label": "한국 공식 kr-shoes",
          "url": "https://diadorakorea.com/project/shoes/459/",
          "note": "opened_original_cached_body; Volo5 ORANGE/WHITE 및 여성 WHITE, Frequenza2 여성 PINK의 코드와 정가·할인가 확인. footer는 하이라이트브랜즈의 Diadora 라이선스 공식몰임을 명시."
        },
        {
          "label": "한국 공식 kr-freq-blue",
          "url": "https://diadorakorea.com/product/%ED%94%84%EB%A6%AC%ED%80%80%EC%9E%90-2-blue/4426/category/615/display/1/",
          "note": "opened_original_cached_body; D5151RRN05BLL,259000/109000. 표기 사이즈 250,255,260,265,270,275,280,290. 장바구니·바로구매·SOLD OUT 동시 추출, 실제 선택 활성화 확인 불가."
        },
        {
          "label": "RunRepeat 동세대 실험실 원문",
          "url": "https://runrepeat.com/diadora-frequenza-2",
          "note": "공시 일반 검체 정책은 남성 US9. 실제 검체 라벨·폭 미확인. 227g·36.5/24.7mm·11.8mm. 11.8HA는 구방식이며AC 미확인입니다. 드롭 11.8mm와 경도 11.8HA는 다른 단위의 값입니다.23.9mm 앞코 높이를 확인하고 550km·한국 와이드 없음·고정 페이스 처방을 제거했습니다."
        },
        {
          "label": "RunRepeat 측정법",
          "url": "https://runrepeat.com/testing-methodology",
          "note": "AC·HA·HC, SA·에너지 리턴, BR·구방식 1~5와 내부/외부 폭을 구분합니다. 일반 정책은 개별 라벨 확인과 다릅니다."
        },
        {
          "label": "한국 공식 구매 페이지 · 2026-11-10",
          "url": "https://www.diadorakorea.com/product/detail.html?product_no=5646",
          "note": "프리퀀자 2 LIGHT BLUE, D6151RRN04BLL의 본문·상품 데이터에서 표시 가격 181,300원을 다시 읽었습니다. 공통 SOLD OUT·정적 사이즈 목록·JSON-LD 재고만으로 선택 사이즈의 실제 재고를 판정하지 않았습니다."
        },
        {
          "label": "제조사 정확 제품 소재 안내 · 2026-11-12",
          "url": "https://www.diadora.com/frequenza_2/101.181495_C0133.html",
          "note": "제조사는 정확 프리퀀자 2의 ANIMA N2를 EVA SCF로 명시하지만 가스 종류는 적지 않습니다. RR의 질소 주입 설명은 외부 리뷰의 설명으로 구분하며 제조사 공개 가스 배합으로 제시하지 않습니다."
        }
      ],
      "limitations": [
        "모델별 임상 예방·치료 등급, 공통 최적 페이스·주행 수명·km당 비용은 미확인으로 제거했습니다.",
        "에디터 평점·1~10점·발볼 및 계절 분류·구매 링크는 모든 항목을 새로 검증한 수치나 임상 효과가 아닙니다.",
        "판매 조건은 확인한 상품·시점에 한정합니다. 미확인을 미출시·단종·전국 재고 없음으로 해석하지 않습니다.",
        "외부 착화 의견은 리뷰어가 테스트한 규격과 노면·훈련 조건에 한정합니다.",
        "이번 추가 검토는 소재·구조 출처 구분입니다. 기존 랩 검체 수치·한국 가격·폭·현재 재고·사진 전체를 새로 검증한 것은 아닙니다."
      ]
    },
  };
