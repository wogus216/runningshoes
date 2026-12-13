/**
 * 썸네일 문구 파생.
 *
 * 이 사이트의 블로그 제목은 `주제 | 후크 — 부연` 구조가 일관된다.
 * 첫 구분자 앞을 제목으로, 그 다음 조각을 부제로 쓴다.
 * 파싱이 어색한 글은 OVERRIDES 로 손으로 고친다 — 자동 파생은 초안일 뿐이다.
 */

/**
 * `kicker` 는 타입에 남겨 둔다 — 자동 파생하지 않지만(카드 하단에 카테고리가 이미
 * "리뷰 · 2026년 6월 5일"로 표기되고, 상세 페이지도 헤더/히어로에서 같은 정보를
 * 반복해 썸네일 안 킥커 텍스트가 중복이었다), OVERRIDES 로 "▬ 소재 해설 · 2편" 같은
 * 편집 킥커를 넣을 수 있는 자리는 유지한다.
 */
export type ThumbCopy = { kicker: string; title: string; subtitle: string; data: string };

/** `|` 와 `—` 중 먼저 나오는 것을 첫 구분자로 삼는다. */
export function splitTitle(raw: string): { head: string; rest: string } {
  const parts = raw.split(/\s+[|—]\s+/);
  return {
    head: (parts[0] ?? '').trim(),
    rest: (parts[1] ?? '').trim(),
  };
}

export function deriveCopy(post: { title: string; category: string }): ThumbCopy {
  const { head, rest } = splitTitle(post.title);
  return {
    kicker: '',
    title: head,
    subtitle: rest,
    data: '',
  };
}

/**
 * 자동 파생이 어색한 글의 수동 교정.
 * Task 3·4에서 육안 검수하며 채운다. 비어 있어도 파이프라인은 돈다.
 */
