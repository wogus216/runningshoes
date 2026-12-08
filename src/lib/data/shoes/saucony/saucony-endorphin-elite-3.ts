import type { Shoe } from '@/types/shoe';

// 원문 재확인:2026-11-10. 확인 범위와 한계는 verification 참조.
export const shoe: Shoe = {
  id: 'saucony-endorphin-elite-3',
  slug: 'saucony-endorphin-elite-3',
  brand: 'Saucony',
  name: '엔돌핀 엘리트 3',
  imageCaption: "2026-11-11 써코니 코리아 공식 갤러리의 엔돌핀 엘리트 3 S100981-1021(WHITE/MULTI) 사진입니다. 사진 품번은 현재 선택 가능한 사이즈·재고를 뜻하지 않습니다.",
  imageSource: { title: "써코니 코리아 공식 상품 갤러리", url: "https://www.saucony.co.kr/product/detail.html?product_no=479" },
  image: '/images/shoes/saucony/endorphinelite3/side.webp',
  images: [
    '/images/shoes/saucony/endorphinelite3/side.webp',
    '/images/shoes/saucony/endorphinelite3/angle.webp',
    '/images/shoes/saucony/endorphinelite3/top.webp',
  ],
  category: '레이싱',
  price: 369000,
  description: 'IncrediRUN · 분기·슬롯형 카본 구조의 엔돌핀 엘리트 3. RunRepeat 실험실 검체 210g·39.8/34.1mm. 한국 공식 S100981-1021 정가 369,000원(11/13 선택 상품).',
  oneliner: 'IncrediRUN · 분기·슬롯형 카본 · 210g (RunRepeat 실험실 검체)',
  editorComment: '2026-11-10 원문 재확인. 2026-11-13 한국 공식 공용 일반형 S100981-1021의 정가 369,000원, 표시 판매가 369,000원을 본문에서 확인했습니다. 해당 품번의 정가와 할인 가격을 구분하며 다른 성별·색상·폭·특별판의 동일 가격이나 실제 재고·결제 가능 여부를 뜻하지 않습니다. DOR 소개 207g(남성 US9)/184g(여성 US8)·39.5/31.5mm·8mm와 RR210g·39.8/34.1mm·5.7mm, 한국 204g(기준 사이즈 미공시)을 구분합니다. DOR 인솔 비분리와 RR 분리 가능은 상충합니다. RR 늦은 로커와 Andrea의 이른 로커 체감도 나눕니다. non-Newtonian은 제조사 주장으로 귀속하며 임상 물성이 아닙니다. 힐 카운터 부재만으로 아킬레스·하글런드에 최선이라고 보장하지 않습니다. DOR 직접 403 이후 검색에 노출된 원문 캐시를 확인했습니다. DOR Matt(남성 US10·실측 223g)는 조금 밀착되지만 늘어나는 어퍼와 바운스를 좋아했으나 회전 때 미끄러짐·제어 한계를 적었습니다. Andrea는 반 사이즈 올려 편한 사각형 앞코·힐 고정을 느꼈지만 빠른 코너에서 튕겨 나가는 듯했습니다. Andrea의 실제 숫자 사이즈는 미확인입니다. RR 내부 최광폭 93.8mm·엄지 71.8mm·높이 27.5mm입니다. 전체 발 적합성이나 한국 와이드 규격으로 바꾸지 말고 실제 길이·높이·고정을 함께 확인하세요. 자체 착화 후기가 아닌 원문 기반 에디터 분석입니다.',
  tags: [
    '레이싱',
    '카본',
    '엘리트',
    '슈퍼화',
    '에너지 리턴',
  ],
  specs: {
    weight: 210,
    drop: 5.7,
  },
  biomechanics: {
    stackHeight: {
      heel: 39.8,
      forefoot: 34.1,
    },
    drop: 5.7,
    carbonPlate: true,
    plateType: 'Slotted/forked carbon plate',
    midsoleType: 'IncrediRUN · 분기·슬롯형 카본',
  },
  koreanFootFit: {
  },
  targetUsers: {
    recommended: [
      '실제 규격에서 앞코·중족·힐 고정을 비교하려는 러너',
      '공시와 독립 랩·개인 체감의 차이를 확인하려는 러너',
    ],
    notRecommended: [
      '시착에서 압박·마찰이나 불편한 전환이 남는 경우',
      '국소 마모·개인 경험을 공통 수명이나 임상 효과로 읽는 경우',
    ],
  },
  features: [
    'IncrediRUN · 분기·슬롯형 카본',
    '210g · 39.8/34.1mm · 드롭 5.7mm (RunRepeat 실험실 검체)',
    'RR은 분기형·스푼형, DOR은 fluted 카본으로 설명합니다. 카본의 형상과 전체 폼의 부드러움을 별도로 읽습니다.',
    'RR 내부 최광폭 93.8mm·엄지 71.8mm·높이 27.5mm입니다. 전체 발 적합성이나 한국 와이드 규격으로 바꾸지 말고 실제 길이·높이·고정을 함께 확인하세요.',
  ],
  priceAnalysis: {
    priceTier: 'super-premium',
    alternatives: [
      'nike-alphafly-3',
      'asics-metaspeed-sky-plus',
      'adidas-adios-pro-4',
    ],
  },
  detailedSpecs: {
    weight: '210g (RunRepeat 실험실 검체). DOR 소개 207g(남성 US9)/184g(여성 US8)·39.5/31.5mm·8mm와 RR210g·39.8/34.1mm·5.7mm, 한국 204g(기준 사이즈 미공시)을 구분합니다.',
    stackHeight: '39.8/34.1mm (RunRepeat 실험실 검체, 힐/전족부). 출처별 다른 공시는 무게 항목 참조.',
    drop: '5.7mm (RunRepeat 실험실 검체). DOR 소개 207g(남성 US9)/184g(여성 US8)·39.5/31.5mm·8mm와 RR210g·39.8/34.1mm·5.7mm, 한국 204g(기준 사이즈 미공시)을 구분합니다.',
    midsole: 'IncrediRUN · 분기·슬롯형 카본. 주폼 15.5AC, 힐/전족부 SA 160/131·에너지 리턴 80.6/81%. DOR 인솔 비분리와 RR 분리 가능은 상충합니다. RR 늦은 로커와 Andrea의 이른 로커 체감도 나눕니다. non-Newtonian은 제조사 주장으로 귀속하며 임상 물성이 아닙니다. 힐 카운터 부재만으로 아킬레스·하글런드에 최선이라고 보장하지 않습니다.',
    plate: 'RR은 분기형·스푼형, DOR은 fluted 카본으로 설명합니다. 카본의 형상과 전체 폼의 부드러움을 별도로 읽습니다.',
    width: 'RR 내부 최광폭 93.8mm·엄지 부위 71.8mm·높이 27.5mm. RR 내부 최광폭 93.8mm·엄지 71.8mm·높이 27.5mm입니다. 전체 발 적합성이나 한국 와이드 규격으로 바꾸지 말고 실제 길이·높이·고정을 함께 확인하세요.',
    durability: '검증된 공통 수명 km 미확인. 국소 마모·짧은 착화 후기를 주행 수명으로 환산하지 않습니다.',
    price: '2026-11-13 한국 공식 공용 일반형 S100981-1021의 정가 369,000원, 표시 판매가 369,000원을 본문에서 확인했습니다. 해당 품번의 정가와 할인 가격을 구분하며 다른 성별·색상·폭·특별판의 동일 가격이나 실제 재고·결제 가능 여부를 뜻하지 않습니다.',
  },
  reviews: [
    {
      userType: '원문 기반 에디터 분석',
      source: 'editor',
      sourceUrl: 'https://runrepeat.com/saucony-endorphin-elite-3',
      text: 'DOR 소개 207g(남성 US9)/184g(여성 US8)·39.5/31.5mm·8mm와 RR210g·39.8/34.1mm·5.7mm, 한국 204g(기준 사이즈 미공시)을 구분합니다. DOR 인솔 비분리와 RR 분리 가능은 상충합니다. RR 늦은 로커와 Andrea의 이른 로커 체감도 나눕니다. non-Newtonian은 제조사 주장으로 귀속하며 임상 물성이 아닙니다. 힐 카운터 부재만으로 아킬레스·하글런드에 최선이라고 보장하지 않습니다.',
    },
    {
      userType: '외부 착화 의견 요약 · Doctors of Running',
      source: 'editor',
      sourceUrl: 'https://www.doctorsofrunning.com/saucony-endorphin-elite-3-review-2026/',
      text: 'DOR 직접 403 이후 검색에 노출된 원문 캐시를 확인했습니다. DOR Matt(남성 US10·실측 223g)는 조금 밀착되지만 늘어나는 어퍼와 바운스를 좋아했으나 회전 때 미끄러짐·제어 한계를 적었습니다. Andrea는 반 사이즈 올려 편한 사각형 앞코·힐 고정을 느꼈지만 빠른 코너에서 튕겨 나가는 듯했습니다. Andrea의 실제 숫자 사이즈는 미확인입니다.',
    },
  ],
  similarShoes: [
    'saucony-endorphin-elite-2',
    'nike-alphafly-3',
    'asics-metaspeed-sky-plus',
    'adidas-adios-pro-4',
  ],
  relatedPosts: [
    {
      slug: 'running-shoe-plate-guide-2026',
      title: '러닝화 플레이트 읽는 법 — 판·로드·소재·최신 대회 규정',
    },
  ],
  purchaseLinks: [
    {
      "store": "네이버",
      "url": "https://naver.me/5394IQWo",
      "note": "2026-11-13 판매 페이지 확인: 엔돌핀 엘리트 3 S100981 판매 제목·기본 상품정보를 확인했습니다. 색상별 전체 품번과 성별은 별도 확인하세요. 선택 사이즈·최종 가격·현재 재고와 결제 가능 여부는 판매처에서 확인하세요."
    }
  ],
  verification: {
    checkedAt: '2026-11-13',
    scope: '한국 상품 조건, 해외 실험실·제조사 공시와 외부 착화 의견의 확인 범위를 구분했습니다. 제품 전체 검증 완료 표지가 아닙니다. / 2026-11-13 후속: 정확 한국 품번의 정가·표시 판매가만 재확인. 기존 랩·리뷰·타 색상·성별·폭의 새 검증 아님.',
    sources: [
      {
        "url": "https://saucony.co.kr/product/detail.html?cate_no=1&display_group=2&product_no=479",
        "note": "2026-11-13 한국 공식 공용 일반형 S100981-1021의 정가 369,000원, 표시 판매가 369,000원을 본문에서 확인했습니다. 해당 품번의 정가와 할인 가격을 구분하며 다른 성별·색상·폭·특별판의 동일 가격이나 실제 재고·결제 가능 여부를 뜻하지 않습니다. 가격 후속 대조이며 기존 측정·실착 원문 확인일은 별도입니다.",
        "label": "한국 공식 선택 품번 정가·할인가 재확인 · 2026-11-13"
      },
      {
        "label": "kr-elite3",
        "url": "https://saucony.co.kr/product/detail.html?cate_no=1&display_group=2&product_no=479",
        "note": "original_opened_cached_web; S100981-1021 공용 WHITE/MULTI M(일반),369000;220–300,7.0oz(204g)사이즈미공시;40mm폼/슬롯카본 제조사설명."
      },
      {
        "label": "RunRepeat 동세대 실험실 원문",
        "url": "https://runrepeat.com/saucony-endorphin-elite-3",
        "note": "공시 일반 검체 정책은 남성 US9. 실제 검체 라벨·폭 미확인. 210g·39.8/34.1mm·5.7mm. DOR 인솔 비분리와 RR 분리 가능은 상충합니다. RR 늦은 로커와 Andrea의 이른 로커 체감도 나눕니다. non-Newtonian은 제조사 주장으로 귀속하며 임상 물성이 아닙니다. 힐 카운터 부재만으로 아킬레스·하글런드에 최선이라고 보장하지 않습니다."
      },
      {
        "label": "Doctors of Running 동세대 원문",
        "url": "https://www.doctorsofrunning.com/saucony-endorphin-elite-3-review-2026/",
        "note": "DOR 소개 207g(남성 US9)/184g(여성 US8)·39.5/31.5mm·8mm와 RR210g·39.8/34.1mm·5.7mm, 한국 204g(기준 사이즈 미공시)을 구분합니다."
      },
      {
        "label": "RunRepeat 측정법",
        "url": "https://runrepeat.com/testing-methodology",
        "note": "AC·HA·HC, SA·에너지 리턴, BR·구방식 1~5와 내부/외부 폭을 구분합니다. 일반 정책은 개별 라벨 확인과 다릅니다."
      }
    ],
    limitations: [
      '모델별 임상 예방·치료 등급, 공통 최적 페이스·주행 수명·km당 비용은 미확인으로 제거했습니다.',
      '에디터 평점·1~10점·발볼 및 계절 분류·구매 링크는 모든 항목을 새로 검증한 수치나 임상 효과가 아닙니다.',
      '판매 조건은 확인한 상품·시점에 한정합니다. 미확인을 미출시·단종·전국 재고 없음으로 해석하지 않습니다.',
    ],
  },
};
