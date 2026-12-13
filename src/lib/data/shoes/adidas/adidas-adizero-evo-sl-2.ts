import type { Shoe } from '@/types/shoe';

const koreaWhite = 'https://www.adidas.co.kr/아디제로-evo-sl-2/KK3188.html';
const koreaBlack = 'https://www.adidas.co.kr/아디제로-evo-sl-2/KK3189.html';
const koreaNardo = 'https://www.adidas.co.kr/아디제로-evo-sl-2/LB0593.html';
const brand = 'https://news.adidas.com/SportsBrandCombinedCategory/the-next-evolution-of-fast--adidas-introduces-adizero-evo-sl-2/S/2d388d22-06eb-437d-b651-2c28f8ad55ed';
const lab = 'https://runrepeat.com/adidas-adizero-evo-sl-2';
const foamInterview = 'https://www.nicekicks.com/adidas-adizero-evo-sl-2-everything-you-need-to-know/';
const trailRun = 'https://www.roadtrailrun.com/2026/11/adidas-adizero-evo-sl-2-initial-review.html';
const runningChannel = 'https://therunningchannel.com/adidas-evo-sl-2-stats-first-run/';
const doctors = 'https://www.doctorsofrunning.com/adidas-adizero-evo-sl-2-review/';

export const shoe: Shoe = {
  id: 'adidas-adizero-evo-sl-2',
  slug: 'adidas-adizero-evo-sl-2',
  brand: 'Adidas',
  name: '아디제로 EVO SL 2',
  category: '데일리',
  status: 'new',
  image: '/images/shoes/adidas/evosl2/side.webp',
  images: [
    '/images/shoes/adidas/evosl2/side.webp',
    '/images/shoes/adidas/evosl2/angle.webp',
  ],
  imageSource: { title: '아디다스 코리아 공식 상품 갤러리', url: koreaWhite },
  imageCaption: '아디다스 코리아 공식 갤러리의 화이트 KK3188 측면·앞 사선 제품 사진입니다. 랩 검체 색상과는 다를 수 있습니다.',
  price: 209000,
  description: '조깅과 템포를 겸하는 경량 로드 트레이너. 양옆이 연결된 설포와 새 밑창을 더했고, 한국 공식몰 정가는 1세대 기본 메쉬와 같은 209,000원입니다.',
  oneliner: '랩 실측 213g. 중족부를 보강한 경량 데일리·템포 트레이너',
  editorComment: '2026년 12월 1일 글로벌 출시된 신상이라 장기 내구성과 국내 와이드 출시는 아직 확인되지 않았고, 아래 수치는 RunRepeat 단일 검체 실측과 아디다스 공시입니다. 한국 공식몰 정가는 1세대 기본 메쉬와 같은 209,000원입니다. 양옆이 연결된 설포는 발등 고정을 위한 변화지만, RunRepeat 실측에서 뒤꿈치 착지면은 87.3mm에서 80.6mm로 오히려 좁아졌습니다. 브랜드 공시 드롭 6mm와 실측 9.4mm도 다르니, 넓은 뒤꿈치 착지면이나 낮은 드롭을 기대한다면 시착으로 확인하세요. 랩 측정과 실명 외부 리뷰를 바탕으로 정리했습니다.',
  tags: ['데일리', '템포', '경량', '라이트스트라이크 프로'],
  specs: {
    weight: 213,
    drop: 9.4,
  },
  biomechanics: {
    stackHeight: { heel: 37.8, forefoot: 28.4 },
    drop: 9.4,
    carbonPlate: false,
    plateType: null,
    midsoleType: '전장 Lightstrike Pro · Dynamic Density',
  },
  targetUsers: {
    recommended: [
      '일상 조깅과 템포 훈련을 한 켤레로 소화할 경량화를 찾는 러너',
      '앞발이 유연한 신발과 발등을 잡아 주는 설포를 선호하는 러너',
    ],
    notRecommended: [
      '뒤꿈치가 넓은 착지 플랫폼이나 강한 가이드를 원하는 러너',
      '낮은 드롭 또는 확인된 국내 와이드 옵션을 우선하는 러너',
    ],
  },
  features: [
    '213g · 힐/전족 37.8/28.4mm · 드롭 9.4mm (RunRepeat 남성 US 9 검체)',
    '전장 Lightstrike Pro와 Dynamic Density 구조',
    '양옆이 연결된 거싯 설포와 새 우븐 메시 갑피',
    '앞발 Continental 고무와 바뀐 밑창 패턴',
    '전장 카본판 없이 짧은 중족부 플라스틱 생크 사용',
  ],
  priceAnalysis: {
    msrp: 209000,
    priceTier: 'premium',
    alternatives: ['adidas-adizero-evo-sl', 'new-balance-rebel-v5'],
    valueAdvantages: ['1세대 기본 메쉬 JP7149와 한국 공식 정가가 같은 209,000원입니다. 같은 값이라면 설포 고정과 좁아진 뒤꿈치 착지면 중 무엇이 맞는지 시착에서 확인해 보세요.'],
  },
  detailedSpecs: {
    weight: '213g (RunRepeat 남성 US 9) / 아디다스 글로벌 공시 남성 UK 8.5 220g·여성 UK 5.5 184g / 한국 공식몰 표기 남성 265mm 220g·여성 240mm 184g',
    stackHeight: '힐/전족 37.8/28.4mm (RunRepeat) / 글로벌 공시 힐 39mm·드롭 6mm, 한국 공식몰 표기 "스택 높이: 33mm, 6mm 드롭"',
    drop: '9.4mm (RunRepeat) / 6mm (브랜드 공시)',
    midsole: '전장 Lightstrike Pro, Dynamic Density. 아디다스 담당자는 아디오스 프로 5의 하층과 같은 ATPU 폼을 전장에 썼다고 설명합니다. RunRepeat 실측 경도 35.6 AC, 힐/전족 충격흡수 149/124 SA, 에너지 리턴 71.8/75.4%. 브랜드의 전작 대비 9% 증가는 별도 공시이며, RunRepeat는 1세대 대비 전족 73.5%→75.4%, 힐 74.3%→71.8%로 측정해 공시 개선 폭을 재현하지 못했다고 적었습니다. 기록 향상률이 아닙니다.',
    plate: '전장 카본판 없음. RunRepeat 절단 사진에서 짧은 중족부 플라스틱 생크 확인.',
    outsole: '앞발 Continental 고무. RunRepeat 앞발 접지계수 0.50(젖은 콘크리트 시험, 평균 0.54, 1세대 0.40)은 특정 노면 실험 결과이며 모든 빗길의 접지 성능을 뜻하지 않습니다.',
    upper: '엔지니어드 우븐 메시와 양옆이 연결된 거싯 설포',
    width: 'RunRepeat 엄지 부위 토박스 72.9mm로 평균 73.2mm보다 0.3mm 좁아 평균 범위(standard)입니다. 내부 최광폭 97.2mm(평균 95.2mm), 앞코 높이 28.2mm(평균 27.0mm). Doctors of Running은 "The toebox is tapered but the upper stretches a little"라고 앞코가 앞쪽으로 좁아진다고 적었습니다. 한국 공식몰 6개 품번(남성 KK3188·KK3189·LB0593, 여성 LB0594·HQ5297·HQ5310)은 모두 레귤러 핏이며, 2026-12-12 공식몰 검색에서 EVO SL 2 와이드 품번은 확인되지 않았습니다(같은 검색으로 SL2 와이드는 잡힘).',
    durability: 'RunRepeat 검체의 밑창 마모 깊이는 0.3mm(평균 1.1mm), 뒤꿈치 안감 마모 평가는 5점 중 1점(평균 3.4)이었습니다. 공개된 실측으로 주행 수명은 산출할 수 없습니다.',
    price: '209,000원 (한국 공식몰 남성 KK3188·KK3189·LB0593, 여성 LB0594·HQ5297·HQ5310 정가, 2026-12-12 확인). 상품 페이지에 "바우처 및 쿠폰 적용 제외"와 "아디다스 앱을 통해서만 구입" 안내가 있습니다. 판매처별 재고는 미확인.',
  },
  reviews: [
    {
      userType: '랩 실측 해석 · RunRepeat',
      source: 'editor',
      sourceUrl: lab,
      text: '전작보다 가벼운 검체였고 중족부 하부 구조가 달라졌습니다. 다만 뒤꿈치 착지면이 오히려 좁아, 전체적으로 더 넓고 안정적이라고 단정하기 어렵습니다.',
    },
    {
      userType: '외부 착화 의견 요약 · Doctors of Running',
      source: 'editor',
      sourceUrl: doctors,
      text: '매트 클라인은 장거리·워크아웃·일상 훈련을 함께 소화하는 퍼포먼스 트레이너로 보고, 안정감이 늘어난 중족부와 단단한 고정을 장점으로 꼽았습니다. 단점으로는 투박한 뒤꿈치 전환과 앞쪽으로 좁아지는 앞코를 들었습니다. 무상 제공 검체로 쓴 리뷰입니다.',
    },
    {
      userType: '외부 착화 의견 요약 · Road Trail Run',
      source: 'editor',
      sourceUrl: trailRun,
      text: '샘 와인바움은 1세대와 달리 느린 워밍업 페이스와 템포를 모두 소화했고, 뒤꿈치 안정성과 중족부 생크 덕분에 전환이 매끄러워졌다고 평가했습니다. 무상 제공 검체로 쓴 복수 리뷰어 글 중 한 사람의 의견입니다.',
    },
    {
      userType: '외부 착화 의견 요약 · The Running Channel',
      source: 'editor',
      sourceUrl: runningChannel,
      text: '1마일 3회·1분 3회 반복을 포함한 첫 16km에서 지속주·템포 페이스는 좋았지만 5km 강도 이상에서는 덜 빠르게 느껴졌다고 했습니다. 가장 좋은 발 고정을 위해 힐 락 끈 묶기가 필요했다고 적었습니다. 제휴 링크가 있는 단기 첫인상입니다.',
    },
  ],
  similarShoes: ['adidas-adizero-evo-sl', 'adidas-boston-13', 'new-balance-rebel-v5'],
  relatedPosts: [
    { slug: 'adidas-adizero-evo-sl-vs-evo-sl-2-comparison-2026', title: '에보 SL vs 에보 SL 2 — 같은 209,000원, 할인 1세대냐 2세대냐' },
    { slug: 'adidas-running-shoes-lineup-tier-guide-2026', title: '아디다스 러닝화 라인업 — 메시·변형·로드·림으로 비교하기' },
  ],
  verification: {
    checkedAt: '2026-12-12',
    scope: '한국 공식몰 6개 품번의 정가·핏·와이드 검색, 글로벌 공시, 동일 세대 RunRepeat 실측과 실명 외부 리뷰를 확인했습니다.',
    sources: [
      { label: '아디다스 코리아 KK3188', url: koreaWhite, note: '남성 화이트. 표시가와 구조화 데이터 모두 209,000원, 정상가 취소선 없음, 레귤러 핏, 남성 265mm 220g·여성 240mm 184g 표기, 제품 사진.' },
      { label: '아디다스 코리아 KK3189', url: koreaBlack, note: '남성 블랙 209,000원, 레귤러 핏.' },
      { label: '아디다스 코리아 LB0593', url: koreaNardo, note: '남성 화이트(뒤꿈치 빨강 갤러리 사진) 209,000원, 레귤러 핏. 여성 LB0594·HQ5297·HQ5310도 같은 209,000원.' },
      { label: '아디다스 글로벌 뉴스룸', url: brand, note: '12월 1일 글로벌 출시, 남성 UK 8.5 220g·여성 UK 5.5 184g, 힐 39mm·드롭 6mm, 1세대 대비 에너지 리턴 9% 공시.' },
      { label: '아디다스 제품 담당자 인터뷰 · Nice Kicks', url: foamInterview, note: '아디오스 프로 5 하층의 ATPU 폼을 전장에 적용했다고 설명. 두 모델의 미드솔 전체 구성이 같다는 뜻은 아님.' },
      { label: 'RunRepeat EVO SL 2', url: lab, note: '남성 US 9 단일 검체 랩 데이터(측정법 2.6)와 갑피·생크·뒤꿈치 플랫폼 관찰.' },
      { label: 'Doctors of Running EVO SL 2', url: doctors, note: '2026-12-10 매트 클라인 리뷰. 장단점과 핏 설명, 무상 제공 검체 고지.' },
      { label: 'Road Trail Run 리뷰', url: trailRun, note: '샘 와인바움·피터 스튜어트의 복수 리뷰어 글. 무상 제공 검체.' },
      { label: 'The Running Channel 첫 러닝', url: runningChannel, note: '반복 구간을 포함한 첫 16km에서의 착화 의견. 제휴 링크 고지.' },
    ],
    limitations: [
      '한국 출시일은 공식몰에서 확인하지 못했습니다. 가격은 2026-12-12 공식몰 표시가 기준이며 이후 바뀔 수 있습니다.',
      '국내 실제 구매 재고, 장거리 수명과 부상 예방 효과는 미확인입니다.',
    ],
  },
};
