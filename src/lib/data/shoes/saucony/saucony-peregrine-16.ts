import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-10. 확인 범위와 한계는 verification 참조.
export const shoe: Shoe = {
  id: 'saucony-peregrine-16',
  slug: 'saucony-peregrine-16',
  brand: 'Saucony',
  name: '페레그린 16',
  imageCaption: "페레그린 16 사진은 써코니 공식 CARBON/BLACK 상품 사진과 대조했습니다. 사진은 남성 와이드 품번입니다. 사진 품번은 한국 현재 판매 조건을 뜻하지 않습니다.",
  imageSource: {"title":"써코니 공식 상품 갤러리","url":"https://www.saucony.co.kr/product/detail.html?product_no=211"},
  image: '/images/shoes/saucony/peregrine16/side.jpg',
  images: [
    '/images/shoes/saucony/peregrine16/side.jpg',
  ],
  category: '트레일',
  description: 'PWRRUN EVA · PWRRUN+ 인솔 · 전족 플라스틱 Rock Plate 구조의 페레그린 16. RunRepeat 실험실 검체 278g·31.7/26.9mm. 한국 공식 확인 정가 179,000원 (2026-11-10).',
  oneliner: 'PWRRUN EVA · PWRRUN+ 인솔 · 전족 플라스틱 Rock Plate · 278g (RunRepeat 실험실 검체)',
  editorComment: '2026-11-10 원문 재확인. 2026-11-10 09:41~09:44 KST 한국 공식 HTTP 원문 확인: S11066-130 (women·M(일반)) 정가 179,000원·표시 판매/할인가 179,000원; S21067-101 (men·W(와이드)) 정가 179,000원·표시 판매/할인가 179,000원. 정가는 소비자가 필드 기준입니다. 옵션 선택·최종 결제·규격별 재고는 미확인입니다. 쿠폰을 임의 차감하지 않습니다. RR278g·31.7/26.9mm·4.8mm와 RR 재전재 브랜드 271/239g(기준 사이즈 미확인)·32/28mm·4mm, RTR소개 32/28/4와 실제US10 301g을 나눕니다. RR 엄지 70.3mm·사이즈 투표와 Jeff의 여유 있는 앞코·정사이즈 체감은 다른 조건입니다. 러그RR3.5mm·RTR4mm를 구분합니다.0.5mm 국소 마모를 600km로 바꾸거나 0.72 콘크리트 접지로 오르내림 손해 없음·아킬레스 적응 기간을 보장하지 않습니다. 정확 DOR 리뷰는 미확인입니다. RTR Jeff Valliere의 실제 남성US10 검체는 301g이며 정사이즈·조금 여유 있는 앞코와 좋은 고정, 부드럽지만 예측 가능한 폼을 느꼈습니다. 볼더 바위·느슨한 경사·일부 눈/얼음의 초기 시험이고 정식 젖은 조건 시험은 부족했습니다. 젖은 바위 호평의 관찰과 예측을 구분합니다. RR 내부 최광폭 96.9mm·엄지 70.3mm·높이 27.4mm입니다. 한국 여성·와이드의 치수로 직접 대입하지 말고 실제 길이·발가락 위 공간·힐 고정을 확인하세요. 자체 착화 후기가 아닌 원문 기반 에디터 분석입니다.',
  tags: [
    '트레일',
    '비브람',
    '경량',
    '기술적 지형',
  ],
  specs: {
    weight: 278,
    drop: 4.8,
  },
  biomechanics: {
    stackHeight: {
      heel: 31.7,
      forefoot: 26.9,
    },
    drop: 4.8,
    carbonPlate: false,
    plateType: 'Forefoot plastic rock plate',
    midsoleType: 'PWRRUN EVA · PWRRUN+ 인솔 · 전족 플라스틱 Rock Plate',
  },
  koreanFootFit: { wideOptions: true },
  priceAnalysis: {
    priceTier: 'mid',
    alternatives: [
      'saucony-xodus-ultra-4',
      'hoka-speedgoat-7',
      'salomon-ultra-glide-4',
    ],
    msrp: 179000,
  },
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
    'PWRRUN EVA · PWRRUN+ 인솔 · 전족 플라스틱 Rock Plate',
    '278g · 31.7/26.9mm · 드롭 4.8mm (RunRepeat 실험실 검체)',
    '전족의 가벼운 플라스틱 록플레이트는 카본이 아닙니다. Vibram Megagrip과 플레이트 존재만으로 모든 바위·진흙 접지를 보장하지 않습니다.',
    'RR 내부 최광폭 96.9mm·엄지 70.3mm·높이 27.4mm입니다. 한국 여성·와이드의 치수로 직접 대입하지 말고 실제 길이·발가락 위 공간·힐 고정을 확인하세요.',
  ],
  reviews: [
    {
      userType: '원문 기반 에디터 분석',
      source: 'editor',
      sourceUrl: 'https://runrepeat.com/saucony-peregrine-16',
      text: 'RR278g·31.7/26.9mm·4.8mm와 RR 재전재 브랜드 271/239g(기준 사이즈 미확인)·32/28mm·4mm, RTR소개 32/28/4와 실제US10 301g을 나눕니다. RR 엄지 70.3mm·사이즈 투표와 Jeff의 여유 있는 앞코·정사이즈 체감은 다른 조건입니다. 러그RR3.5mm·RTR4mm를 구분합니다.0.5mm 국소 마모를 600km로 바꾸거나 0.72 콘크리트 접지로 오르내림 손해 없음·아킬레스 적응 기간을 보장하지 않습니다.',
    },
    {
      userType: '외부 착화 의견 요약 · Road Trail Run',
      source: 'editor',
      sourceUrl: 'https://www.roadtrailrun.com/2025/12/saucony-peregrine16-review-vibram-and.html',
      text: '정확 DOR 리뷰는 미확인입니다. RTR Jeff Valliere의 실제 남성US10 검체는 301g이며 정사이즈·조금 여유 있는 앞코와 좋은 고정, 부드럽지만 예측 가능한 폼을 느꼈습니다. 볼더 바위·느슨한 경사·일부 눈/얼음의 초기 시험이고 정식 젖은 조건 시험은 부족했습니다. 젖은 바위 호평의 관찰과 예측을 구분합니다.',
    },
  ],
  detailedSpecs: {
    weight: '278g (RunRepeat 실험실 검체). RR278g·31.7/26.9mm·4.8mm와 RR 재전재 브랜드 271/239g(기준 사이즈 미확인)·32/28mm·4mm, RTR소개 32/28/4와 실제US10 301g을 나눕니다.',
    stackHeight: '31.7/26.9mm (RunRepeat 실험실 검체, 힐/전족부). 출처별 다른 공시는 무게 항목 참조.',
    drop: '4.8mm (RunRepeat 실험실 검체). RR278g·31.7/26.9mm·4.8mm와 RR 재전재 브랜드 271/239g(기준 사이즈 미확인)·32/28mm·4mm, RTR소개 32/28/4와 실제US10 301g을 나눕니다.',
    midsole: 'PWRRUN EVA · PWRRUN+ 인솔 · 전족 플라스틱 Rock Plate. 주폼 31.3AC, 힐/전족부 SA 124/106·에너지 리턴 58.1/64.5%. RR 엄지 70.3mm·사이즈 투표와 Jeff의 여유 있는 앞코·정사이즈 체감은 다른 조건입니다. 러그RR3.5mm·RTR4mm를 구분합니다.0.5mm 국소 마모를 600km로 바꾸거나 0.72 콘크리트 접지로 오르내림 손해 없음·아킬레스 적응 기간을 보장하지 않습니다.',
    plate: '전족의 가벼운 플라스틱 록플레이트는 카본이 아닙니다. Vibram Megagrip과 플레이트 존재만으로 모든 바위·진흙 접지를 보장하지 않습니다.',
    width: 'RR 내부 최광폭 96.9mm·엄지 부위 70.3mm·높이 27.4mm. RR 내부 최광폭 96.9mm·엄지 70.3mm·높이 27.4mm입니다. 한국 여성·와이드의 치수로 직접 대입하지 말고 실제 길이·발가락 위 공간·힐 고정을 확인하세요. 2026-12-27 써코니 공식몰의 남성 와이드(S21067-101)는 전 사이즈 품절이었습니다. 여성 와이드는 찾지 못했습니다.',
    durability: '검증된 공통 수명 km 미확인. 국소 마모·짧은 착화 후기를 주행 수명으로 환산하지 않습니다.',
    price: '2026-11-10 09:41~09:44 KST 한국 공식 HTTP 원문 확인: S11066-130 (women·M(일반)) 정가 179,000원·표시 판매/할인가 179,000원; S21067-101 (men·W(와이드)) 정가 179,000원·표시 판매/할인가 179,000원. 정가는 소비자가 필드 기준입니다. 옵션 선택·최종 결제·규격별 재고는 미확인입니다. 쿠폰을 임의 차감하지 않습니다.',
  },
  similarShoes: [
    'saucony-xodus-ultra-4',
    'hoka-speedgoat-7',
    'adidas-terrex-agravic-4',
  ],
  purchaseLinks: [
    {
      store: '네이버',
      url: 'https://search.shopping.naver.com/search/all?query=써코니+페레그린+16',
      note: '네이버 쇼핑 검색 결과로 이동합니다. 특정 판매 상품·색상·폭·사이즈·가격·재고를 확인한 링크는 아닙니다.',
    },
  ],
  verification: {
    checkedAt: '2026-11-10',
    scope: '한국 상품 조건, 해외 실험실·제조사 공시와 외부 착화 의견의 확인 범위를 구분했습니다. 제품 전체 검증 완료 표지가 아닙니다.',
    sources: [
      {"label": "써코니 한국 공식몰 페레그린 16 남성 와이드", "url": "https://saucony.co.kr/product/detail.html?product_no=211", "note": "2026-12-27 써코니 공식몰의 남성 와이드(S21067-101)는 전 사이즈 품절이었습니다. 여성 와이드는 찾지 못했습니다."},
      {
        label: '한국 공식 kr-peregrine-list',
        url: 'https://saucony.co.kr/category/%ED%8E%98%EB%A0%88%EA%B7%B8%EB%A6%B0/158/',
        note: 'opened_original_cached_body; 여성S11066-130/남성와이드S21067-101 정가 179000,할인 161100. 할인공시 2026-09-28~10-26으로 조사일 이전 종료;현재할인으로 쓰지않음.',
      },
      {
        label: '한국 공식 kr-peregrine-w',
        url: 'https://saucony.co.kr/product/detail.html?cate_no=158&display_group=1&product_no=212',
        note: 'opened_original_cached_body; 여성AQUA/CITRON,S11066-130,발볼 M(일반),179000/161100,옵션 220~255. 구매/품절동시템플릿;실시간활성미검증.',
      },
      {
        label: 'RTR 정확 모델 착화',
        url: 'https://www.roadtrailrun.com/2025/12/saucony-peregrine16-review-vibram-and.html',
        note: '실제 테스터·사이즈·노면을 구분한 개인 의견; DOR리뷰가 아님.',
      },
      {
        label: 'RunRepeat 동세대 실험실 원문',
        url: 'https://runrepeat.com/saucony-peregrine-16',
        note: '공시 일반 검체 정책은 남성 US9. 실제 검체 라벨·폭 미확인. 278g·31.7/26.9mm·4.8mm. RR 엄지 70.3mm·사이즈 투표와 Jeff의 여유 있는 앞코·정사이즈 체감은 다른 조건입니다. 러그RR3.5mm·RTR4mm를 구분합니다.0.5mm 국소 마모를 600km로 바꾸거나 0.72 콘크리트 접지로 오르내림 손해 없음·아킬레스 적응 기간을 보장하지 않습니다.',
      },
      {
        label: 'RunRepeat 측정법',
        url: 'https://runrepeat.com/testing-methodology',
        note: 'AC·HA·HC, SA·에너지 리턴, BR·구방식 1~5와 내부/외부 폭을 구분합니다. 일반 정책은 개별 라벨 확인과 다릅니다.',
      },
      {
        label: '한국 공식 가격 HTTP 확인 · S11066-130',
        url: 'https://saucony.co.kr/product/detail.html?cate_no=158&display_group=1&product_no=212',
        note: '2026-11-10 직접 GET/HTTP200; 소비자가 179,000원, 표시 판매/할인가 179,000원. 재고·결제 검증 아님. 실제 HTTP Date: Tue, 10 Nov 2026 00:41:57 GMT',
      },
      {
        label: '한국 공식 가격 HTTP 확인 · S21067-101',
        url: 'https://saucony.co.kr/product/detail.html?cate_no=158&display_group=1&product_no=211',
        note: '2026-11-10 직접 GET/HTTP200; 소비자가 179,000원, 표시 판매/할인가 179,000원. 재고·결제 검증 아님. 실제 HTTP Date: Tue, 10 Nov 2026 00:42:23 GMT',
      },
    ],
    limitations: [
      '모델별 임상 예방·치료 등급, 공통 최적 페이스·주행 수명·km당 비용은 미확인으로 제거했습니다.',
      '에디터 평점·1~10점·발볼 및 계절 분류·구매 링크는 모든 항목을 새로 검증한 수치나 임상 효과가 아닙니다.',
      '판매 조건은 확인한 상품·시점에 한정합니다. 미확인을 미출시·단종·전국 재고 없음으로 해석하지 않습니다.',
      '정확한 동세대 DOR 개별 착화 리뷰 미확인. 다른 세대로 대체하지 않음.',
      '정가를 현재 결제 가능 재고와 분리했습니다. 상세 가격의 SKU·성별·시점을 확인하세요.',
    ],
  },
  price: 179000,
};
