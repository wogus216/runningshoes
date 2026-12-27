import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-10. 확인 범위와 한계는 verification 참조.
export const shoe: Shoe = {
  id: 'merrell-agility-peak-6',
  slug: 'merrell-agility-peak-6',
  brand: 'Merrell',
  name: '어질리티 피크 6',
  imageCaption: "어질리티 피크 6 남성 BLACK 사진입니다. 머렐 한국 공식 상품 갤러리(상품번호 2891)와 대조했습니다. 와이드 등 다른 옵션의 사진과 구분하세요.",
  imageSource: { title: "머렐 한국 공식 상품 갤러리", url: "https://merrellkorea.co.kr/product/detail.html?product_no=2891" },
  image: '/images/shoes/merrell/agility-peak-6/side.webp',
  images: [
    '/images/shoes/merrell/agility-peak-6/side.webp',
    '/images/shoes/merrell/agility-peak-6/angle.webp',
    '/images/shoes/merrell/agility-peak-6/back.webp',
    '/images/shoes/merrell/agility-peak-6/top.webp',
    '/images/shoes/merrell/agility-peak-6/outsole.webp',
  ],
  category: '트레일',
  description: 'FloatPro · 전족 Rock Plate · FLEXconnect · Vibram 구조의 어질리티 피크 6. RunRepeat 실험실 검체 278g·36.1/24.6mm. 한국 공식 확인 정가 199,000원 (2026-11-10).',
  oneliner: 'FloatPro · 전족 Rock Plate · FLEXconnect · Vibram · 278g (RunRepeat 실험실 검체)',
  editorComment: '2026-11-12 소재·구조 명칭 추가 대조. 미국 J00003309 제품은 FloatPro·전족 보호판·FLEXconnect·Vibram Megagrip을 명시하지만 FloatPro의 고분자를 적지 않습니다. RR의 EVA 설명은 외부 리뷰 근거입니다. 어퍼 TPU와 인솔 PU를 미드솔 원료로 옮기지 않습니다. 2026-11-10 원문 재확인. 2026-11-10 09:41~09:44 KST 한국 공식 HTTP 원문 확인: M26A1-MLC300BLK (men·regular (separate from WIDE product)) 정가 199,000원·표시 판매/할인가 199,000원; M27A1-MLC301BLK (men·WIDE) 정가 199,000원·표시 판매/할인가 199,000원. 정가는 소비자가 필드 기준입니다. 옵션 선택·최종 결제·규격별 재고는 미확인입니다. 쿠폰을 임의 차감하지 않습니다. 이전 M26A1-MLC301BLK 경로 404와 현재 M27A1-MLC301BLK/J00003309W의 HTTP200을 구분합니다. 전년 경로의 404를 전체 와이드 단종으로 해석하지 않습니다. RR278g·36.1/24.6mm·11.5mm, RR 재전재 브랜드 32/26mm·6mm와 RTR통계 38/30mm·8mm·본문 32/26mm·6mm가 다릅니다. 한국 확인 상품의 공시 전체 스택은 미확인입니다. RR 낮은 리턴 41.9/47%와 RTR의 부드럽고 반응 좋은 체감은 다른 척도입니다. Traction Lug가 신기술이라는 설명은 RTR댓글에서 전작에도 있었다고 정정됐습니다.0.64 젖은 콘크리트로 바위·흙에서 안 미끄러짐·600km·힐 착지 전용을 보장하지 않습니다. 정확 DOR 리뷰는 미확인입니다. RTR Jeff(남성US10·298g)는 언덕의 힐 뜸을 추가 아일렛으로 해결하고 부드러운 유연성·반응을 좋아했습니다. Zack은 아치 밀착과 눈 위 유연성·영하의 부드러움을 느꼈으나 실제 사이즈는 미확인이고 젖은 진흙은 아직 모른다고 밝혔습니다. Colorado 겨울 노면을 한국 모든 산으로 일반화하지 않습니다. RR 내부 최광폭 94.3mm·엄지 70.5mm·높이 25.7mm입니다. 한국 여성·와이드의 치수로 직접 대입하지 말고 실제 길이·발가락 위 공간·힐 고정을 확인하세요. 자체 착화 후기가 아닌 원문 기반 에디터 분석입니다.',
  tags: [
    '트레일',
    '비브람',
    '록플레이트',
    '와이드',
    '기술적 지형',
  ],
  specs: {
    weight: 278,
    drop: 11.5,
  },
  biomechanics: {
    stackHeight: { heel: 36.1, forefoot: 24.6 },
    drop: 11.5,
    midsoleType: 'FloatPro',
  },
  koreanFootFit: { wideOptions: true },
  targetUsers: {
    recommended: [
      '실제 규격·주요 노면에서 고정과 전환을 비교하려는 러너',
      '공시·검체·리뷰어의 노면과 발형 조건을 구분하려는 러너',
    ],
    notRecommended: [
      '시착·주행에서 압박·마찰·불편한 전환이 남는 경우',
      '콘크리트 시험을 모든 바위·진흙 안전으로 읽는 경우',
    ],
  },
  features: [
    "FloatPro · 전족 Rock Plate · FLEXconnect · Vibram",
    "278g · 36.1/24.6mm · 드롭 11.5mm (RunRepeat 실험실 검체)",
    "전족 록플레이트는 확인했지만 재료·카본 여부는 미확인입니다. FLEXconnect의 굴곡과 플레이트의 소재는 별개입니다.",
    "RR 내부 최광폭 94.3mm·엄지 70.5mm·높이 25.7mm입니다. 한국 여성·와이드의 치수로 직접 대입하지 말고 실제 길이·발가락 위 공간·힐 고정을 확인하세요."
  ],
  priceAnalysis: {
    priceTier: 'mid',
    alternatives: [
      'saucony-peregrine-16',
      'new-balance-hierro-v9',
      'hoka-speedgoat-7',
    ],
    msrp: 199000,
  },
  detailedSpecs: {
    weight: '278g (RunRepeat 실험실 검체). RR278g·36.1/24.6mm·11.5mm, RR 재전재 브랜드 32/26mm·6mm와 RTR통계 38/30mm·8mm·본문 32/26mm·6mm가 다릅니다. 한국 확인 상품의 공시 전체 스택은 미확인입니다.',
    stackHeight: '36.1/24.6mm (RunRepeat 실험실 검체, 힐/전족부). 출처별 다른 공시는 무게 항목 참조.',
    drop: '11.5mm (RunRepeat 실험실 검체). RR278g·36.1/24.6mm·11.5mm, RR 재전재 브랜드 32/26mm·6mm와 RTR통계 38/30mm·8mm·본문 32/26mm·6mm가 다릅니다. 한국 확인 상품의 공시 전체 스택은 미확인입니다.',
    midsole: 'FloatPro · 전족 Rock Plate · FLEXconnect · Vibram. 주폼 36.7AC, 힐/전족부 SA 116/85·에너지 리턴 41.9/47%. RR 낮은 리턴 41.9/47%와 RTR의 부드럽고 반응 좋은 체감은 다른 척도입니다. Traction Lug가 신기술이라는 설명은 RTR댓글에서 전작에도 있었다고 정정됐습니다.0.64 젖은 콘크리트로 바위·흙에서 안 미끄러짐·600km·힐 착지 전용을 보장하지 않습니다. 미국 J00003309 제품은 FloatPro·전족 보호판·FLEXconnect·Vibram Megagrip을 명시하지만 FloatPro의 고분자를 적지 않습니다. RR의 EVA 설명은 외부 리뷰 근거입니다. 어퍼 TPU와 인솔 PU를 미드솔 원료로 옮기지 않습니다.',
    plate: '전족 록플레이트는 확인했지만 재료·카본 여부는 미확인입니다. FLEXconnect의 굴곡과 플레이트의 소재는 별개입니다.',
    width: 'RR 내부 최광폭 94.3mm·엄지 부위 70.5mm·높이 25.7mm. RR 내부 최광폭 94.3mm·엄지 70.5mm·높이 25.7mm입니다. 한국 여성·와이드의 치수로 직접 대입하지 말고 실제 길이·발가락 위 공간·힐 고정을 확인하세요. 2026-12-27 머렐 공식몰에 남성 와이드(J00003309W)가 있었습니다. 숫자 폭 표기는 미확인입니다.',
    durability: '검증된 공통 수명 km 미확인. 국소 마모·짧은 착화 후기를 주행 수명으로 환산하지 않습니다.',
    price: '2026-11-10 09:41~09:44 KST 한국 공식 HTTP 원문 확인: M26A1-MLC300BLK (men·regular (separate from WIDE product)) 정가 199,000원·표시 판매/할인가 199,000원; M27A1-MLC301BLK (men·WIDE) 정가 199,000원·표시 판매/할인가 199,000원. 정가는 소비자가 필드 기준입니다. 옵션 선택·최종 결제·규격별 재고는 미확인입니다. 쿠폰을 임의 차감하지 않습니다. 이전 M26A1-MLC301BLK 경로 404와 현재 M27A1-MLC301BLK/J00003309W의 HTTP200을 구분합니다. 전년 경로의 404를 전체 와이드 단종으로 해석하지 않습니다.',
  },
  reviews: [
    {
      userType: '원문 기반 에디터 분석',
      source: 'editor',
      sourceUrl: 'https://runrepeat.com/merrell-agility-peak-6',
      text: 'RR278g·36.1/24.6mm·11.5mm, RR 재전재 브랜드 32/26mm·6mm와 RTR통계 38/30mm·8mm·본문 32/26mm·6mm가 다릅니다. 한국 확인 상품의 공시 전체 스택은 미확인입니다. RR 낮은 리턴 41.9/47%와 RTR의 부드럽고 반응 좋은 체감은 다른 척도입니다. Traction Lug가 신기술이라는 설명은 RTR댓글에서 전작에도 있었다고 정정됐습니다.0.64 젖은 콘크리트로 바위·흙에서 안 미끄러짐·600km·힐 착지 전용을 보장하지 않습니다.',
    },
    {
      userType: '외부 착화 의견 요약 · Road Trail Run',
      source: 'editor',
      sourceUrl: 'https://www.roadtrailrun.com/2026/01/merrell-agility-peak-6-review-5.html?m=1',
      text: '정확 DOR 리뷰는 미확인입니다. RTR Jeff(남성US10·298g)는 언덕의 힐 뜸을 추가 아일렛으로 해결하고 부드러운 유연성·반응을 좋아했습니다. Zack은 아치 밀착과 눈 위 유연성·영하의 부드러움을 느꼈으나 실제 사이즈는 미확인이고 젖은 진흙은 아직 모른다고 밝혔습니다. Colorado 겨울 노면을 한국 모든 산으로 일반화하지 않습니다.',
    },
  ],
  similarShoes: [
    'saucony-peregrine-16',
    'hoka-speedgoat-7',
    'salomon-pulsar',
  ],
  verification: {
    "checkedAt": "2026-11-30",
    "scope": "11월 12일에는 정확 제조사 제품의 소재·구조 명칭과 보존된 RR 원문 발췌를 추가 대조했습니다. 한국 판매 조건·랩 수치·착화 의견은 각 근거의 기존 확인 시점에 한정하며 제품 전체 검증 완료 표지가 아닙니다. / 2026-11-30: RunRepeat 원문의 힐·전족부 스택과 드롭을 확인해 비교 항목에 연결했습니다.",
    "sources": [
      {"label": "머렐 한국 공식몰 어질리티 피크 6 남성 와이드", "url": "https://merrellkorea.co.kr/product/detail.html?product_no=3157", "note": "2026-12-27 머렐 공식몰에 남성 와이드(J00003309W)가 있었습니다. 숫자 폭 표기는 미확인입니다."},
      {
        "label": "한국 공식 kr-merrell-running",
        "url": "https://www.merrellkorea.co.kr/category/running/306/",
        "note": "opened_original_cached_body; 남성AgilityPeak6 일반/와이드 199000,SE/RPT209000/GTX259000 별도변형.스피드아크공용 339000.광폭숫자코드 2E/4E미확인."
      },
      {
        "label": "한국 공식 kr-agility-m",
        "url": "https://www.merrellkorea.co.kr/product/men-agility-peak-6black/2891/category/306/display/1/",
        "note": "opened_original_cached_body; 남성일반BLACK 스타일M26A1-MLC300BLK,SEO모델J00003309,소비자가/판매가 199000.옵션 250~290 5mm단위/300;재입고알림과구매템플릿병존."
      },
      {
        "label": "한국 공식 kr-agility-wide",
        "url": "https://www.merrellkorea.co.kr/product/men-agility-peak-6-wide-widthblack/2892/",
        "note": "opened_original_cached_body; 남성와이드BLACK 스타일M26A1-MLC301BLK,SEO모델J00003309W.199000/199000.옵션 250~290와 300.알파벳W를여성으로해석하지않음,상품명으로와이드명시확인."
      },
      {
        "label": "한국 공식 kr-merrell-w-running",
        "url": "https://m.merrellkorea.co.kr/product/list_thumb.html?cate_no=266",
        "note": "opened_original_cached_body; 여성AgilityPeak6 BLACK199000/199000,VERBENA199000/139300.해당상세접근실패하여여성SKU·폭·상품별사이즈null."
      },
      {
        "label": "RTR 정확 모델 착화",
        "url": "https://www.roadtrailrun.com/2026/01/merrell-agility-peak-6-review-5.html?m=1",
        "note": "실제 테스터·사이즈·노면을 구분한 개인 의견; DOR리뷰가 아님."
      },
      {
        "label": "RunRepeat 동세대 실험실 원문",
        "url": "https://runrepeat.com/merrell-agility-peak-6",
        "note": "공시 일반 검체 정책은 남성 US9. 실제 검체 라벨·폭 미확인. 278g·36.1/24.6mm·11.5mm. RR 낮은 리턴 41.9/47%와 RTR의 부드럽고 반응 좋은 체감은 다른 척도입니다. Traction Lug가 신기술이라는 설명은 RTR댓글에서 전작에도 있었다고 정정됐습니다.0.64 젖은 콘크리트로 바위·흙에서 안 미끄러짐·600km·힐 착지 전용을 보장하지 않습니다."
      },
      {
        "label": "RunRepeat 측정법",
        "url": "https://runrepeat.com/testing-methodology",
        "note": "AC·HA·HC, SA·에너지 리턴, BR·구방식 1~5와 내부/외부 폭을 구분합니다. 일반 정책은 개별 라벨 확인과 다릅니다."
      },
      {
        "label": "한국 공식 가격 HTTP 확인 · M26A1-MLC300BLK",
        "url": "https://www.merrellkorea.co.kr/product/men-agility-peak-6black/2891/category/306/display/1/",
        "note": "2026-11-10 직접 GET/HTTP200; 소비자가 199,000원, 표시 판매/할인가 199,000원. 재고·결제 검증 아님. 실제 HTTP Date: Tue, 10 Nov 2026 00:42:23 GMT"
      },
      {
        "label": "한국 공식 가격 HTTP 확인 · M27A1-MLC301BLK",
        "url": "https://www.merrellkorea.co.kr/product/men-agility-peak-6-wideblack/3157/category/306/display/1/",
        "note": "2026-11-10 직접 GET/HTTP200; 소비자가 199,000원, 표시 판매/할인가 199,000원. 재고·결제 검증 아님. 실제 HTTP Date: Tue, 10 Nov 2026 00:44:14 GMT"
      },
      {
        "label": "제조사 정확 제품 소재 안내 · 2026-11-12",
        "url": "https://www.merrell.com/US/en/agility-peak-6/60949M.html?dwvar_60949M_color=J00003309",
        "note": "미국 J00003309 제품은 FloatPro·전족 보호판·FLEXconnect·Vibram Megagrip을 명시하지만 FloatPro의 고분자를 적지 않습니다. RR의 EVA 설명은 외부 리뷰 근거입니다. 어퍼 TPU와 인솔 PU를 미드솔 원료로 옮기지 않습니다."
      }
    ],
    "limitations": [
      "모델별 임상 예방·치료 등급, 공통 최적 페이스·주행 수명·km당 비용은 미확인으로 제거했습니다.",
      "에디터 평점·1~10점·발볼 및 계절 분류·구매 링크는 모든 항목을 새로 검증한 수치나 임상 효과가 아닙니다.",
      "판매 조건은 확인한 상품·시점에 한정합니다. 미확인을 미출시·단종·전국 재고 없음으로 해석하지 않습니다.",
      "정확한 동세대 DOR 개별 착화 리뷰 미확인. 다른 세대로 대체하지 않음.",
      "정가를 현재 결제 가능 재고와 분리했습니다. 상세 가격의 SKU·성별·시점을 확인하세요.",
      "이번 추가 검토는 소재·구조 출처 구분입니다. 기존 랩 검체 수치·한국 가격·폭·현재 재고·사진 전체를 새로 검증한 것은 아닙니다."
    ]
  },
  price: 199000,
};
