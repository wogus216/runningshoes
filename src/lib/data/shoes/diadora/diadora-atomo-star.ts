import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-10. 확인 범위와 한계는 verification 참조.
export const shoe: Shoe = {
    id: "diadora-atomo-star",
    slug: "diadora-atomo-star",
    brand: "Diadora",
    name: "아토모 스타",
    imageCaption: "아토모스타 BLACK 사진입니다. 디아도라 한국 공식 상품 갤러리(상품번호 5699)와 대조했습니다.",
    imageSource: { title: "디아도라 한국 공식 상품 갤러리", url: "https://diadorakorea.com/product/detail.html?product_no=5699" },
    image: "/images/shoes/diadora/atomo-star/side.webp",
    images: [
      "/images/shoes/diadora/atomo-star/side.webp",
      "/images/shoes/diadora/atomo-star/angle.webp",
      "/images/shoes/diadora/atomo-star/top.webp",
      "/images/shoes/diadora/atomo-star/outsole.webp"
    ],
    category: "쿠션화",
    price: 299000,
    description: "ANIMA N2(EVA 초임계 발포) · DDATTIVO 인솔 구조의 아토모 스타. RunRepeat 실험실 검체 268g·39.9/32.1mm. 한국 공식 D5153RRN01BLK 할인 전 공식 판매가 299,000원(11/13 선택 상품).",
    oneliner: "ANIMA N2(EVA 초임계 발포) · DDATTIVO 인솔 · 268g (RunRepeat 실험실 검체)",
    editorComment: "2026-11-12 소재·구조 명칭 추가 대조. 제조사는 정확 아토모 스타의 ANIMA N2를 EVA SCF로 명시하지만 가스 종류는 적지 않습니다. N2라는 이름만으로 질소 주입을 확정하지 않습니다. 기존 RR의 EVA 설명과 경도·SA·리턴 측정은 별도 근거입니다. 2026-11-10 원문 재확인. 2026-11-13 한국 공식 선택 공식 상품 D5153RRN01BLK의 할인 전 공식 판매가 299,000원, 표시 할인/판매가 179,000원을 본문에서 확인했습니다. 해당 품번의 기준 가격과 할인 가격을 구분하며 다른 성별·색상·폭·특별판의 동일 가격이나 실제 재고·결제 가능 여부를 뜻하지 않습니다. 공통SOLD OUT·장바구니·사이즈 목록을 현재 재고로 보지 않습니다. SKU숫자로 성별을 추정하지 않습니다. DOR 소개 275g(남성US9)/210g(여성US8)·46/40mm·6mm, RR 재전재 브랜드 40/34mm·6mm와 실제 268g·39.9/32.1mm·7.8mm를 나눕니다. 14HA는 구방식이며AC는 미확인입니다. RR의 적응 불필요와 Matt의 적응 경험은 다릅니다.0.4mm 국소 마모를 650km로 바꾸지 않으며 2시간 이상 회복주 처방·한국 와이드 부재를 제거했습니다. DOR 직접 403 뒤 원문 캐시에서 Matt는 낮고 좁은 앞발·강한 토가드의 초기 압박과 여유 있어 미끄러지는 힐, 레이스락 필요성을 적었습니다.25~30마일 뒤 앞쪽이 편해졌다는 것은 개인 관찰로 모두의 적응 규칙이 아닙니다. 실제 검체 사이즈는 미확인입니다. RR 내부 최광폭 89.4mm·엄지 70.8mm·높이 22.5mm입니다. 다른 위치인 외부 바닥 폭과 구분하고 실제 규격·양말에서 고정을 확인하세요. 자체 착화 후기가 아닌 원문 기반 에디터 분석입니다.",
    tags: [
      "쿠션화",
      "맥스쿠션",
      "회복주",
      "롱런",
      "이탈리아 생산"
    ],
    specs: {
      "weight": 268,
      "drop": 7.8
    },
    biomechanics: {
      "stackHeight": {
        "heel": 39.9,
        "forefoot": 32.1
      },
      "drop": 7.8,
      "carbonPlate": false,
      "plateType": null,
      "midsoleType": "ANIMA N2(EVA 초임계 발포) · DDATTIVO 인솔"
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
      "ANIMA N2(EVA 초임계 발포) · DDATTIVO 인솔",
      "268g · 39.9/32.1mm · 드롭 7.8mm (RunRepeat 실험실 검체)",
      "플레이트 없는 구조입니다. 큰 로커와 사이드월의 가이드 체감이 질환 교정·회복을 입증하지 않습니다.",
      "RR 내부 최광폭 89.4mm·엄지 70.8mm·높이 22.5mm입니다. 다른 위치인 외부 바닥 폭과 구분하고 실제 규격·양말에서 고정을 확인하세요."
    ],
    priceAnalysis: {
      "priceTier": "premium",
      "alternatives": [
        "asics-novablast-5",
        "new-balance-balos-v1"
      ]
    },
    detailedSpecs: {
      "weight": "268g (RunRepeat 실험실 검체). DOR 소개 275g(남성US9)/210g(여성US8)·46/40mm·6mm, RR 재전재 브랜드 40/34mm·6mm와 실제 268g·39.9/32.1mm·7.8mm를 나눕니다.",
      "stackHeight": "39.9/32.1mm (RunRepeat 실험실 검체, 힐/전족부). 출처별 다른 공시는 무게 항목 참조.",
      "drop": "7.8mm (RunRepeat 실험실 검체). DOR 소개 275g(남성US9)/210g(여성US8)·46/40mm·6mm, RR 재전재 브랜드 40/34mm·6mm와 실제 268g·39.9/32.1mm·7.8mm를 나눕니다.",
      "midsole": "ANIMA N2(EVA 초임계 발포) · DDATTIVO 인솔. 폼 경도 14 HA (구방식), AC 미확인. 힐/전족부 SA 149/125·에너지 리턴 53.9/57.4%. 14HA는 구방식이며AC는 미확인입니다. RR의 적응 불필요와 Matt의 적응 경험은 다릅니다.0.4mm 국소 마모를 650km로 바꾸지 않으며 2시간 이상 회복주 처방·한국 와이드 부재를 제거했습니다. 제조사는 정확 아토모 스타의 ANIMA N2를 EVA SCF로 명시하지만 가스 종류는 적지 않습니다. N2라는 이름만으로 질소 주입을 확정하지 않습니다. 기존 RR의 EVA 설명과 경도·SA·리턴 측정은 별도 근거입니다.",
      "plate": "플레이트 없는 구조입니다. 큰 로커와 사이드월의 가이드 체감이 질환 교정·회복을 입증하지 않습니다.",
      "width": "RR 내부 최광폭 89.4mm·엄지 부위 70.8mm·높이 22.5mm. RR 내부 최광폭 89.4mm·엄지 70.8mm·높이 22.5mm입니다. 다른 위치인 외부 바닥 폭과 구분하고 실제 규격·양말에서 고정을 확인하세요.",
      "durability": "검증된 공통 수명 km 미확인. 국소 마모·짧은 착화 후기를 주행 수명으로 환산하지 않습니다.",
      "price": "2026-11-13 한국 공식 선택 공식 상품 D5153RRN01BLK의 할인 전 공식 판매가 299,000원, 표시 할인/판매가 179,000원을 본문에서 확인했습니다. 해당 품번의 기준 가격과 할인 가격을 구분하며 다른 성별·색상·폭·특별판의 동일 가격이나 실제 재고·결제 가능 여부를 뜻하지 않습니다."
    },
    reviews: [
      {
        "userType": "원문 기반 에디터 분석",
        "source": "editor",
        "sourceUrl": "https://runrepeat.com/diadora-atomo-star",
        "text": "DOR 소개 275g(남성US9)/210g(여성US8)·46/40mm·6mm, RR 재전재 브랜드 40/34mm·6mm와 실제 268g·39.9/32.1mm·7.8mm를 나눕니다. 14HA는 구방식이며AC는 미확인입니다. RR의 적응 불필요와 Matt의 적응 경험은 다릅니다.0.4mm 국소 마모를 650km로 바꾸지 않으며 2시간 이상 회복주 처방·한국 와이드 부재를 제거했습니다."
      },
      {
        "userType": "외부 착화 의견 요약 · Doctors of Running",
        "source": "editor",
        "sourceUrl": "https://www.doctorsofrunning.com/diadora-atomo-star-review-2025/",
        "text": "DOR 직접 403 뒤 원문 캐시에서 Matt는 낮고 좁은 앞발·강한 토가드의 초기 압박과 여유 있어 미끄러지는 힐, 레이스락 필요성을 적었습니다.25~30마일 뒤 앞쪽이 편해졌다는 것은 개인 관찰로 모두의 적응 규칙이 아닙니다. 실제 검체 사이즈는 미확인입니다."
      }
    ],
    similarShoes: [
      "new-balance-balos-v1",
      "asics-novablast-5",
      "nike-vomero-premium"
    ],
    purchaseLinks: [
      {
        "store": "디아도라 공식몰",
        "url": "https://www.diadorakorea.com/product/detail.html?product_no=5699",
        "price": 239200,
        "isOfficial": true,
        "priceCheckedAt": "2026-11-10",
        "note": "아토모스타 BLACK, D6153RRN01BLK의 확인일 표시 가격입니다. 실제 선택 옵션·재고·결제 금액은 판매처에서 확인하세요."
      }
    ],
    verification: {
      "checkedAt": "2026-11-13",
      "scope": "11월 12일에는 정확 제조사 제품의 소재·구조 명칭과 보존된 RR 원문 발췌를 추가 대조했습니다. 한국 판매 조건·랩 수치·착화 의견은 각 근거의 기존 확인 시점에 한정하며 제품 전체 검증 완료 표지가 아닙니다. / 2026-11-13 후속: 정확 한국 품번 기준 가격·할인가만 재확인. 기존 랩·리뷰·다른 성별·폭·색상에 대한 새 검증 아님.",
      "sources": [
        {
          "url": "https://diadorakorea.com/product/%EC%95%84%ED%86%A0%EB%AA%A8%EC%8A%A4%ED%83%80-black/4549/category/615/display/1/",
          "note": "2026-11-13 한국 공식 선택 공식 상품 D5153RRN01BLK의 할인 전 공식 판매가 299,000원, 표시 할인/판매가 179,000원을 본문에서 확인했습니다. 해당 품번의 기준 가격과 할인 가격을 구분하며 다른 성별·색상·폭·특별판의 동일 가격이나 실제 재고·결제 가능 여부를 뜻하지 않습니다. 기존 측정·실착 확인일과 구분하는 가격 후속 대조입니다.",
          "label": "한국 공식 선택 품번 기준 가격·할인가 재확인 · 2026-11-13"
        },
        {
          "label": "한국 공식 kr-running",
          "url": "https://diadorakorea.com/project/%EB%9F%AC%EB%8B%9D%ED%99%94/615/",
          "note": "opened_original_cached_body; 정확 모델명별 SKU·판매가·할인판매가와 여성 별도 상품 확인. 리스트 전반 SOLD OUT 표시는 캐시 템플릿이며 현재 재고 판정에 사용하지 않음."
        },
        {
          "label": "한국 공식 kr-118",
          "url": "https://www.diadorakorea.com/product/list.html?cate_no=118",
          "note": "opened_original_cached_body; Atomo Star BLUE D6353RRN01BLS 299000/284050. 협업 DROMO 상품은 별도 변형으로 제외."
        },
        {
          "label": "한국 공식 kr-182",
          "url": "https://diadorakorea.com/product/list.html?cate_no=182",
          "note": "opened_original_cached_body; 동일 Atomo Star BLUE 299000/284050. BLACK D6153RRN01BLK 299000/209300. 현재 가격·재고는 미검증."
        },
        {
          "label": "RunRepeat 동세대 실험실 원문",
          "url": "https://runrepeat.com/diadora-atomo-star",
          "note": "공시 일반 검체 정책은 남성 US9. 실제 검체 라벨·폭 미확인. 268g·39.9/32.1mm·7.8mm. 14HA는 구방식이며AC는 미확인입니다. RR의 적응 불필요와 Matt의 적응 경험은 다릅니다.0.4mm 국소 마모를 650km로 바꾸지 않으며 2시간 이상 회복주 처방·한국 와이드 부재를 제거했습니다."
        },
        {
          "label": "Doctors of Running 동세대 원문",
          "url": "https://www.doctorsofrunning.com/diadora-atomo-star-review-2025/",
          "note": "DOR 소개 275g(남성US9)/210g(여성US8)·46/40mm·6mm, RR 재전재 브랜드 40/34mm·6mm와 실제 268g·39.9/32.1mm·7.8mm를 나눕니다."
        },
        {
          "label": "RunRepeat 측정법",
          "url": "https://runrepeat.com/testing-methodology",
          "note": "AC·HA·HC, SA·에너지 리턴, BR·구방식 1~5와 내부/외부 폭을 구분합니다. 일반 정책은 개별 라벨 확인과 다릅니다."
        },
        {
          "label": "한국 공식 구매 페이지 · 2026-11-10",
          "url": "https://www.diadorakorea.com/product/detail.html?product_no=5699",
          "note": "아토모스타 BLACK, D6153RRN01BLK의 본문·상품 데이터에서 표시 가격 239,200원을 다시 읽었습니다. 공통 SOLD OUT·정적 사이즈 목록·JSON-LD 재고만으로 선택 사이즈의 실제 재고를 판정하지 않았습니다."
        },
        {
          "label": "제조사 정확 제품 소재 안내 · 2026-11-12",
          "url": "https://www.diadora.com/atomo_star/101.181473_C7406.html",
          "note": "제조사는 정확 아토모 스타의 ANIMA N2를 EVA SCF로 명시하지만 가스 종류는 적지 않습니다. N2라는 이름만으로 질소 주입을 확정하지 않습니다. 기존 RR의 EVA 설명과 경도·SA·리턴 측정은 별도 근거입니다."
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
