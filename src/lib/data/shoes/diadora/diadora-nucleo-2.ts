import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-10. 확인 범위와 한계는 verification 참조.
export const shoe: Shoe = {
    id: "diadora-nucleo-2",
    slug: "diadora-nucleo-2",
    brand: "Diadora",
    name: "누클레오 2",
    imageCaption: "누클레오 2 WHITE 사진입니다. 디아도라 한국 공식 상품 갤러리(상품번호 5194)와 대조했습니다.",
    imageSource: { title: "디아도라 한국 공식 상품 갤러리", url: "https://diadorakorea.com/product/detail.html?product_no=5194" },
    image: "/images/shoes/diadora/nucleo-2/side.webp",
    images: [
      "/images/shoes/diadora/nucleo-2/side.webp",
      "/images/shoes/diadora/nucleo-2/angle.webp",
      "/images/shoes/diadora/nucleo-2/top.webp",
      "/images/shoes/diadora/nucleo-2/outsole.webp"
    ],
    category: "데일리",
    price: 219000,
    description: "ANIMA · DDATTIVO 인솔 구조의 누클레오 2. RunRepeat 실험실 검체 276g·38.7/30.7mm. 한국 공식 D5151RRN16BLK 할인 전 공식 판매가 219,000원(11/13 선택 상품).",
    oneliner: "ANIMA · DDATTIVO 인솔 · 276g (RunRepeat 실험실 검체)",
    editorComment: "2026-11-12 소재·구조 명칭 추가 대조. 제조사 제품은 ANIMA와 DDATTIVO를 명시하고 EVA light와의 성능 비교를 설명하지만 ANIMA의 기본 고분자는 공개하지 않습니다. RR의 EVA 설명과 DOR의 발포 공정 설명을 제조사 배합 공시로 합치지 않습니다. 2026-11-10 원문 재확인. 2026-11-13 한국 공식 선택 공식 상품 D5151RRN16BLK의 할인 전 공식 판매가 219,000원, 표시 할인/판매가 153,300원을 본문에서 확인했습니다. 해당 품번의 기준 가격과 할인 가격을 구분하며 다른 성별·색상·폭·특별판의 동일 가격이나 실제 재고·결제 가능 여부를 뜻하지 않습니다. 공통SOLD OUT·장바구니·사이즈 목록을 현재 재고로 보지 않습니다. SKU숫자로 성별을 추정하지 않습니다. DOR 소개 280g(남성US9)·35/30mm·5mm, RR 재전재 브랜드 275/221g(사이즈 미확인)·38/33mm·5mm와 실제 276g·38.7/30.7mm·8mm를 나눕니다. 17.9HA는 구방식이며AC 미확인입니다. 내부 최광폭 97.5mm와 엄지 72mm는 위치가 다릅니다. stable-neutral 체감은 평발 교정 효과가 아니며 600km·질소 발포 아님 확정·가격대별 우위를 제거했습니다. DOR Bach는 핏 본문에서 남성US9.5를 적었지만 같은 글 프로필 평소사이즈는 10입니다. 실제 착화 본문 9.5를 보존합니다. 슬림하고 약간 낮은 앞발·테이퍼·단단히 고정되는 힐, 편한 착지와 약한 추진·둔한 힐 전환을 적었습니다.20마일은 개인 시험 거리입니다. RR 내부 최광폭 97.5mm·엄지 72mm·높이 25.6mm입니다. 다른 위치인 외부 바닥 폭과 구분하고 실제 규격·양말에서 고정을 확인하세요. 자체 착화 후기가 아닌 원문 기반 에디터 분석입니다.",
    tags: [
      "데일리",
      "컴포트",
      "롱런",
      "넓은 플랫폼"
    ],
    specs: {
      "weight": 276,
      "drop": 8
    },
    biomechanics: {
      stackHeight: { heel: 38.7, forefoot: 30.7 },
      drop: 8,
      midsoleType: 'ANIMA',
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
      "ANIMA · DDATTIVO 인솔",
      "276g · 38.7/30.7mm · 드롭 8mm (RunRepeat 실험실 검체)",
      "RR은 non-supercritical EVA, DOR은 supercritical EVA라고 설명해 발포 공정은 미확인으로 남깁니다. 별도 플레이트 존재·재료도 미확인입니다.",
      "RR 내부 최광폭 97.5mm·엄지 72mm·높이 25.6mm입니다. 다른 위치인 외부 바닥 폭과 구분하고 실제 규격·양말에서 고정을 확인하세요."
    ],
    priceAnalysis: {
      "priceTier": "premium",
      "alternatives": [
        "adidas-supernova-rise-2",
        "asics-novablast-5",
        "new-balance-rebel-v5"
      ]
    },
    detailedSpecs: {
      "weight": "276g (RunRepeat 실험실 검체). DOR 소개 280g(남성US9)·35/30mm·5mm, RR 재전재 브랜드 275/221g(사이즈 미확인)·38/33mm·5mm와 실제 276g·38.7/30.7mm·8mm를 나눕니다.",
      "stackHeight": "38.7/30.7mm (RunRepeat 실험실 검체, 힐/전족부). 출처별 다른 공시는 무게 항목 참조.",
      "drop": "8mm (RunRepeat 실험실 검체). DOR 소개 280g(남성US9)·35/30mm·5mm, RR 재전재 브랜드 275/221g(사이즈 미확인)·38/33mm·5mm와 실제 276g·38.7/30.7mm·8mm를 나눕니다.",
      "midsole": "ANIMA · DDATTIVO 인솔. 폼 경도 17.9 HA (구방식), AC 미확인. 힐/전족부 SA 132/121·에너지 리턴 47.8/52.2%. 17.9HA는 구방식이며AC 미확인입니다. 내부 최광폭 97.5mm와 엄지 72mm는 위치가 다릅니다. stable-neutral 체감은 평발 교정 효과가 아니며 600km·질소 발포 아님 확정·가격대별 우위를 제거했습니다. 제조사 제품은 ANIMA와 DDATTIVO를 명시하고 EVA light와의 성능 비교를 설명하지만 ANIMA의 기본 고분자는 공개하지 않습니다. RR의 EVA 설명과 DOR의 발포 공정 설명을 제조사 배합 공시로 합치지 않습니다.",
      "plate": "RR은 non-supercritical EVA, DOR은 supercritical EVA라고 설명해 발포 공정은 미확인으로 남깁니다. 별도 플레이트 존재·재료도 미확인입니다.",
      "width": "RR 내부 최광폭 97.5mm·엄지 부위 72mm·높이 25.6mm. RR 내부 최광폭 97.5mm·엄지 72mm·높이 25.6mm입니다. 다른 위치인 외부 바닥 폭과 구분하고 실제 규격·양말에서 고정을 확인하세요.",
      "durability": "검증된 공통 수명 km 미확인. 국소 마모·짧은 착화 후기를 주행 수명으로 환산하지 않습니다.",
      "price": "2026-11-13 한국 공식 선택 공식 상품 D5151RRN16BLK의 할인 전 공식 판매가 219,000원, 표시 할인/판매가 153,300원을 본문에서 확인했습니다. 해당 품번의 기준 가격과 할인 가격을 구분하며 다른 성별·색상·폭·특별판의 동일 가격이나 실제 재고·결제 가능 여부를 뜻하지 않습니다."
    },
    reviews: [
      {
        "userType": "원문 기반 에디터 분석",
        "source": "editor",
        "sourceUrl": "https://runrepeat.com/diadora-nucleo-2",
        "text": "DOR 소개 280g(남성US9)·35/30mm·5mm, RR 재전재 브랜드 275/221g(사이즈 미확인)·38/33mm·5mm와 실제 276g·38.7/30.7mm·8mm를 나눕니다. 17.9HA는 구방식이며AC 미확인입니다. 내부 최광폭 97.5mm와 엄지 72mm는 위치가 다릅니다. stable-neutral 체감은 평발 교정 효과가 아니며 600km·질소 발포 아님 확정·가격대별 우위를 제거했습니다."
      },
      {
        "userType": "외부 착화 의견 요약 · Doctors of Running",
        "source": "editor",
        "sourceUrl": "https://www.doctorsofrunning.com/diadora-nucleo-2-review-2025/",
        "text": "DOR Bach는 핏 본문에서 남성US9.5를 적었지만 같은 글 프로필 평소사이즈는 10입니다. 실제 착화 본문 9.5를 보존합니다. 슬림하고 약간 낮은 앞발·테이퍼·단단히 고정되는 힐, 편한 착지와 약한 추진·둔한 힐 전환을 적었습니다.20마일은 개인 시험 거리입니다."
      }
    ],
    similarShoes: [
      "adidas-supernova-rise-2",
      "asics-novablast-5",
      "new-balance-rebel-v5"
    ],
    purchaseLinks: [
      {
        "store": "디아도라 공식몰",
        "url": "https://www.diadorakorea.com/product/detail.html?product_no=5194",
        "price": 153300,
        "isOfficial": true,
        "priceCheckedAt": "2026-11-10",
        "note": "누클레오 2 WHITE, D5151RRN16WHT의 확인일 표시 가격입니다. 실제 선택 옵션·재고·결제 금액은 판매처에서 확인하세요."
      }
    ],
    verification: {
      "checkedAt": "2026-11-30",
      "scope": "11월 12일에는 정확 제조사 제품의 소재·구조 명칭과 보존된 RR 원문 발췌를 추가 대조했습니다. 한국 판매 조건·랩 수치·착화 의견은 각 근거의 기존 확인 시점에 한정하며 제품 전체 검증 완료 표지가 아닙니다. / 2026-11-13 후속: 정확 한국 품번 기준 가격·할인가만 재확인. 기존 랩·리뷰·다른 성별·폭·색상에 대한 새 검증 아님. / 2026-11-30: RunRepeat 원문의 힐·전족부 스택과 드롭을 확인해 비교 항목에 연결했습니다.",
      "sources": [
        {
          "url": "https://diadorakorea.com/product/%EB%88%84%ED%81%B4%EB%A0%88%EC%98%A4-2-black/5193/category/615/display/1/",
          "note": "2026-11-13 한국 공식 선택 공식 상품 D5151RRN16BLK의 할인 전 공식 판매가 219,000원, 표시 할인/판매가 153,300원을 본문에서 확인했습니다. 해당 품번의 기준 가격과 할인 가격을 구분하며 다른 성별·색상·폭·특별판의 동일 가격이나 실제 재고·결제 가능 여부를 뜻하지 않습니다. 기존 측정·실착 확인일과 구분하는 가격 후속 대조입니다.",
          "label": "한국 공식 선택 품번 기준 가격·할인가 재확인 · 2026-11-13"
        },
        {
          "label": "한국 공식 kr-running",
          "url": "https://diadorakorea.com/project/%EB%9F%AC%EB%8B%9D%ED%99%94/615/",
          "note": "opened_original_cached_body; 정확 모델명별 SKU·판매가·할인판매가와 여성 별도 상품 확인. 리스트 전반 SOLD OUT 표시는 캐시 템플릿이며 현재 재고 판정에 사용하지 않음."
        },
        {
          "label": "한국 공식 kr-nuc-black",
          "url": "https://diadorakorea.com/product/%EB%88%84%ED%81%B4%EB%A0%88%EC%98%A4-2-black/5193/category/615/display/1/",
          "note": "opened_original_cached_body; D5151RRN16BLK,219000/153300. 표기 사이즈 250,255,260,265,270,275,280,290. 실제 선택 활성화·재고 미검증."
        },
        {
          "label": "RunRepeat 동세대 실험실 원문",
          "url": "https://runrepeat.com/diadora-nucleo-2",
          "note": "공시 일반 검체 정책은 남성 US9. 실제 검체 라벨·폭 미확인. 276g·38.7/30.7mm·8mm. 17.9HA는 구방식이며AC 미확인입니다. 내부 최광폭 97.5mm와 엄지 72mm는 위치가 다릅니다. stable-neutral 체감은 평발 교정 효과가 아니며 600km·질소 발포 아님 확정·가격대별 우위를 제거했습니다."
        },
        {
          "label": "Doctors of Running 동세대 원문",
          "url": "https://www.doctorsofrunning.com/diadora-nucleo-2-review-2025/",
          "note": "DOR 소개 280g(남성US9)·35/30mm·5mm, RR 재전재 브랜드 275/221g(사이즈 미확인)·38/33mm·5mm와 실제 276g·38.7/30.7mm·8mm를 나눕니다."
        },
        {
          "label": "RunRepeat 측정법",
          "url": "https://runrepeat.com/testing-methodology",
          "note": "AC·HA·HC, SA·에너지 리턴, BR·구방식 1~5와 내부/외부 폭을 구분합니다. 일반 정책은 개별 라벨 확인과 다릅니다."
        },
        {
          "label": "한국 공식 구매 페이지 · 2026-11-10",
          "url": "https://www.diadorakorea.com/product/detail.html?product_no=5194",
          "note": "누클레오 2 WHITE, D5151RRN16WHT의 본문·상품 데이터에서 표시 가격 153,300원을 다시 읽었습니다. 공통 SOLD OUT·정적 사이즈 목록·JSON-LD 재고만으로 선택 사이즈의 실제 재고를 판정하지 않았습니다."
        },
        {
          "label": "제조사 정확 제품 소재 안내 · 2026-11-12",
          "url": "https://www.diadora.com/nucleo_2/101.181846_C0508.html",
          "note": "제조사 제품은 ANIMA와 DDATTIVO를 명시하고 EVA light와의 성능 비교를 설명하지만 ANIMA의 기본 고분자는 공개하지 않습니다. RR의 EVA 설명과 DOR의 발포 공정 설명을 제조사 배합 공시로 합치지 않습니다."
        }
      ],
      "limitations": [
        "모델별 임상 예방·치료 등급, 공통 최적 페이스·주행 수명·km당 비용은 미확인으로 제거했습니다.",
        "에디터 평점·1~10점·발볼 및 계절 분류·구매 링크는 모든 항목을 새로 검증한 수치나 임상 효과가 아닙니다.",
        "판매 조건은 확인한 상품·시점에 한정합니다. 미확인을 미출시·단종·전국 재고 없음으로 해석하지 않습니다.",
        "이번 추가 검토는 소재·구조 출처 구분입니다. 기존 랩 검체 수치·한국 가격·폭·현재 재고·사진 전체를 새로 검증한 것은 아닙니다."
      ]
    },
  };