export const OVERRIDES: Record<string, Partial<ThumbCopy>> = {
  // 출처: RunRepeat 아디제로 Evo SL·EVO SL 2 실측(측정법 2.6), 2026-12-13 원문 확인.
  'adidas-adizero-evo-sl-vs-evo-sl-2-comparison-2026': {
    title: '에보 SL vs 에보 SL 2',
    subtitle: '같은 209,000원, 할인 1세대냐 2세대냐',
    data: '폼 경도 43.5 vs 35.6 AC · 젖은 접지 0.40 vs 0.50 · 뒤꿈치 바닥 87.3 vs 80.6mm',
  },
  // 출처: RunRepeat 줌 플라이 6(측정법 2.2)·엔돌핀 스피드 6(2.3) 실측, 2026-11-29 원문 확인.
  'nike-zoom-fly-6-vs-saucony-endorphin-speed-6-tempo-2026': {
    title: '줌 플라이 6 vs 엔돌핀 스피드 6',
    subtitle: '템포런에 한 켤레만 산다면?',
    data: '248g vs 238g · 굽힘 21.5N vs 16.3N · 앞코 높이 24.5 vs 28.7mm',
  },
  // 출처: RunRepeat 엔돌핀 스피드 5·6 실측(측정법 2.3), 2026-11-29 원문 확인.
  'saucony-endorphin-speed-5-vs-6-buy-or-wait-2026': {
    title: '엔돌핀 스피드 5 vs 6',
    subtitle: '지금 국내에서 5를 살까, 6을 기다릴까?',
    data: '굽힘 12.9N vs 16.3N · 앞발 스택 26.8 vs 32.2mm · 엄지 부위 72.9 vs 70.2mm',
  },
  // 출처: RunRepeat 로켓 X 3·엔돌핀 프로 5 실측(측정법 2.3), 2026-11-29 원문 확인.
  'hoka-rocket-x-3-vs-saucony-endorphin-pro-5-race-2026': {
    title: '로켓 X 3 vs 엔돌핀 프로 5',
    subtitle: '같은 299,000원 카본화, 풀코스엔 어느 쪽?',
    data: '220g vs 215g · 굽힘 21.3N vs 26.1N · 발볼 92.0 vs 95.2mm',
  },
  // 출처: RunRepeat 하이페리온 맥스 3·슈퍼블라스트 3 실측(측정법 2.3), 2026-11-29 원문 확인.
  'brooks-hyperion-max-3-vs-asics-superblast-3-super-trainer-2026': {
    title: '하이페리온 맥스 3 vs 슈퍼블라스트 3',
    subtitle: '높이가 같은 슈퍼 트레이너, 무엇이 갈릴까?',
    data: '283g vs 235g · 앞발 충격 흡수 133 vs 153 SA · 젖은 노면 접지 0.51 vs 1.05',
  },
  // 출처: RunRepeat 고스트 맥스 4·글리세린 맥스 2 실측(측정법 2.5), 2026-11-29 원문 확인.
  'brooks-ghost-max-4-vs-glycerin-max-2-max-cushion-2026': {
    title: '고스트 맥스 4 vs 글리세린 맥스 2',
    subtitle: '회복주용과 롱런용, 브룩스 맥스 쿠션 고르기',
    data: '286g vs 318g · 앞발 두께 29.6 vs 37.3mm · 앞코 높이 26.8 vs 24.0mm',
  },
  // 출처: k-player.or.kr/incheon2027 공식 개요·참가신청·유의사항(2026-10-22 확인).
  'incheon-k-marathon': {
    title: '2027 인천 K-마라톤',
    subtitle: '4월 11일 인천아시아드주경기장 · 풀·10K·5K',
    data: '정규 접수 마감 · 취소분 추가 접수 선착순 진행 중 · 풀코스는 기록증 필요',
  },
  // 출처: lgtwinslastrungoodbyejamsil.com 공식 개요·접수 안내(2026-10-22 확인).
  'lg-twins-goodbye-jamsil-last-run': {
    title: '굿바이 잠실런 2026',
    subtitle: '11월 22일 잠실종합운동장 10K · 일반 접수 10월 23일 14시',
    data: '참가비 85,000원 · 티켓링크 선착순 · 가락시장역 반환 왕복',
  },
  // 출처: Garmin·Apple 공식 매뉴얼 + INTERLIVE 연구(2026-10-14 확인).
  'garmin-vo2max-estimate-guide': {
    title: 'VO₂ Max가 내려갔다면',
    subtitle: '체력 변화와 워치 추정치를 나누어 읽는 법',
    data: '설정 · 환경 · 기록 품질부터 확인',
  },
  // 출처: fest.kakaopay.com 공식 오프라인·온라인 대회 안내(2026-10-17 확인).
  'kakaopay-long-run': {
    title: '카카오페이 롱런 2026 종료',
    subtitle: '11월 28일 하남 10K 개최 · 온라인 약 527억 걸음',
    data: '기부금 20억 원 확정 (주최 측 발표)',
  },
  // 출처: 아디다스 코리아 상품 페이지·발매 달력, @adidaskr(2026-10-30 확인).
  'adidas-satisfy-adios-pro-evo-2-korea-2026': {
    title: '아디다스 × 새티스파이 2차',
    subtitle: '에보 2·아디오스 한국 10월 31일 · 드로우 오전 10시 30분 마감',
    data: '에보 2 799,000원 · 아디오스 369,000원',
  },
  // 출처: 아디다스 코리아 상품 페이지 KH7678·발매 달력, 미국 공식몰(2026-10-30 확인).
  '2026-adidas-adios-pro-evo-3-korea-release': {
    title: '에보 3, 한국 11월 2일 발매',
    subtitle: '오전 11시 · 아디다스 앱 전용 · 97g 서브2 신발',
    data: '공식몰 표기 599,000원 · 미국 $500',
  },
  // 출처: 전국마라톤협회 대회요강 이미지·공지(2026-10-30 확인).
  'jeju-10km-marathon': {
    title: '겨울 제주 10km, 400명만',
    subtitle: '2027년 1월 24일 · 서귀포 · 달성 즉시 마감',
    data: '참가비 5만원 · 폴라폴리스 자켓·비니·완주메달 포함',
  },
  // 출처: jebudorun.com 공식 요강·신청 폼·공지(2026-10-14 확인).
  'jebudo-sea-road-festival': {
    title: '제부도, 바닷길을 달리다',
    subtitle: '11월 14일 대회 종료 · 사진·스마트칩 기록 조회 안내',
    data: '온라인 경품 발표 12월 15일로 연기',
  },
  // 출처: 메가박스 공식 상세 페이지·상영예정작 목록(2026-10-14 확인).
  'shall-we-run-movie-2026': {
    title: '션의 마라톤, 극장으로',
    subtitle: '다큐멘터리 〈쉘위런〉\n10월 16일 메가박스 개봉',
    data: '세계 7대 마라톤 도전 · 전체관람가',
  },
  // 출처: chicagomarathon.com/apply 원문(2026-10-09 확인) — 지원 10/8~10/29 14시(미국 중부)=한국 10/30 04시,
  // 추첨 결과 12/8, 해외 거주자 참가비 $260, 기록 보장 16~34세 남 2:50·여 3:20.
  'chicago-marathon-2027-application-guide': {
    title: '시카고마라톤 2027, 지원 마감',
    subtitle: '추첨 결과 12월 8일 통보 · 남은 길은 자선과 투어',
    data: '참가비 $260(해외) · 기록 보장 16~34세 남 2:50 · 여 3:20',
  },
  // 출처: 미즈노 보도자료 corp.mizuno.com/jp/news-release/2026/20261008(2026-10-09 원문 확인) — 4종·일본 발매일·
  // 일본 세금 포함가. 한국 가격·출시일은 미발표.
  'mizuno-hyperwarp-2-lineup-announcement-2026': {
    title: '미즈노 하이퍼워프 2세대, 4종으로',
    subtitle: '서브3는 퓨어 2·엘리트 2, 3~4시간대는 카본화 레이서, 훈련은 페이서 · 한국 출시는 미정',
    data: '일본 ¥35,200 · ¥29,700 · ¥22,000 · ¥18,700 (11/6·12/10 발매)',
  },
  // 출처: 조이스 휘브너 본인 인스타그램 @runninggirl.joyce 2026-10-06 게시물(10/9 확인) — 459일·19,819km·
  // 238,159Hm·남은 36개, 10/7 게시물 Knochenhautentzündung. 본문 표(posts/2026-06.ts)와 같은 값.
  'joyce-hubner-367-consecutive-marathons-world-record': {
    title: '495번째 마라톤, 베를린에서 끝',
    subtitle: '조이스 휘브너 · 459일 연속은 독일 기록 기관 RID 인증, 기네스와 구분',
    data: '12월 6일 올림피아슈타디온 · 495회 완주 (본인 발표)',
  },
  // 출처: 소비자원 카본 러닝화 7종 공식 보도자료·종합표(2026-10-07 확인).
  'kca-carbon-running-shoes-test-2026': {
    title: '카본화 7종, 항목마다 다르다',
    subtitle: '소비자원 시험 · 충격흡수와 무릎 평가는 별개',
  },
  // 출처: 멕시카나 공식 10/6 공지 첨부 포스터(2026-10-07 확인).
  'mexicana-run-with-pepsi': {
    title: '멕시카나런, 2만원에 5km',
    subtitle: '11월 7일 파주 · 선착순 500명\n접수는 10월 12~14일',
  },
  // 출처: 비템포 공식 티켓·프로그램 및 CJ온스타일 발표(2026-10-07 확인).
  'beatempo-korea-f45': {
    title: '크리스마스, 실내에서 5·10km',
    subtitle: '비템포 × F45 · 킨텍스 12월 25~27일\n얼리버드 10월 11일까지',
  },
  // 출처: 사이트 신발 DB(한국 공식몰 정가) · RunRepeat 랩 실측 무게(2026-09-29 원문 확인) — 라이즈 3 159,000원·264g, 보메로 18 189,000원·298g.
  'adidas-supernova-rise-3-vs-nike-vomero-18-cushion-2026': {
    title: '슈퍼노바 라이즈 3 vs 보메로 18',
    subtitle: '3만원·34g 차이 — 쿠션 실측은 140 대 147 SA로 가깝다',
    data: '159,000원 · 264g  vs  189,000원 · 298g (RunRepeat 랩 실측)',
  },
  // 출처: 한경서울마라톤 공식 홈페이지 메인·공지(2026-09-29 확인) — 10/5 여의도공원,
  // 접수 8/28 마감, 하프 8만·10K 7만·5K 6만원(5K 기록칩 없음).
  'hankyung-seoul-marathon': {
    title: '한경서울마라톤, 접수는 8월 28일에 끝났다',
    subtitle: '10월 5일 여의도 — 당일 시간표와 바뀐 기념품',
    data: '하프 8만 · 10K 7만 · 5K 6만원 · 5K는 기록칩 없음',
  },
  // 출처: posts/2026-09.ts 허브 본문 표 — 브랜드 11곳 × 5칸, 최저 레드헤어 9 9.5만 ·
  // 최고 SC 엘리트 V6 38.9만(2026-09-28 한국 공식가, 신발 DB). 제목·부제엔 가격 범위가 없다.
  'running-shoes-tier-chart-2026': {
    data: '브랜드 11곳 × 5칸 · 대표 모델 9.5만~38.9만원',
  },
  // 출처: BMW BERLIN-MARATHON 공식 경기 보도자료·결과(2026-09-28 확인) —
  // 아세파 2:11:04 코스기록, 35km 예상 2:09:36, 아돌라 2:02:50.
  'berlin-marathon-2026-results': {
    title: '아세파 2:11:04, 마지막 2km가 갈랐다',
    subtitle: '35km까지 세계기록 페이스 — 그래도 베를린 코스기록 49초 단축',
    data: '여자 1위 티그스트 아세파 2:11:04 · 남자 1위 구예 아돌라 2:02:50',
  },
  // 출처: 자이스 스마일 레이스 공식 홈페이지 메인·참가신청 안내·유의사항
  // (2026-09-27 확인) — 11/22 여의도, 선착순 5,000명, 10K 65,000원·5K 55,000원,
  // 제한시간 90분·60분. 기념품 페이지는 구성 미게시라 썸네일에서 제외.
  'zeiss-smile-race': {
    title: '자이스 스마일 레이스, 5천 명 선착순',
    subtitle: '11월 22일 여의도 — 5K도 기록칩이 포함된다',
    data: '10K 6.5만 · 5K 5.5만원 · 제한시간 90분 / 60분 · 접수 중',
  },
  // 출처: ASICS Marathon de Paris 공식(asicsmarathondeparis.com, 2026-09-10 확인) —
  // 참가비 €169·추첨제 전환·팀 2~6명 규정. 마감 일시는 공식 추첨 신청 페이지 상단 고지
  // "jusqu'au mercredi 30 septembre 2026 à 23h59 (heure française)" → KST 10/1 06:59.
  'paris-marathon-2027-lottery-guide': {
    title: '파리마라톤, 선착순이 사라졌다',
    subtitle: '50회 기념 대회가 추첨제로 — 지금 넣든 마감 직전이든 확률은 같다',
    data: '추첨 신청 무료 · 한국시간 10/1 06:59 마감 · €169 · 팀 2~6명은 한 명만 뽑혀도 전원',
  },
  // 출처: JTBC 서울마라톤 공식 공지 3건(marathon.jtbc.com, 2026-09-04 게시) — 추가접수 9/8 14시, 기록제출 9/18 17시 마감(선택),
  // 레이스팩 SETEC 현장 수령 / 인천 공식 대회소개 9/7 14:00 / 춘천 공식 공지 결제 9/10 10~18시.
  // 출처: 인천마라톤 공식 기념품 안내 이미지(incheonmarathon.or.kr/racepack, 업로드일 2026-09-07 판독) —
  // 풀 7종 / 10km·5km 5종, 5km만 "번호표(기록칩 없음)". 급수는 공식 유의사항(2026-09-03) 기준.
  'incheon-marathon-2026-race-kit-by-distance': {
    title: '인천마라톤 5km에는 기록칩이 없다',
    subtitle: '종목이 거리만 다른 게 아니다 — 문턱과 지원이 같이 움직인다',
    data: '풀 7종 · 급수 매 5km / 10km 5종 · 급수 1개소 / 5km 5종 · 기록칩도 급수도 없음',
  },
  'marathon-registration-week-september-2026': {
    title: '풀코스 접수가 사흘 새 셋 열린다',
    subtitle: '시각은 셋 다 오후 2시인데, 손에 쥐고 있어야 하는 것이 다르다',
    data: '인천 9/7 기록증 필수 · JTBC 9/8 레이스팩 현장수령 · 춘천 9/8 신청→9/10 결제',
  },
  // 출처: 인천마라톤 공식 유의사항(incheonmarathon.or.kr, 2026-09-04 확인) — 풀 4:59:59 또는 하프 2:09:59,
  // 인정기간 2024.1.1~2026.10.19, 런카이브 제출 / 부산브릿지마라톤 공식 공지(2026-08-25) — 4:29:59, 타 종목 기록증 제외 명시.
  'marathon-record-certificate-requirement-2026': {
    title: '풀코스 신청에 기록증이 필요한 대회들',
    subtitle: '기준 시간보다 "어떤 종목의 기록을 받아주느냐"가 갈림길이다',
    data: '인천 4:59:59 · 하프 2:09:59 대체 가능 / 부산브릿지 4:29:59 · 풀코스 기록증만',
  },
  // 출처: 러너블 추가접수 상품 페이지(runable.me/product/19627, 2026-09-03 확인) — 9/3 14:00~9/30 17:00 선착순,
  // 하프 8만·10K 6만, 취소분 수시 오픈, 환불 9/30 17:00.
  'garmin-run-korea-additional-registration': {
    title: '가민런 추가접수, 이번엔 선착순',
    subtitle: '환불 마감이 접수 마감과 같아 취소분이 9월 내내 풀린다',
    data: '9/3 14시 ~ 9/30 17시 러너블 · 하프 8만 / 10K 6만 · 11월 15일 고양',
  },
  // 출처: 런플리(@run_playlist) 2026-09-01 협찬 게시물 — 9/6(일) 08시, 500명, 2km+3km 보물찾기, 종일권 포함, 참가비 미공개.
  'lotte-world-busan-water-run': {
    title: '롯데월드 부산, 개장 전 5km 워터런',
    subtitle: '종일권이 딸려오는데 참가비는 미공개, 접수는 DM으로만',
    data: '9월 6일(일) 08시 · 500명 · 파크 2km + 보물찾기 3km · 물폭탄',
  },
  // 출처: 2026 푸르메런 공식 홈페이지(purmerun.com, 2026-09-03 확인) — 대회요강(11/7 월드컵공원
  // 평화광장, 10K 5만·3K 걷기 2만, 2,300/700명, 영수증 불가), 코스도(4~6km 비포장), 유의사항(취소 9/23 17시).
  'purme-run': {
    title: '푸르메런, 영수증 없는 기부런',
    subtitle: '참가비 전액 기부인데 보상형이라 공제는 안 된다',
    data: '11월 7일 월드컵공원 · 10K 5만 / 3K 걷기 2만 · 취소 9/23 17시까지',
  },
  // 출처: RunRepeat 랩 실측(2026-09-03 확인) — 힐 SA 147/147 동일, 에너지 리턴 56.9→67.1%,
  // 드롭 13.9→10mm. 가격은 nike.com/kr(18 189,000 · 플러스 표준 219,000, 남성 와이드 209,000).
  'nike-vomero-18-vs-vomero-plus-max-cushion-2026': {
    title: '보메로 18 vs 보메로 플러스',
    subtitle: '3만원이 사는 건 뒤꿈치가 아니라 앞발이다',
    data: '18.9만 vs 21.9만 · 힐 충격흡수 147 동일 · 에너지 리턴 57% vs 67%',
  },
  // 출처: RunRepeat 랩 실측(2026-09-03 확인) — 강성 13.1N vs 16.5N, 에너지 리턴 64.6% vs 67.8%,
  // 전족부 SA 112 vs 153. 무게·가격은 아식스 공식(193g·22.9만 / 239g·25.9만).
  'asics-magic-speed-5-vs-superblast-3-carbon-vs-plateless-2026': {
    title: '매직스피드 5 vs 슈퍼블라스트 3',
    subtitle: '카본 든 쪽이 더 잘 휘고, 플레이트 없는 쪽이 더 돌려준다',
    data: '201g vs 235g · 강성 13.1N vs 16.5N · 전족 충격흡수 112 vs 153',
  },
  // 출처: 2026 하트런 공식 홈페이지(heartrun.co.kr, 2026-09-03 확인) — 행사개요(10/10 올림픽공원
  // 피크닉장, 10K·5K 각 1,000명, 5만원), 참가신청 상품 옵션("뛰어서/걸어서"), FAQ(코스 운영 12시까지),
  // 공지 「참가 신청 안내」(1차 ~9/17 23:59, 2차 9/21 13시~9/25).
  'heart-run': {
    title: '하트런, 걸어서 완주해도 되는 기부런',
    subtitle: '코스는 12시에 닫힌다 — 걷기라면 5km가 편하다',
    data: '10월 10일 올림픽공원 · 10K·5K 각 1,000명 · 5만원 · 1차 접수 ~9/17',
  },
  // 출처: TCS Sydney Marathon 공식 2027 Ballot 페이지(2026-09-01 확인, 응모 무료·지원
  // 123,000명·출발 40,000석) + 정확한 일시는 Time Out Australia 2026-09-01 보도
  // (현지 9/29 10시 AEST ~ 10/19 10시 AEDT). 한국시각 환산은 서머타임(10/4 시작) 반영.
  'sydney-marathon-2027-registration-guide': {
    title: '시드니마라톤 2027 추첨, 9월 29일 오픈',
    subtitle: '응모 무료 · 선착순 아닌 무작위 추첨 · 마감 10월 19일',
  },

  // 출처: 주최사 스탠즈(@stanz_official_kr) 배포 안내 카드 6장 전량 확인 2026-08-29
  // (10/3 부산역 인근, 5km 비경쟁, 09·14시 각 3,000명, 85,000원, 접수 9/4 11시~9/18
  //  카카오톡 선물하기 선착순 1인 4매). 언론 교차 확인 없음 — 전부 주최사 안내물 기준.
  'harry-potter-run-korea': {
    title: '해리포터 런, 9월 4일 11시 접수',
    subtitle: '기숙사는 고를 수 없다 — 구분 기념품은 랜덤 배정',
    data: '10월 3일 부산역 · 5K 6,000명 · 85,000원 · 카카오톡 선물하기',
  },
  // 출처: 더연합타임즈·뉴스락 2026-08-27 보도(송파구·롯데백화점 공동 발표 — 10/18 롯데월드타워
  // 월드파크, 5·10km, 7,000명, 접수 9/1 10시 롯데백화점몰, 자라 애슬레틱즈 협업 키트 8종).
  // ⚠️ 참가비 8만원은 @runsosik 광고 게시물에만 있고 언론 보도엔 금액이 없어 data 줄에서 뺐다.
  'style-run': {
    title: '스타일런, 9월 1일 10시에 열린다',
    subtitle: '자라 애슬레틱즈 키트 8종 — 작년엔 5시간 만에 매진',
    data: '10월 18일 잠실 · 5K·10K · 정원 7,000명 · 롯데백화점몰 선착순',
  },
  // 출처: 프로-스펙스 공식몰 기획전(datacls=10321) 직접 확인 2026-08-25 — FULL 329,000 / 10K 279,000,
  // 판매 8/31·9/1 11시. 신발 정가 259,000 은 INFINITE RUSH 제품페이지(PR0UR25F102).
  // 참가비 15만/10만은 춘천마라톤 공식 대회요강. 차액 8만원은 이 네 값에서 계산한 것이다.
  'prospecs-chuncheon-marathon-race-package': {
    title: '춘마 참가권이 아직 남아 있다',
    subtitle: '접수는 7월에 끝났다 — 프로-스펙스 패키지 8/31 11시',
    data: 'FULL 32.9만 / 10K 27.9만 · 따로 사면 40.9만 · 차액 8만원',
  },
  // 출처: @runner_iffu 2026-08-25 게시 접수 안내(10/11 안양천 다목적광장·10K·5K·
  // 구민 접수 9/1 10시·일반 9/7 10시). ⚠️ 공식 gcrun.kr 이 접속 불가라 원문 대조를 못 했고,
  // 특히 참가비(3만원)는 2024년 제20회 1만원 보도와 차이가 커 data 줄에 넣지 않았다.
  'geumcheon-health-run': {
    title: '수육런, 일반 접수는 6일 뒤',
    subtitle: '완주하면 수육과 막걸리가 나오는 금천구 대회',
    data: '10월 11일 안양천 · 금천구민 9/1 10시 · 일반 9/7 10시',
  },
  // 출처: 나이키 공식 뉴스룸 발표(ZoomX 미드솔·전족부 노출 곡선형 Air Zoom·1세대 대비
  // 에너지 리턴 최소 18%·플레이트 없음) + GQ 코리아 2026-08-21(한국 9월 초) + SneakerNews(8/30).
  // ⚠️ 무게·스택·드롭과 한국 정가는 미공개라 data 줄에 수치로 넣지 않았다.
  'nike-pegasus-plus-2-release-2026': {
    title: '페가수스 플러스 2, ZoomX가 맞았다',
    subtitle: '갈렸던 미드솔 논쟁의 답 — 전족부에 에어가 드러난다',
    data: '8월 30일 글로벌 · 한국 9월 초 · 에너지 리턴 +18%(1세대 대비, 나이키 발표)',
  },
  // 출처: 88run.kr 공식 홈(2026-08-24 확인 — 9/12 미사경정공원·08:30 출발·전 종목 1만원·
  // 접수 8/14 11시·정원 1,988명) + /apply/apply.php 가 "선착순 1988명 조기 마감" 안내로 응답.
  // 비교 참가비는 우리 marathon DB 의 9월 수도권 대회 값(안산 4만 ~ 런서울런 7만).
  'seoul-olympic-88run': {
    title: '1만원 88RUN, 열흘 만에 마감',
    subtitle: '88올림픽 조정 경기장 자리에서 1,988명이 달린다',
    data: '9월 12일 미사경정공원 · 전 종목 1만원 · 같은 달 수도권 10K는 4만~7만원',
  },
  // 출처: posts/2026-08.ts 요강표 — disneyrunincheon2026.com 대회안내(2026-08-22 확인:
  // 10/24 상상플랫폼·15,000명·10K 8만/5K 6.5만·접수 8/31 10시) + @disneykorea 8/20 티켓 오픈 공지.
  'disney-run-incheon-guide': {
    title: '디즈니런 인천 접수 8/31 10시',
    subtitle: '요강보다 접수가 먼저 열린다 — 코스도 출발 시각도 아직',
    data: '10월 24일 상상플랫폼 · 1.5만 명 선착순 · 10K 8만 / 5K 6.5만원',
  },
  // ⚠️ 이 slug 는 실물 신발 좌우 카드(VS) 썸네일을 수동 제작해 쓰고 있다.
  // render.ts 를 이 slug 로 재실행하면 아래 텍스트 템플릿이 카드 썸네일을 덮어쓴다 — 재생성 금지.
  // 아래 문구는 대체본이 필요할 때를 위한 보존용이다.
  // 출처: posts/2026-08.ts 비교표 — 두 신발 모두 신발 DB 기준(무게·스택·드롭·플레이트),
  // SC 레벨 가격·2E 구성은 뉴발란스 코리아 온라인스토어 2026-08-22 확인. 랩 측정치는 양쪽 다 미게시.
  'new-balance-sc-rebel-vs-asics-superblast-3-super-trainer-2026': {
    title: 'SC 레벨 vs 슈퍼블라스트 3',
    subtitle: '같은 259,000원 — 플레이트로 밀 것인가, 폼으로 받칠 것인가',
    data: '218g·40mm·드롭4 플레이트 有 ↔ 239g·46.5mm·드롭8 플레이트 無',
  },
  // 출처: posts/2026-06.ts 본문 + marathon/november.ts — 공식 대회요강(2026-08-10 확인:
  // 8/9 09시 접수 개시·마감일 없는 선착순·참가비 인상) + 2025년 약 2만 명 일주일 마감 실적.
  'sonkeechung-peace-marathon-2026': {
    title: '손기정마라톤 2026 접수 중',
    subtitle: '마감일이 없는 선착순 — 작년엔 오픈 일주일 만에 2만 명이 찼다',
    data: '11월 15일 임진각 · 풀·하프·10K·6K · 풀 7만원(전 종목 1만원 인상)',
  },
  // 출처: posts/2026-08.ts 요강표 — 교토 마라톤 2027 공식 영문 엔트리/요강 페이지
  // (kyoto-marathon.com, 2026-08-20 확인: 해외 쿼터 3,000명 선착순 · 35,000엔 · 9/30 17시 마감).
  'kyoto-marathon-entry-guide': {
    title: '교토만 신청하면 확정된다',
    subtitle: '도쿄·오사카는 8/28 마감에 추첨 — 교토는 9/30까지 선착순',
    data: '해외 쿼터 3,000명 · 35,000엔 · 마감 9/30 17시(일본시간)',
  },
  // 출처: posts/2026-08.ts 비교표 — 7개 대회 날짜·정원·참가비는 마라톤 캘린더 DB + 각 대회 공식 발표
  // (2026-08-21 갱신). 디즈니 8/31 10시·배불런 9/1 14시(@lotteria_kr 8/20 공지, 정원 2,000명)가 다음 관문.
  'october-fun-run-races-2026-compare': {
    title: '10월 축제형 러닝 대회 7개',
    subtitle: '관문이 이틀 연속 — 디즈니 8/31 10시, 배불런 9/1 14시',
    data: '참가비 7~8만원이 표준가, 배불런만 5만원 · 기록 대회는 0개',
  },
  // 출처: posts/2026-08.ts 출시 정보 표 — 뉴발란스 인스타 공지(2026-08-12 확인, 출시일·가격·체험)
  // + 공식 발표 스펙(218g). 패키지 동가 구조는 런유어웨이 공식 접수 안내 기준.
  'new-balance-sc-rebel-korea-launch-2026': {
    title: 'SC 레벨, 와이드 2E까지 나왔다',
    subtitle: '좁다던 갑피에 답이 붙었다 — 공식명 SC Rebel V1, 8개 SKU 동일가',
    data: '259,000원 · 218g 슈퍼 트레이너 · 남성 D·2E / 여성 D',
  },
  // 출처: posts/2026-08.ts 개요 표 — 롯데리아 공식 인스타그램(@lotteria_kr) 발표 게시물,
  // 2026-08-12 확인. 10/4 서울어린이대공원 5K, 티켓 오픈·참가비 미공개(예매처 롯데잇츠 앱만 확정).
  // 출처: posts/2026-08.ts 요강표 — @lotteria_kr 2026-08-20 참가 신청 안내 카드 판독
  // (신청 9/1 14:00~9/3 23:59 · 정상 50,000원/할인 45,000원 · 2,000명 · 만 19세 이상).
  'lotteria-baebulrun-2026': {
    title: '배불런 5만원, 신청 9월 1~3일',
    subtitle: '10월 브랜드 펀런 중 가장 싸다 — 단 만 19세 이상, 2,000명',
    data: '10/4 서울어린이대공원 5K · 할인가 45,000원(8월 중 리아 불고기·새우 구매 시)',
  },
  // 출처: posts/2026-08.ts 본문 개요 표 — 공식 접수 사이트(kw-marathon.com 라운드랩 RUN),
  // 2026-08-12 확인. 11/8 춘천, 하프·10K·5K, 5,000명 선착순, 완주 기념품 라운드랩 제품 4종.
  'round-lab-run-2026': {
    title: '완주하면 화장품 4종',
    subtitle: '2026 라운드랩 RUN — 접수 진행 중, 5,000명 선착순',
    data: '11월 8일 춘천 의암호 · 하프·10K·5K',
  },
  // 출처: posts/2026-08.ts 본문 개요 표 — 공식 대회요강(busanmarathon.com) + KNN 공지
  // (knn.co.kr/event/493910), 2026-08-12 확인. 12/6 개최, 풀 8만·10K 6만, 12,000명 선착순.
  'busan-bridge-marathon-2026': {
    subtitle: '광안대교·부산항대교·남항대교를 하루에 — 접수 8/24 10시',
    data: '12월 6일 · 풀 8만·10K 6만 · 12,000명 선착순',
  },
  // 출처: posts/2026-08.ts 본문 — 롯데 공식 블로그 2025 발표문(blog.lotte.co.kr/49031) +
  // 파이낸셜뉴스 2025-08-20자(5시간 매진). 2026 일정은 미발표라 작년 실적만 데이터 줄에 쓴다.
  'style-run-2026-preview': {
    subtitle: '작년엔 접수 5시간 매진 — 2026 공지는 아직, 8월 하순 유력',
    data: '작년: 10/19 잠실 · 6,000명 · 마뗑킴 키트',
  },
  // 아래 4건 출처: posts/2026-08.ts 각 글의 비교표 — 전부 신발 DB 실측(가격·무게·내구·km당 비용).
  'nike-pegasus-premium-vs-puma-velocity-nitro-4-2026': {
    title: '페가수스 프리미엄 vs 벨로시티 4',
    subtitle: '11만원 더 비싼데 84g 무겁다',
    data: '28.9만 vs 17.9만 · 308g vs 224g · km당 482원 vs 358원',
  },
  'asics-megablast-vs-nike-vomero-18-max-cushion-2026': {
    title: '메가블라스트 vs 보메로 18',
    subtitle: '둘 다 쿠션 10점인데 80g이 갈린다',
    data: '218g vs 298g · 스택 48.1mm vs 43mm · km당 598원 vs 291원',
  },
  'brooks-ghost-17-vs-nike-pegasus-42-daily-2026': {
    title: '고스트 17 vs 페가수스 42',
    subtitle: '스펙이 거의 같다 — 그래서 수명이 가른다',
    data: '둘 다 16.9만 · 289g vs 286g · 내구 800km vs 600km',
  },
  'adidas-adizero-evo-sl-vs-asics-novablast-6-daily-2026': {
    title: '에보 SL vs 노바블라스트 6',
    subtitle: '3만원 아끼면 km당 비용이 63% 싸진다',
    data: '223g vs 249g · 반발 9 vs 7 · km당 418원 vs 256원',
  },
  // 출처: 나이키 코리아 공식 모집 안내(nike.com/kr/running/swoosh-runners, 2026-08-10 확인) —
  // 접수 8.10~8.20, 최종 30명(선발전 20 + 슈퍼패스 10), 연간 500만원 제품 + 100만원 훈련비.
  'nike-swoosh-runners-2026-recruitment': {
    title: '나이키 스우시 러너스 모집',
    subtitle: '8월 20일 마감 — 기록 없이 뽑히는 10자리가 있다',
    data: '30명 선발 · 연 500만원 제품 + 100만원 훈련비 · 5,000m 트랙 선발전',
  },
  // 출처: posts/2026-08.ts 비교표 — 정가 둘 다 179,000원, 무게 249g/254g,
  // 쿠션·반발 9/7 대 7/9. 전부 신발 DB 실측(asics-novablast-6.ts · adidas-boston-13.ts).
  'asics-novablast-6-vs-adidas-boston-13-daily-2026': {
    title: '노바블라스트 6 vs 보스턴 13',
    subtitle: '1만원·5g 차이인데 성격이 반대',
    data: '쿠션 9 vs 7 · 반발 7 vs 9 · 플레이트 없음 vs 유리섬유 로드',
  },
  // 출처: posts/2026-08.ts 비교표 — 무게 193g/248g, 드롭 7/10mm, 한국 정가 둘 다 229,000원.
  // 전부 신발 DB 실측(asics-magic-speed-5.ts · nike-zoom-fly-6.ts).
  'asics-magic-speed-5-vs-nike-zoom-fly-6-carbon-trainer-2026': {
    title: '매직스피드 5 vs 줌 플라이 6',
    subtitle: '같은 20.9만원, 47g이 갈린다 — 다치는 곳도 정반대',
    data: '201g vs 248g · 드롭 7mm vs 10mm · 가격·수명·목표 페이스는 동일',
  },
  // 출처: posts/2026-08.ts 비교표 — 무게 223g/254g, 한국 정가 209,000/179,000원,
  // 플레이트 유무(에보 SL 없음 / 보스턴 13 유리섬유 Energy Rods 2.0). 전부 신발 DB 실측.
  'adidas-adizero-evo-sl-vs-boston-13-daily-2026': {
    title: '에보 SL vs 보스턴 13',
    subtitle: '2만원 더 주고 31g을 산다 — 비싼 쪽에 플레이트가 없다',
    data: '223g vs 254g · 20.9만 vs 18.9만 · 플레이트 없음 vs 유리섬유',
  },
  // 출처: posts/2026-08.ts 본문 자가진단 1·2 — Knopp et al.(2023) 개인 반응 +11.4%~−11.3%,
  // Day & Hahn(2019) 시속 14km에서 9명 중 7명이 평범한 신발 우세.
  'carbon-shoes-not-for-everyone-2026': {
    title: '카본화가 나한테도 맞을까',
    subtitle: '사기 전 자가진단 5가지 — 안 맞는 사람은 실재한다',
    data: '개인 반응 +11.4% ~ −11.3% · 14km/h에선 9명 중 7명이 일반화 우세',
  },
  // 출처: posts/2026-08.ts 본문 개요·종목 표 — 공식 대회요강(marathon.busan.com/info1,
  // 2026-08-10 확인). 12,000명 선착순, 15K 7만·10K 6만·5K 5만, 10/25 개최.
  'busan-sea-marathon-2026': {
    title: '광안대교 위를 달린다',
    subtitle: '2026 부산바다마라톤 — 마감일 없는 선착순',
    data: '10월 25일 · 15K·10K·5K · 12,000명 선착순',
  },
  // 출처: RunRepeat 랩 실측(두 모델 모두 US M9 동일 기준) — 에너지 리턴 힐 54.4%→66.1%,
  // 저온 경화율 21%→7%, 종합 79점→90점. 가격은 On 코리아 공식 259,000원으로 양쪽 동일.
  'on-cloudmonster-hyper-vs-3-hyper-comparison-2026': {
    title: '클라우드몬스터 하이퍼 vs 3 하이퍼',
    subtitle: '같은 25.9만원, 6g 무거워진 신형이 앞선 이유',
    data: '에너지 리턴 54%→66% · 저온 경화 21%→7% · 랩 79→90',
  },
  // 출처: posts/2026-08.ts 본문 스펙 표 — RN 글로벌 출시 10/8·$150(외신 기준),
  // Fly 2027년 4월. 나이키 공식 뉴스룸 2026-08-03 발표 기준.
  'nike-hybrid-hyrox-shoes-2026': {
    title: '나이키 하이브리드 RN·플라이',
    subtitle: '나이키의 첫 하이록스 대응 신발 — 발표문엔 HYROX가 없다',
    data: 'RN 10/8 글로벌 · $150 · 플라이 2027년 4월',
  },
  // 출처: posts/2026-08.ts 본문 개요 표 — 발표 일정·취소/양도 규정은 카카오프렌즈 런 공식 안내
  // 페이지(b.kakao.com, 2026-08-20 확인), 대회 개요는 카카오 공식 보도자료(2026-08-04).
  'kakao-friends-run-2026': {
    title: '카카오프렌즈 런 당첨 발표',
    subtitle: '1차 8/20, 잔여 티켓 추가 발표는 8/30까지 — 안내는 톡채널 개별 통보',
    data: '10월 10일 탄천 · 5K·10K · 확정 후 취소·양도 불가',
  },
  // 출처: posts/2026-08.ts 요강 — 러너블 대회 페이지(2026-08-20 확인: 10/25 07:30 출발,
  // 만 14세 이상, 9/21 17시까지 100% 환불) + 접수 개시 8/20 14시.
  'brave-cookie-run-seoul-2026': {
    title: '용감한 쿠키RUN 서울 취소',
    subtitle: '참가비 환불 진행 · 구매처별 확인',
    data: '글로벌 버추얼런 판매 종료 · 참여는 12월 13일까지',
  },
  // 출처: posts/2026-08.ts 본문 개요 표 — 종목 하프·10K, 정상가 70,000원,
  // 얼리버드 65,000원(서울신문 회원 선착순 3,000명). 공식 홈페이지 2026-08-06 확인 기준.
  'asics-go-free-run-2026': {
    title: '고프리런 2026 대회 후 안내',
    subtitle: '11월 21일 여의도공원 하프·10K 종료',
    data: '기록 정정 11월 26일 마감 · 사진 검색 안내',
  },
  // 원제목 "노바블라스트 5 vs 6 | 세대 비교 — 전족 FF Turbo Squared로 뭐가 달라졌나, ..."
  // 자동 파생 부제 "세대 비교"는 정보가 없다. 다음 조각(변경점 핵심)으로 교체.
  'asics-novablast-5-vs-6-comparison-2026': {
    subtitle: '전족 FF Turbo Squared로 뭐가 달라졌나',
    // 출처: posts/2026-07.ts 본문 표 — 가격 179,000원(line 3612), 무게 249g 실측(line 3604),
    // RunRepeat 종합 93/100(line 3644). 셋 다 제목·부제에 없는 실측치.
    data: '179,000원 · 249g · 종합 93/100',
  },
  // 원제목 "... | 7/1 출시 — 폼·스택 그대로, 어퍼만 바뀐 신형 살 이유 있나"
  // 자동 파생 부제 "7/1 출시"는 출시일이 이미 지나(오늘 2026-08-02) 낡은 정보다.
  // 다음 조각(비교 글의 실제 결론)으로 교체.
  'hoka-clifton-11-vs-10-comparison': {
    subtitle: '폼·스택 그대로, 어퍼만 바뀐 신형 살 이유 있나',
    // 출처: posts/2026-06.ts 본문 표 — 무게 공식 280g·핸즈온 실측 258g(line 1241),
    // 한국 정가 199,000원(추정, line 1246). 출시 전 신상이라 실측·추정을 구분해 표기.
    data: '공식 280g·실측 258g · 199,000원(추정)',
  },
  // 출처: posts/2026-07.ts 본문 표 — 가격 $165(line 3509), 무게 296g(+16g, line 3512),
  // Believe in the Run Tier B(line 3516/3527). 제목엔 없는 실측·평가치.
  'hoka-clifton-pro-preview-2026': {
    data: '$165 · 296g(+16g) · Tier B',
  },
  // 출처: posts/2026-06.ts 본문 — 무게 298g(line 9302), 실측 힐 스택 36.8mm(line 9303),
  // SA(충격흡수) 132(line 9304). 신발 DB(shoes/asics/asics-gel-kayano-33.ts)의
  // weight:298, stackHeight.heel(detailedSpecs 36.8mm)와 대조 일치 확인.
  // 본문의 "209,000원"은 DB price(199000)와 불일치해 가격은 데이터 줄에서 제외.
  'asics-gel-kayano-33-review': {
    data: '298g · 힐 36.8mm · SA 132',
  },
  // 출처: posts/2026-05.ts 본문 표 — 힐 SA 125→131(line 4888), 힐 스택 +2.4mm(line 4884).
  // 제목은 가격(1만원 차이)만 말하므로 스펙 변화로 보완.
  'nike-pegasus-41-vs-42-comparison': {
    data: '힐 SA 125→131 · 스택 +2.4mm',
  },
  // 출처: posts/2026-06.ts 본문 표 — 스택 힐/전족 47/42mm(line 10792), 무게 220~246g(line 10791),
  // 중국 공식가 CNY 599(line 10805).
  'li-ning-red-hare-9-ultra-budget-supertrainer': {
    data: '스택 47/42mm · 220~246g · CNY 599',
  },
  // 출처: posts/2026-06.ts 본문 표 — 3종 직구가(line 7655~7657): 울트라 ~15만, 프로 ~14만, 베이스 ~9.5만원.
  'li-ning-red-hare-9-lineup-2026': {
    data: '울트라 15만·프로 14만·베이스 9.5만원',
  },
  // 출처: posts/2026-05.ts 본문 표 — 무게 v14 295g/v15 330g(line 3072), 드롭 v14 9mm/v15 6mm(line 3075).
  'new-balance-860-v14-vs-v15-comparison': {
    data: 'v14 295g·9mm / v15 330g·6mm',
  },
  // 출처: posts/2026-05.ts stat-grid — 무게 286g(line 10740), 힐 스택 36mm(line 10745);
  // 본문 표 SA 131(line 10792). 제목의 "16만원"과 중복을 피해 가격 대신 스펙 수치로 구성.
  'nike-pegasus-42-review': {
    data: '286g · 힐 스택 36mm · SA 131',
  },
  // 2026-10-23: 5월 예측값(드롭 4-6mm·$285~330)을 확정값으로 교체. 출처 nike-alphafly-4.ts —
  // 188g·드롭 8mm(남성 US 8.5, 나이키 공식)·미국 $280·한국 349,000원(나이키 코리아 '출시 예정', 10/23 확인)
  '2026-nike-alphafly-4-prototype': {
    data: '188g(US 8.5) · 드롭 8mm · 미국 $280 — 나이키 공식',
  },
  // '2026-mudo-run-gyeongju' 는 의도적으로 미등록 — 본문이 "종목·참가비·접수 일정·접수처
  // 모두 미발표"라고 명시한다(posts/2026-07.ts line 2603). 검증 가능한 수치가 없어 data 를
  // 비운다(기본값 '' 유지). 규칙선·데이터 줄이 통째로 사라진다.

  // --- Task 4 (나머지 19편 + 비율 이탈 3편) ---

  // 출처: posts/2026-06.ts 본문 표 — "9종"(line 2862/2864), 벨로시티 나이트로4 17.9만(line 2871),
  // 패스트알 엘리트3 37.9만(line 2879). 라인업 종수·가격 범위는 제목·부제에 없다.
  'puma-running-shoes-lineup-tier-guide-2026': {
    data: '9종 · 17.9만~37.9만원',
  },
  // 원제목 세 번째 조각(카드 미노출) "와이드 옵션과 800km 내구성으로 갈아탄 가성비 카본
  // 슈퍼트레이너" 대신, 부제(450km)와 겹치지 않는 무게·드롭 변화로 데이터 줄 구성.
  // 출처: posts/2026-06.ts 본문 표 — 무게 268→250g(line 6090), 드롭 10→8mm(line 6093).
  'puma-deviate-nitro-3-vs-4-comparison': {
    data: '268→250g · 드롭 10→8mm',
  },
  // 출처: posts/2026-07.ts 스펙 표 — 무게 218g(line 1774), 스택 40/36mm(line 1775),
  // 드롭 4mm(line 1776). 제목·부제(RTR 점수·8월 출시)엔 없는 실측 스펙.
  'new-balance-sc-rebel-preview-2026': {
    data: '218g · 스택 40/36mm · 드롭 4mm',
  },
  // 출처: posts/2026-06.ts 발볼 옵션 표 — 뉴발 860 V14 "Narrow / 표준 / 2E / X-Wide"
  // 4단계(line 4150), FAQ에서도 동일 사실 확인(line 4073). 제목·부제는 "와이드 옵션
  // 총정리"라고만 하고 구체 단계 수는 말하지 않는다.
  'stability-shoes-self-diagnosis-fit-guide-2026': {
    data: '860 V14 와이드 4단계',
  },
  // 출처: posts/2026-07.ts 본문 — 고스트맥스4 $165 / 하이페리온엘리트6 $275 동시 출시
  // (line 2811), 하이페리온엘리트6 BITR A Tier(line 2853). 두 모델의 가격은 제목·부제에 없다.
  'brooks-ghost-max-4-hyperion-elite-6-preview-2026': {
    data: '$165 · $275 · BITR A Tier',
  },
  // 출처: posts/2025-01.ts 본문 — "RunRepeat이 700개 이상의 러닝화를 실측한 결과,
  // 평균 토박스 너비는 73.3mm"(line 113). 제목(TOP 10)엔 없는 근거 수치.
  'wide-feet-running-shoes-korea': {
    data: 'RunRepeat 700종 실측 · 평균 73.3mm',
  },
  // 출처: posts/2026-06.ts 본문 표 — "15종"(line 3633/3635), 젤 벤처10 8.9만(line 3642),
  // 메타스피드 레이 39.9만(line 3656).
  'asics-running-shoes-lineup-tier-guide-2026': {
    data: '15종 · 8.9만~39.9만원',
  },
  // 출처: posts/2026-06.ts 본문 표 — "9종"(line 3958/3960), 860 V14 17.9만(line 3968),
  // SC Elite V5 31.9만(line 3975).
  'new-balance-running-shoes-lineup-tier-guide-2026': {
    data: '9종 · 17.9만~31.9만원',
  },
  // 부제(여의도 10km·5만원·선착순 6,500명)에 없는 대회일·기부 규모로 구성.
  // 출처: posts/2026-07.ts 본문 표 — 대회일 2026-09-12(토)(line 5151), 1인당 약 15그루
  // (기존 1그루에서 확대, line 5163).
  '2026-hyundai-forest-run-september': {
    data: '대회일 9/12(토) · 1인당 약 15그루',
  },
  // 출처: posts/2026-06.ts 본문 — "위험 단계(통상 WBGT 31°C 이상)"(line 9833),
  // "시간당 0.5~1L 수분 + 전해질"(line 9816). 제목·부제("몇 도부터 위험할까")는
  // 질문만 던지고 답(임계값)은 없어 데이터 줄로 보완.
  'hot-weather-summer-running-safety-guide-korea': {
    data: 'WBGT 31°C↑ 위험 · 시간당 0.5~1L',
  },
  // 출처: posts/2026-05.ts 본문 표 — Sub-T 강도 80~88% HRmax(line 5873, 본문 재확인
  // line 5952), 주간 빈도 2~3회(line 5856).
  'nsm-norwegian-singles-method-training': {
    data: '심박 80~88% · 주 2~3회',
  },
  // 2026-10-23 구형 썸네일에 구워진 옛 값('한국 미출시'·'48mm'·'75g'·'v5 와이드는 실재')을 걷어내며 재렌더. 데이터 줄은 신발 DB.
  // saucony-paramount-max.ts — 272g(RunRepeat)·259,000원(10/20 공식몰)·toBoxWidth narrow·wideOptions false
  'saucony-paramount-max-preview-2026': {
    data: '272g(실측) · 25.9만 · 토박스 좁음 · 와이드 없음',
  },
  // asics-megablast.ts — 299,000원·토박스 74.3mm(toBoxWidth standard)·wideOptions false. 부제(힐 45.1mm에 218g)와 겹치지 않게
  'asics-megablast-review-2026': {
    data: '29.9만 · 토박스 74.3mm(표준) · 와이드 없음',
  },
  // new-balance-sc-elite-v6.ts — 190g(RunRepeat)·389,000원·toBoxWidth narrow, 한국 공식몰 남성 2E 판매(2026-10-23 확인)
  'new-balance-sc-elite-v6-preview-2026': {
    data: '190g(실측) · 38.9만 · 토박스 좁음 · 남성 2E 국내 판매',
  },
  // 2026-10-23 제목의 '83% 에너지 리턴'을 RunRepeat 실측(힐 74.3%·전족 73.5%)으로 정정하며 재렌더.
  // adidas-adizero-evo-sl.ts — 223g(US 9)·209,000원·에너지 리턴 힐 74.3%
  'adidas-adizero-evo-sl-value-supershoe-2026': {
    data: '100% Lightstrike Pro · 223g · 에너지 리턴 74.3% · 20.9만',
  },
  // 2026-10-23 제목 정정과 함께 재렌더. 데이터 줄은 신발 DB(무게=RunRepeat 실측, 드롭=공식, 가격=정가).
  // asics-magic-speed-4.ts 237g·199,000·8mm / asics-magic-speed-5.ts 201g·209,000·7mm
  'asics-magic-speed-4-vs-5-comparison': {
    data: '237g vs 201g(실측) · 19.9만 vs 20.9만 · 드롭 8 vs 7mm',
  },
  // asics-superblast-2.ts 252g·249,000·8mm / asics-superblast-3.ts 235g·259,000·8mm
  'asics-superblast-2-vs-3-comparison': {
    data: '252g vs 235g(실측) · 24.9만 vs 25.9만 · 드롭 8mm 동일',
  },
  // new-balance-1080-v14.ts 285g·199,000·6mm(공식) / new-balance-1080-v15.ts 255g·209,000·6mm(공식)
  'new-balance-1080-v14-vs-v15-comparison': {
    data: '285g vs 255g(실측) · 19.9만 vs 20.9만 · 드롭 6mm 동일',
  },
  // 부제(31만원 vs 34만원)와 겹치지 않게 에너지 리턴·무게차로 구성.
  // 출처: posts/2026-05.ts 본문 — 베이퍼 78% vs 알파 74.9% 에너지 리턴 + 무게차 -35g
  // (line 4166), 표에서 78%/74.9% 재확인(line 4195).
  'nike-vaporfly-4-vs-alphafly-3-comparison': {
    data: '에너지리턴 78% vs 74.9% · -35g',
  },
  // 원제목(posts/2026-02.ts line 7)에 | 나 — 구분자가 없어 자동 파생 시 78자 제목이
  // 통째로 head 가 된다(2줄 클램프 초과, 뒷부분 잘림). 본문 h2 "TREND 1..." 구조를
  // 반영해 짧은 제목/부제로 축약.
  'running-shoe-trends-2026-eva-replacement': {
    title: '2026 러닝화 3대 트렌드',
    subtitle: 'EVA가 사라지는 이유',
    // 출처: posts/2026-02.ts 본문 — "2026년 1조 원 돌파 예상"(line 208), "러닝 인구
    // 1,000만 명 시대"(line 202). 축약 제목엔 없는 시장 규모 수치.
    data: '시장 1조 원 돌파 예상 · 러닝인구 1,000만',
  },
  // 가격대별 4단계 로드맵 글 — 개별 모델 스펙을 하나 뽑으면 전체 4단계를 대표하지
  // 못해 자의적이다. 검증 가능하면서 제목·부제와 겹치지 않는 전역 수치가 없어 data 비움.
  'running-shoes-recommend-by-price-2026': {},
  // 부제(자선·추첨·OTG 3가지 길)에 없는, 원제목 세 번째 조각(카드 미노출)의
  // "비행 2시간·시차 0"을 재사용 + 20주년 사실 추가.
  // 출처: posts/2026-06.ts 본문 — 인천→하네다 약 2시간·시차 0(line 5350, 재확인 5358),
  // "2027년은 20주년 대회"(line 5358).
  'tokyo-marathon-2027-registration-guide': {
    data: '인천~하네다 2시간 · 시차 0 · 20주년',
  },
  // 출처: posts/2026-06.ts 본문 표 — "8종"(line 3168/3170), 슈퍼노바 라이즈2 14.9만
  // (line 3177), 아디오스 프로4 29.9만(line 3184).
  'adidas-running-shoes-lineup-tier-guide-2026': {
    data: '8종 · 14.9만~29.9만원',
  },
  // 출처: posts/2026-07.ts 스펙 비교 표 — 무게 286g vs 249g(line 1504),
  // 힐 스택 37mm vs 39.2mm(line 1505). 제목·부제("검증된 안정 vs 경쾌한 고스택")는
  // 정성적 표현뿐이라 실측 수치로 보완.
  'nike-pegasus-42-vs-asics-novablast-6-daily-2026': {
    data: '286g vs 249g · 37 vs 39.2mm',
  },
  // 출처: posts/2026-07.ts 본문 — 기성 2~5만원(line 4984), 맞춤 15~30만원+(line 5019).
  // 제목·부제는 "기성 vs 맞춤" 구도만 말하고 가격 자체는 없다.
  'plantar-fasciitis-insoles-guide-2026': {
    data: '기성 2~5만원 vs 맞춤 15~30만원',
  },
  // 출처: posts/2026-07.ts 스펙 표 — 가격 219,000원(line 1144, 신발 DB
  // shoes/mizuno/mizuno-neo-vista-3.ts line 10과 일치), 무게 266g(line 1145, DB line 16과
  // 일치), 에너지 리턴 57.7%/57.1%(line 1150). 부제에 이미 SA 167 이 있어 겹치지 않게
  // 가격·무게·반발률로 구성.
  'mizuno-neo-vista-3-review-2026': {
    data: '219,000원 · 266g · 리턴 57%',
  },
  // 출처: posts/2026-04.ts 본문 표 — 대회 일시 2026-06-07(일)(line 190),
  // 선예매 5월 7일(목) 오후 12시(line 208). 제목·부제("상암 10km 이벤트 총정리")와
  // 겹치지 않는 개최일·예매 시각.
  '2026-mudo-run-coupang-play': {
    data: '2026.6.7(일) 개최 · 예매 5/7 정오',
  },
  // 출처: posts/2026-05.ts 본문 — "2025년 9,300명 역대 최다 참가"(line 11120).
  // 제목·부제(접수 D-13·10월 10일 하프 코스)엔 없는 참가 규모.
  '2026-gyeongpo-gangneung-marathon': {
    data: '2025년 9,300명 역대 최다 참가',
  },
  // 본문·썸네일 이중 사용 이미지라 원본은 running-shoe-terminology-guide-diagram.webp 로
  // 백업 후 본문 <img> 를 그쪽으로 재연결했다(posts/2026-04.ts line 24). 썸네일 슬롯만
  // 새 카드 렌더로 교체.
  // 출처: posts/2026-04.ts 본문 — "러닝화 주요 부위 4가지"(figcaption, line 29),
  // "68mm 미만이면 와이드 버전"(line 102).
  'running-shoe-terminology-guide': {
    data: '핵심 부위 4가지 · 토박스 68mm↓ 와이드',
  },
  // 출처: posts/2026-08.ts 4단 사다리 표 — 트레일 15종의 한국 공식가 하단(젤 벤처 10
  // 8.9만)과 상단(S/LAB 펄사 4 34만). 종수·브랜드 수는 신발 DB `category: '트레일'`
  // 전수(2026-08-19 실측: 호카 3·살로몬 3·아디다스 2·아식스 2·나이키 2·써코니 2·뉴발란스 1).
  'trail-running-shoes-lineup-tier-guide-2026': {
    data: '7개 브랜드 15종 · 8.9만~34만원 (한국 공식가)',
  },
  // 출처: posts/2026-08.ts 3절 "얼마나 뛰나" — 20~40분·3~6km 권장 범위와
  // 2절의 페이스 기준(대화가 자연스럽게 이어지는 속도). 효과는 조건부라 데이터 줄에 넣지 않는다.
  'recovery-run-vs-lsd-guide-2026': {
    data: '20~40분 · 3~6km · 대화 가능한 페이스',
  },
  // 출처: bbangrun.com 기념품·코스 페이지 + 2026.bbangrun.com 판매 페이지(2026-09-18 확인) —
  // 전 코스·9/9 취소표 판매 종료, 빵가방 5종, 하프 07:30 출발.
  'daejeon-bbangbbang-run': {
    title: '대전 빵빵런, 이제 남은 건 당일',
    subtitle: '취소표까지 전 코스 매진 — 빵가방 5종과 셔틀 05:10편',
    data: '10/9·10/10 엑스포시민광장 · 하프 6.9만 / 10K·5K 5.9만 · 성심당 튀김소보로 포함',
  },
  // 출처: adidas.com.au 제품 페이지(2026-09-22 확인) — 정식명 ADIZERO ADIOS PRO 5,
  // $380 AUD, 카본 ENERGYRIM 신설. 한국·미국 공식몰 검색 결과 없음(2026-09-22).
  'adidas-adizero-adios-pro-5-release-2026': {
    data: '$380 AUD · 카본 ENERGYRIM 신설 · 한국·미국 미출시(2026-09-22 확인)',
  },
  // 출처: seoul.bbangrun.com 대회소개·코스·참가권 페이지(2026-09-21 확인) —
  // 11/14 뚝섬한강공원, 10K·5K 각 59,000원, 제한시간 공식 페이지 간 불일치(참가권 100/60분 vs 코스 90/90분).
  'seoul-bbangbbang-run': {
    title: '서울 빵빵런2026, 오늘 접수 시작',
    subtitle: '대전 이어 서울에서도 — 11월 14일 뚝섬한강공원',
    data: '10K·5K 각 5.9만원 · 접수 9/21 15시 오픈 · 환불 10/2 17시까지',
  },
  // 출처: RunRepeat 랩(Structure 26·Adrenaline GTS 25·Kayano 33·Arahi 8, 2026-09-27 확인) + nike.com/kr 제품 페이지 —
  // 비틀림 강성 14.0Nm(넷 중 최저)·힐 에너지 리턴 57.2%(최고)·169,000원·반 사이즈 크게.
  'nike-structure-26-review': {
    title: '나이키 스트럭처 26, 가장 유연한 안정화',
    subtitle: '카야노 33·어드레날린 25·아라히 8과 같은 기준으로 실측 비교',
    data: '비틀림 강성 14.0Nm(넷 중 최저) · 에너지 리턴 57.2% · 16.9만원 · 반 사이즈 크게',
  },
  // 출처: fila.co.kr 대회 페이지·RUN/ESPRESSO 패키지 페이지·스피드템포 플러스 상품 페이지(2026-09-27 확인) —
  // 11/15 상암 평화의광장 10K, RUN 70,000원·ESPRESSO 179,000원(신발 정가와 동일), 환불 9/30 17시.
  'fila-run-espresso-10k-seoul': {
    title: '휠라 런앤에스프레소 10K, 추가 접수 중',
    subtitle: '11월 15일 상암 — ESPRESSO 패키지 가격이 신발 정가와 같다',
    data: 'RUN 7만 · ESPRESSO 17.9만(스피드템포 플러스 포함) · 환불 9/30 17시까지',
  },
  // 출처: smtownrunclub.com 규정·안내 이미지 + KREAM 상품 페이지(2026-09-18 확인) —
  // 2차 9/10 판매 종료, 양도 불가, 공연 입장 배번 필수, 15:30 WayV·민호·하츠투하츠.
  'smtown-run-club': {
    title: 'SMTOWN RUN CLUB, 배번이 입장권',
    subtitle: '2차 접수까지 마감 — 10월 3일 영종도 당일 시간표와 셔틀',
    data: '10K · 10:00 그룹 출발 · 15:30 WayV·민호·하츠투하츠 · 양도 불가',
  },
};
