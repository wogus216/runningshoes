import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-09. 확인 범위와 한계는 verification 참조.
export const shoe: Shoe = {
  id: 'asics-gel-venture-10',
  slug: 'asics-gel-venture-10',
  priceCheck: {
    "kind": "unconfirmed",
    "checkedAt": "2026-11-24",
    "url": "https://asics.co.kr/goods/search?search_text=%EC%A0%A4%20%EB%B2%A4%EC%B3%90%2010",
    "note": "한국 공식 검색에서 확인한 여성 방수형의 가격은 일반형과 구분했습니다."
  },
  brand: 'Asics',
  name: '젤 벤처 10',
  imageCaption: "젤 벤처 10 사진은 ASICS 공식 이미지 서버의 1012B759-700 제품 사진과 대조했습니다. 공식 색상명과 한국 현재 판매 옵션은 확인되지 않았습니다.",
  imageSource: {"title":"ASICS 공식 제품 자료","url":"https://outlet.asics.com/on/demandware.static/-/Library-Sites-shared-eu-library/default/dw2e6c34cf/ASICS/Fiche%20produit%20relative%20aux%20qualit%C3%A9s%20et%20caract%C3%A9ristiques%20environnementales%20Chaussures%20-%202025.pdf"},
  image: '/images/shoes/asics/gelventure10/side.webp',
  images: [
    '/images/shoes/asics/gelventure10/side.webp',
    '/images/shoes/asics/gelventure10/front.webp',
    '/images/shoes/asics/gelventure10/back.webp',
    '/images/shoes/asics/gelventure10/outsole.webp',
  ],
  category: '트레일',
  description: 'Amplifoam · 기본 비방수형 구조의 젤 벤처 10. RunRepeat 실험실 검체 322g·35.3/23.3mm. 한국 현재 정가 미확인.',
  oneliner: 'Amplifoam · 기본 비방수형 · 322g (RunRepeat 실험실 검체)',
  editorComment: '2026-11-09 원문 재확인. 한국 현재 공식 검색은 여성 WATERPROOF 1012B760.002만 확인돼 기본 비방수형의 현행 정가·SKU·성별·폭·재고는 미확인입니다. 방수형의 정가 109,000원·판매 87,200원·공시 325g을 기본형에 대입하지 않습니다. 검색 미노출을 전체 단종이나 한국 미출시 확정으로 해석하지 않습니다. RR 브랜드 메타의 33.5/23.5mm·10mm·남성 323g/여성 274g(기준 사이즈 미확인)과 RR 기본형 실측 322g·35.3/23.3mm·12mm를 구분합니다. 한국 방수형 325g은 다른 상품입니다. 36.5AC는 중창 경도, 86.4HC는 아웃솔 경도이며 같은 단위가 아닙니다. 러그 3.7mm·고무 경도는 젖은 바위 접지 계수가 아니며 현재 전족 접지 계수는 미확인입니다. 구방식 비틀림 4/5·통기 4/5를 Nm·BR로 변환하지 않고 저온 변화 42%·마모 0.6mm를 겨울 안전·500km 수명으로 해석하지 않습니다. 정확한 젤 벤처 10 기본형의 DOR 개별 착화 리뷰는 확인하지 못했습니다. RR의 독자 사이즈 투표 ‘half size small’을 모든 발의 반업 처방으로 쓰지 않습니다. 한국 기본형 현재 가격을 확인하지 못해 89,000원 입문 최저가·km당 최저 비용 주장을 철회했습니다. RR 내부 최광폭 92.7mm·엄지 67.5mm·높이 30.6mm는 서로 다른 위치입니다. 한국 기본형의 현재 와이드 SKU와 문자 폭 코드는 미확인입니다. 자체 착화 후기가 아닌 원문 기반 에디터 분석입니다.',
  tags: [
    '트레일',
    '입문',
  ],
  specs: {
    weight: 322,
    drop: 12,
  },
  biomechanics: {
    stackHeight: {
      heel: 35.3,
      forefoot: 23.3,
    },
    drop: 12,
    carbonPlate: false,
    plateType: null,
    midsoleType: 'Amplifoam · 기본 비방수형',
  },
  koreanFootFit: {
  },
  targetUsers: {
    recommended: [
      '기본형과 방수형의 상품명을 구분해 구매 조건을 확인하려는 러너',
      '실제 사용할 흙길·노면과 앞코 고정을 비교하려는 러너',
    ],
    notRecommended: [
      '기본형 실측과 방수형 판매 정보가 혼용된 매물',
      '확인되지 않은 젖은 노면 접지·가격만으로 구매하려는 경우',
    ],
  },
  features: [
    'Amplifoam · 기본 비방수형',
    '322g · 35.3/23.3mm · 드롭 12mm (RunRepeat 실험실 검체)',
    'RR 기본형의 비플레이트 구조. 방수형·다른 세대의 구조를 이 검체에 전용하지 않습니다.',
    'RR 내부 최광폭 92.7mm·엄지 67.5mm·높이 30.6mm는 서로 다른 위치입니다. 한국 기본형의 현재 와이드 SKU와 문자 폭 코드는 미확인입니다.',
  ],
  priceAnalysis: {
    priceTier: 'budget',
    alternatives: [
      'adidas-terrex-agravic-4',
    ],
  },
  detailedSpecs: {
    weight: '322g (RunRepeat 실험실 검체). RR 브랜드 메타의 33.5/23.5mm·10mm·남성 323g/여성 274g(기준 사이즈 미확인)과 RR 기본형 실측 322g·35.3/23.3mm·12mm를 구분합니다. 한국 방수형 325g은 다른 상품입니다.',
    stackHeight: '35.3/23.3mm (RunRepeat 실험실 검체, 힐/전족부). 출처별 다른 공시는 무게 항목 참조.',
    drop: '12mm (RunRepeat 실험실 검체). RR 브랜드 메타의 33.5/23.5mm·10mm·남성 323g/여성 274g(기준 사이즈 미확인)과 RR 기본형 실측 322g·35.3/23.3mm·12mm를 구분합니다. 한국 방수형 325g은 다른 상품입니다.',
    midsole: 'Amplifoam · 기본 비방수형. 주폼 36.5AC, 힐/전족부 SA 105/79·에너지 리턴 52.8/52.7%. 36.5AC는 중창 경도, 86.4HC는 아웃솔 경도이며 같은 단위가 아닙니다. 러그 3.7mm·고무 경도는 젖은 바위 접지 계수가 아니며 현재 전족 접지 계수는 미확인입니다. 구방식 비틀림 4/5·통기 4/5를 Nm·BR로 변환하지 않고 저온 변화 42%·마모 0.6mm를 겨울 안전·500km 수명으로 해석하지 않습니다.',
    plate: 'RR 기본형의 비플레이트 구조. 방수형·다른 세대의 구조를 이 검체에 전용하지 않습니다.',
    width: 'RR 내부 최광폭 92.7mm·엄지 부위 67.5mm·높이 30.6mm. RR 내부 최광폭 92.7mm·엄지 67.5mm·높이 30.6mm는 서로 다른 위치입니다. 한국 기본형의 현재 와이드 SKU와 문자 폭 코드는 미확인입니다.',
    durability: '검증된 공통 수명 km 미확인. 국소 마모·짧은 착화 후기를 주행 수명으로 환산하지 않습니다.',
    price: '한국 현재 공식 검색은 여성 WATERPROOF 1012B760.002만 확인돼 기본 비방수형의 현행 정가·SKU·성별·폭·재고는 미확인입니다. 방수형의 정가 109,000원·판매 87,200원·공시 325g을 기본형에 대입하지 않습니다. 검색 미노출을 전체 단종이나 한국 미출시 확정으로 해석하지 않습니다.',
  },
  reviews: [
    {
      userType: '원문 기반 에디터 분석',
      source: 'editor',
      sourceUrl: 'https://runrepeat.com/asics-gel-venture-10',
      text: 'RR 브랜드 메타의 33.5/23.5mm·10mm·남성 323g/여성 274g(기준 사이즈 미확인)과 RR 기본형 실측 322g·35.3/23.3mm·12mm를 구분합니다. 한국 방수형 325g은 다른 상품입니다. 36.5AC는 중창 경도, 86.4HC는 아웃솔 경도이며 같은 단위가 아닙니다. 러그 3.7mm·고무 경도는 젖은 바위 접지 계수가 아니며 현재 전족 접지 계수는 미확인입니다. 구방식 비틀림 4/5·통기 4/5를 Nm·BR로 변환하지 않고 저온 변화 42%·마모 0.6mm를 겨울 안전·500km 수명으로 해석하지 않습니다.',
    },
    {
      userType: '원문 기반 확인 범위 · 착화 후기 미확인',
      source: 'editor',
      sourceUrl: 'https://runrepeat.com/asics-gel-venture-10',
      text: '정확한 젤 벤처 10 기본형의 DOR 개별 착화 리뷰는 확인하지 못했습니다. RR의 독자 사이즈 투표 ‘half size small’을 모든 발의 반업 처방으로 쓰지 않습니다. 한국 기본형 현재 가격을 확인하지 못해 89,000원 입문 최저가·km당 최저 비용 주장을 철회했습니다.',
    },
  ],
  similarShoes: [
    'adidas-terrex-agravic-4',
  ],
  relatedPosts: [
    {
      slug: 'running-shoe-midsole-foam-guide-2026',
      title: '러닝화 미드솔 폼 읽는 법: 재료·발포 공정·상품명을 구분하자',
    },
  ],
  verification: {
    checkedAt: '2026-11-09',
    scope: '한국 상품 조건, 해외 실험실·제조사 공시와 외부 착화 의견의 확인 범위를 구분했습니다. 제품 전체 검증 완료 표지가 아닙니다.',
    sources: [
      {
        label: 'ASICS 한국 기본형 검색 확인 범위',
        url: 'https://asics.co.kr/goods/search?search_text=%EC%A0%A4%20%EB%B2%A4%EC%B3%90%2010',
        note: '기본형 현재 상품 조건 미확인. 여성 방수형과 구분.',
      },
      {
        label: 'ASICS 한국 기본형 검색 확인 범위',
        url: 'https://asics.co.kr/goods/search?search_text=%EC%A0%A4%20%EB%B2%A4%EC%B2%98%2010',
        note: '기본형 현재 상품 조건 미확인. 여성 방수형과 구분.',
      },
      {
        label: 'ASICS 한국 기본형 검색 확인 범위',
        url: 'https://asics.co.kr/goods/search?search_text=%EB%B2%A4%EC%B3%90',
        note: '기본형 현재 상품 조건 미확인. 여성 방수형과 구분.',
      },
      {
        label: 'RunRepeat 동세대 실험실 원문',
        url: 'https://runrepeat.com/asics-gel-venture-10',
        note: '공시 일반 검체 정책은 남성 US9. 실제 검체 라벨·폭 미확인. 322g·35.3/23.3mm·12mm. 36.5AC는 중창 경도, 86.4HC는 아웃솔 경도이며 같은 단위가 아닙니다. 러그 3.7mm·고무 경도는 젖은 바위 접지 계수가 아니며 현재 전족 접지 계수는 미확인입니다. 구방식 비틀림 4/5·통기 4/5를 Nm·BR로 변환하지 않고 저온 변화 42%·마모 0.6mm를 겨울 안전·500km 수명으로 해석하지 않습니다.',
      },
      {
        label: 'RunRepeat 측정법',
        url: 'https://runrepeat.com/testing-methodology',
        note: 'AC·HA·HC, SA·에너지 리턴, BR·구방식 1~5와 내부/외부 폭을 구분합니다. 일반 정책은 개별 라벨 확인과 다릅니다.',
      },
    ],
    limitations: [
      '모델별 임상 예방·치료 등급, 공통 최적 페이스·주행 수명·km당 비용은 미확인으로 제거했습니다.',
      '에디터 평점·1~10점·발볼 및 계절 분류·구매 링크는 모든 항목을 새로 검증한 수치나 임상 효과가 아닙니다.',
      '판매 조건은 확인한 상품·시점에 한정합니다. 미확인을 미출시·단종·전국 재고 없음으로 해석하지 않습니다.',
      '정확한 동세대 DOR 개별 착화 리뷰 미확인. 다른 세대로 대체하지 않음.',
    ],
  },
};
