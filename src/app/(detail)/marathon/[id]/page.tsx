import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getMarathonEventById, getMarathonEvents } from '@/lib/data/marathon';
import { formatDateKo, kstIsoDate } from '@/lib/format';
import { META_DESC_MAX, truncateAtWord, formatFee, formatTimeLimit, feeSummary, splitSentences } from '@/lib/marathon/format';
import { RaceStatusBadge, RaceDayBadge } from '@/components/marathon/race-live-badges';
import { bandOf, displayStatusOf } from '@/lib/marathon/bands';
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE, ADSENSE_SLOTS } from '@/lib/constants';
import { breadcrumbJsonLd } from '@/lib/seo/breadcrumb';
import { Calendar, MapPin, ExternalLink, ArrowLeft, Trophy, Mountain, Clock, Users, Bus, Car, Package, Timer, Droplets, Route, Award, CircleGauge, Wallet, FileText, Gift } from 'lucide-react';
import { MarathonShoeBridge } from '@/components/marathon/shoe-bridge';
import { CourseMap } from '@/components/marathon/course-map';
import { AdSlot } from '@/components/ads/ad-slot';

type MarathonDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export function generateStaticParams() {
  const events = getMarathonEvents();
  return events.map((event) => ({
    id: event.id,
  }));
}

export async function generateMetadata({ params }: MarathonDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const event = getMarathonEventById(id);

  if (!event) {
    return {
      title: '대회를 찾을 수 없습니다',
      description: '요청하신 마라톤 대회를 찾을 수 없습니다.',
    };
  }

  // 날짜는 연도를 떼고(검색 시점에 그해 대회인 게 자명하다) 요일만 남긴다.
  const shortDate = formatDateKo(event.date, { weekday: true }).replace(/^\d{4}년 /, '');

  // ── title ────────────────────────────────────────────────────────────
  // 2026-08-31 개편. 그 전에는 `{대회명} | {장소}` 였는데, 검색자가 원하는 단어가
  // 하나도 없었다. Bing 실측에서 "손기정마라톤" 6위가 우리였고 5위가 러닝위키였는데
  // 저쪽 타이틀은 "…접수 일정·정보 총정리 | 참가비·코스"였다 — 같은 유형 페이지끼리
  // 갈린 건 순위가 아니라 **타이틀이 약속하는 내용**이었다.
  //
  //   · 회차(제22회)는 검색어로 거의 안 쓰이면서 20~30자를 먹는다 → 타이틀에서만 벗긴다
  //     (데이터는 그대로 두므로 본문·구조화 데이터에는 남는다)
  //   · 의도 키워드는 대회명 **바로 뒤**에 붙인다. 뒤로 밀면 SERP 에서 잘린다
  //   · 접수가 끝난 대회에 "접수"를 걸면 클릭 후 실망을 준다 → 상태로 갈린다
  //     ('마감'과 '대회종료'는 검색자 입장에서 같은 상태라 둘로만 나눈다)
  const shortName = event.name
    .replace(/\s*\(제\d+회\)/, '')
    // 영문 병기 괄호도 벗긴다 — "(ASICS SEOUL SHINMUN GO FREE RUN)" 하나가 33자다.
    // ⚠️ 괄호 안에 한글이 있으면 남긴다. "(뉴발란스 런유어웨이)"는 장식이 아니라
    //    실제 최다 유입 검색어라("런유어웨이" 145노출) 빼면 매칭을 잃는다.
    .replace(/\s*\([^)가-힣]*\)/g, '')
    .trim();
  const shortPlace = event.location.replace(/\s*\([^)]*\)\s*$/, '');
  // 연기(새 날짜 미정)면 원래 날짜를 제목에 걸지 않는다 — 그날 열리는 대회처럼 읽힌다
  const dateOnly = event.scheduleUnverified ? '일정 확인 필요' : event.postponed ? '일정 연기' : shortDate.replace(/\s*\([일월화수목금토]\)/, '');
  const now = Date.now();
  const status = displayStatusOf(event, kstIsoDate(now), now);
  const acceptsEntry = status === '접수중' || status === '접수예정';
  const intentKeywords = event.scheduleUnverified ? '일정·자료 확인 현황' : event.registrationStatusUnverified ? '참가비·코스·접수 확인' : acceptsEntry ? '접수·참가비·코스' : '코스·참가비·기념품';
  // 사이트명은 app/layout.tsx 의 title.template(`%s | ${SITE_NAME}`)이 붙인다 — 여기서 또 붙이면 두 번 나온다.
  // 그 9자(" | 러닝의 모든것")까지 합쳐 60자 안에 들어가야 SERP 에서 안 잘린다.
  const titleHead = `${shortName} ${intentKeywords}`;
  const withPlace = `${titleHead} | ${dateOnly}${event.postponed ? ' ·' : ''} ${shortPlace}`;
  // 영문 장문 대회명은 벗겨내도 길다 — 그때는 장소를 접는다(날짜가 장소보다 검색 의도에 가깝다)
  const title = withPlace.length <= 51 ? withPlace : `${titleHead} | ${dateOnly}`;

  // description 앞부분은 검색 스니펫으로 잘려 나가는 자리다(대략 155자).
  // 그 자리에 난이도·출발시각 같은 스펙을 넣으면 "지금 신청할 수 있나"라는 질문에
  // 답하지 못한 채 잘린다 — 접수 상태를 먼저 놓고, 대회 고유 설명이 그 뒤를 잇게 한다.
  // 대회명은 title 이 이미 말한다. 스니펫에서 반복하면 155자 중 20~30자를 그대로 버린다.
  const descParts = event.scheduleUnverified
    ? [`공식 일정 미확인. 참고 일정 ${shortDate}. 최종 변경·실제 개최 여부는 확인되지 않았습니다.`]
    : event.postponed
    ? [`일정 연기 — 새 날짜 미정(원래 ${shortDate}). ${event.location}. ${event.distances.join('·')}.`]
    : [`${shortDate} ${event.location}. ${event.distances.join('·')}.`];
  if (event.registrationStatusUnverified) {
    descParts.push('현재 접수 가능 여부 미확인. 신청 전 공식 페이지를 확인하세요.');
  } else if (status === '접수중') {
    descParts.push(
      event.registrationEnd
        ? `접수중 (${formatDateKo(event.registrationEnd, { weekday: true })}${event.registrationEndTime ? ` ${event.registrationEndTime}` : ''} 마감).`
        : '접수중 (마감일 없이 선착순).',
    );
  } else if (status === '접수예정') {
    descParts.push(
      event.registrationStart ? `접수 ${formatDateKo(event.registrationStart, { weekday: true })} 시작.` : '접수 예정.',
    );
  } else if (status === '마감') {
    descParts.push('접수 마감.');
  }
  // "~"는 "부터"로 읽히므로 배열 첫 항목(대개 풀코스=최고가)이 아니라 최저가를 쓴다
  const fees = event.scheduleUnverified || event.postponed ? undefined : event.raceInfo?.entryFees;
  if (fees?.length && fees.every(fee => !fee.currency || fee.currency === 'KRW')) {
    descParts.push(`참가비 ${formatFee(Math.min(...fees.map(fee => fee.fee)))}~.`);
  } else if (fees?.length) {
    descParts.push(`참가비 ${feeSummary(fees)}.`);
  }
  // 여기까지가 "언제·어디서·얼마"다. 남는 자리에만 대회 고유 설명을 채운다 —
  // 예전엔 event.description(300~700자)을 통째로 붙여 스니펫이 3~5배 초과했고,
  // 검색 결과에서는 어차피 잘려 나가 뒷부분이 버려지고 있었다.
  const head = descParts.join(' ');
  const room = META_DESC_MAX - head.length - 1;
  const tail = room >= 40 ? truncateAtWord(event.description ?? '', room) : '';
  const description = tail ? `${head} ${tail}` : head;

  return {
    title,
    description,
    keywords: [
      event.name, event.location, event.region,
      '마라톤', '마라톤 대회', '마라톤 일정',
      `${event.name} 참가비`, `${event.name} 코스`,
      ...event.distances,
    ].join(', '),
    openGraph: {
      type: 'article',
      locale: 'ko_KR',
      siteName: SITE_NAME,
      // ⚠️ **네이버는 이 값을 검색 결과 제목으로 쓴다**(2026-09-01 실측).
      // 예전 값 `${event.name} - ${SITE_NAME}` 이 그대로 노출돼, 위에서 공들여 붙인
      // 의도 키워드가 네이버에서는 통째로 빠지고 있었다 —
      // 고프리런이 "2026 아식스 서울신문 고프리런 (ASICS SEOUL SHINMUN GO FREE RUN)"으로
      // 떠 있었다. 구글은 <title> 을 쓰므로 그쪽엔 영향이 없다.
      // 날짜·장소는 뺀다. SNS 공유 카드에서는 군더더기이고, siteName 이 따로 나간다.
      title: titleHead,
      description,
      url: `${SITE_URL}/marathon/${id}`,
      // ⚠️ 페이지가 openGraph 를 지정하면 layout 의 것과 병합되지 않고 통째로 덮인다.
      // 이 한 줄이 없어서 대회 113개가 공유 카드에 이미지 없이 나가고 있었다(2026-08-31 확인).
      images: [DEFAULT_OG_IMAGE],
    },
    alternates: {
      canonical: `/marathon/${id}`,
    },
  };
}

const distanceColors: Record<string, string> = {
  '풀코스': 'bg-sky-100 text-sky-700 border-sky-200',
  '하프': 'bg-cyan-100 text-cyan-700 border-cyan-200',
  '10K': 'bg-slate-100 text-slate-700 border-slate-200',
  '5K': 'bg-stone-100 text-stone-700 border-stone-200',
  '울트라': 'bg-violet-100 text-violet-700 border-violet-200',
  '트레일': 'bg-amber-100 text-amber-700 border-amber-200',
};

const distanceDescriptions: Record<string, string> = {
  '풀코스': '42.195km - 풀 마라톤',
  '하프': '21.0975km - 하프 마라톤',
  '10K': '10km',
  '5K': '5km',
  '울트라': '풀마라톤 42.195km를 넘는 거리',
  '트레일': '산악/비포장 트레일 코스',
};

const difficultyStyles: Record<string, string> = {
  '초보자': 'bg-sky-100 text-sky-700',
  '중급': 'bg-amber-100 text-amber-700',
  '상급': 'bg-rose-100 text-rose-700',
};

export default async function MarathonDetailPage({ params }: MarathonDetailPageProps) {
  const { id } = await params;
  const event = getMarathonEventById(id);

  if (!event) {
    notFound();
  }

  // 클라이언트 배지에 넘길 최소 필드 — 대회 객체 전체를 넘기면 페이로드에 설명·코스가 통째로 실린다
  const buildTime = Date.now();
  const buildDate = kstIsoDate(buildTime);
  const liveEvent = {
    date: event.date,
    status: event.status,
    postponed: event.postponed,
    scheduleUnverified: event.scheduleUnverified,
    registrationStatusUnverified: event.registrationStatusUnverified,
    registrationStart: event.registrationStart,
    registrationEnd: event.registrationEnd,
    registrationEndTime: event.registrationEndTime,
  };
  const entryFees = event.scheduleUnverified || event.postponed ? undefined : event.raceInfo?.entryFees;
  const feePending = event.raceInfo?.entryFeesPending;
  const feeText = feeSummary(entryFees) ?? (feePending ? '참가비 미정' : null);
  const sentences = splitSentences(event.description);

  // 접수 마감 판정은 목록 밴드(bands.ts)와 같은 규칙 — **날짜가 수동 status를 이긴다.**
  // 2026-09-29 오사카(마감) 모바일 히어로에 마감일·registrationNote·확인일이 하나도 없이
  // "접수 7월 28일 시작"만 남아 접수 예정처럼 읽혔다. 아래 표시 조건이 접수중·접수예정만 봤다.
  // 빌드 시점 날짜라 배포 사이에는 낡을 수 있다. 상태·D-day 배지는 race-live-badges.tsx 가 마운트 후 다시 계산한다
  // (배지의 상태 판정은 bands.ts displayStatusOf — 마감일이 지났는데 접수중·접수예정이면 '마감', 연기는 먼저 알린다).
  const registrationClosed = bandOf(event, buildDate, buildTime) === 'closed';
  const registrationNeedsCheck = bandOf(event, buildDate, buildTime) === 'entry-checking';
  const showsRegistrationWindow = !event.scheduleUnverified && !registrationClosed && !registrationNeedsCheck
    && (event.status === '접수중' || event.status === '접수예정');

  // JSON-LD: SportsEvent (enriched)
  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'SportsEvent',
    name: event.name,
    startDate: event.date,
    description: event.description ||
      `${event.name} - ${event.location}에서 개최되는 ${event.distances.join(', ')} 마라톤 대회입니다.`,
    eventStatus: event.postponed ? 'https://schema.org/EventPostponed' : 'https://schema.org/EventScheduled',
    ...(event.postponed && { previousStartDate: event.date }),
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: event.location,
      ...(event.region !== '미정' && {
        address: {
          '@type': 'PostalAddress',
          addressCountry: ['오사카', '교토', '도쿄'].includes(event.region) ? 'JP' : 'KR',
          addressRegion: event.region,
        },
      }),
    },
    ...(event.website && { url: event.website }),
  };

  // Offers (entry fees) for structured data
  if (entryFees?.length) {
    jsonLd.offers = entryFees.map(fee => ({
      '@type': 'Offer',
      name: `${event.name} ${fee.distance}`,
      price: fee.fee,
      priceCurrency: fee.currency ?? 'KRW',
      ...(event.website && { url: event.website }),
    }));
  }

  const breadcrumbLd = breadcrumbJsonLd([
    { name: '마라톤 대회', path: '/marathon' },
    { name: event.name, path: `/marathon/${id}` },
  ]);

  // FAQ schema for events with practical data
  const faqItems: { question: string; answer: string }[] = [];
  if (entryFees?.length) {
    const amounts = entryFees.map(fee => `${fee.distance} ${formatFee(fee.fee, fee.currency)}`).join(', ');
    faqItems.push({
      question: `${event.name} 참가비는 얼마인가요?`,
      answer: [`${event.name} 참가비는 ${amounts}입니다.`, event.raceInfo?.entryFeeNote].filter(Boolean).join(' '),
    });
  }
  if (event.raceInfo?.timeLimits && event.raceInfo.timeLimits.length > 0) {
    const timeSummary = event.raceInfo.timeLimits.map(t => `${t.distance} ${formatTimeLimit(t.hours, t.minutes)}`).join(', ');
    faqItems.push({
      question: `${event.name} 제한시간은?`,
      answer: `${event.name} 제한시간은 ${timeSummary}입니다.`,
    });
  }
  if (event.courseInfo?.difficulty && event.courseInfo.terrain) {
    faqItems.push({
      question: `${event.name} 코스 난이도는?`,
      answer: `${event.courseInfo.difficulty} 난이도의 ${event.courseInfo.terrain} 코스입니다.${event.courseInfo.elevationGain ? ` 총 고저차 ${event.courseInfo.elevationGain}m.` : ''}${event.courseInfo.certification && event.courseInfo.certification !== '없음' ? ` ${event.courseInfo.certification} 공인 코스.` : ''}`,
    });
  }
  if (event.logistics?.publicTransport) {
    faqItems.push({
      question: `${event.name} 대중교통 접근 방법은?`,
      answer: event.logistics.publicTransport + (event.logistics.shuttle ? ` 셔틀버스: ${event.logistics.shuttle}` : ''),
    });
  }

  const faqJsonLd = faqItems.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  } : null;

  return (
    <>
      {!event.scheduleUnverified && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      {!event.scheduleUnverified && faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}

      <div className="space-y-4">
        {/* 브레드크럼 */}
        <nav className="section-card border border-[var(--accent-line)] bg-white/80 px-4 py-3" aria-label="breadcrumb">
          <ol className="flex items-center gap-1.5 text-sm">
            <li><Link href="/" className="text-secondary transition hover:text-sky-700">홈</Link></li>
            <li className="text-tertiary">/</li>
            <li><Link href="/marathon" className="text-secondary transition hover:text-sky-700">마라톤 대회</Link></li>
            <li className="text-tertiary">/</li>
            <li className="text-primary font-medium truncate">{event.name}</li>
          </ol>
        </nav>

        {/* 히어로 섹션 */}
        <div className={`section-card border border-[var(--accent-line)] bg-white/88 p-4 sm:p-6 ${event.isMajor ? 'ring-2 ring-sky-200' : ''}`}>
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {event.isMajor && (
              <span className="inline-flex items-center gap-1 rounded bg-[var(--navy)] px-2 py-1 text-xs font-bold text-white">
                <Trophy className="h-3 w-3" />
                MAJOR
              </span>
            )}
            {/* 상태·D-day 는 마운트 후 오늘 날짜로 다시 계산한다(빌드 시각에 굳지 않게) — race-live-badges.tsx */}
            <RaceStatusBadge event={liveEvent} buildTime={buildTime} />
            <RaceDayBadge event={liveEvent} buildTime={buildTime} />
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-4">{event.name}</h1>

          {/*
            핵심 정보를 설명보다 **위**에 둔다. 종전에는 336자짜리 통짜 문단이 먼저 나와
            "언제·어디서·얼마" 를 찾으려면 8줄을 읽어야 했다(2026-08-23 육안 확인).
            방문자는 대회 정보를 확인하러 오지 대회 소개를 읽으러 오지 않는다 —
            같은 날 실측에서 마라톤 진입 세션의 88.8%가 이 페이지 하나만 보고 나갔다.
          */}
          <div className="grid gap-2.5 text-secondary sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 shrink-0 text-sky-700" />
              <span className="font-medium text-primary">{event.scheduleUnverified && '참고 일정 · '}{formatDateKo(event.date, { weekday: true })}{event.postponed && ' → 일정 연기(새 날짜 미정)'}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 shrink-0 text-sky-700" />
              <span>{event.location}</span>
            </div>
          </div>
          {event.website && (
            <a
              href={event.website}
              target="_blank"
              rel="noopener noreferrer"
              className="my-3 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--navy)] px-4 py-2 text-sm font-medium text-white transition hover:bg-[var(--navy-soft)]"
            >
              <ExternalLink className="h-4 w-4" />
              대회 공식 사이트
            </a>
          )}
          <div className="grid gap-2 text-sm text-secondary sm:grid-cols-2">
            {event.distances.length > 0 && (
              <div className="flex items-center gap-2">
                <Route className="h-5 w-5 shrink-0 text-sky-700" />
                <span>{event.distances.join(' · ')}</span>
              </div>
            )}
            {feeText && (
              <div className="flex items-center gap-2">
                <Wallet className="h-5 w-5 shrink-0 text-sky-700" />
                <span>{feeText}</span>
              </div>
            )}
            {/* 마감된 대회에서 '시작'만 단독으로 남으면 접수 예정처럼 읽힌다 — 마감이면 아래 '접수 마감' 줄로 대신한다 */}
            {!event.scheduleUnverified && event.registrationStart && !registrationClosed && !registrationNeedsCheck && (
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 shrink-0 text-sky-700" />
                <span>
                  접수 <span className="font-medium text-primary">{formatDateKo(event.registrationStart, { weekday: true })}</span> 시작
                </span>
              </div>
            )}
            {/*
              접수 마감을 이 자리에 세운다 — 신청 여부를 가르는 가장 급한 정보인데
              그동안 화면 어디에도 없었다(2026-08-25 실측: 경주 페이지에서 '마감' 관련
              문구 0건). 상단 배지는 '접수중'이라고만 해서 확인된 정보처럼 읽혔다.

              ⚠️ **마감일이 없으면 비워두지 않고 '미확인'이라고 적는다.** 빈 값은
              '마감일이 없다'가 아니라 '우리가 아직 확인 못 했다'는 뜻인데, 안 적으면
              전자로 읽혀 사용자가 여유 있다고 믿고 갔다가 마감을 맞는다.

              단, 공식이 마감일을 날짜로 고지하지 않는 대회(선착순 마감)가 많다 —
              2026-08-27 전수 확인 결과 접수중 29건 중 12건이 이 방식. 그 경우
              registrationNote 에 공식 표기를 그대로 담아 '미확인' 대신 보여준다.
              확인했는데 날짜가 없는 것과 확인 안 한 것은 다른 상태다.
            */}
            {showsRegistrationWindow && (
              <div className="flex items-start gap-2">
                <Timer className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" />
                {event.registrationEnd ? (
                  <span>
                    {event.registrationPhaseLabel ?? '접수'} <span className="font-medium text-primary">{formatDateKo(event.registrationEnd, { weekday: true })}{event.registrationEndTime && ` ${event.registrationEndTime}`}</span> 마감
                  </span>
                ) : event.registrationNote ? (
                  <span className="font-medium text-primary">{event.registrationNote}</span>
                ) : (
                  <span className="text-tertiary">
                    접수 마감일 <span className="font-medium">미확인</span>
                    {event.website ? ' — 공식 홈에서 확인하세요' : ''}
                  </span>
                )}
              </div>
            )}
            {registrationNeedsCheck && (
              <div className="flex items-start gap-2 sm:col-span-2">
                <Timer className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" />
                <div>
                  <span className="font-medium text-primary">현재 접수 가능 여부 미확인</span>
                </div>
              </div>
            )}
            {/*
              마감된 대회는 "지금 신청 가능한가"의 답(마감)과 다음 관문(추첨 결과·결제 기한·환불 등)을
              registrationNote 로 보여준다. 노트는 마감 후 시제로 적혀 있다(2026-09-29 마감 34건 확인).
              노트 원문의 ** 강조 표기는 렌더하지 않고 걷어낸다.
            */}
            {registrationClosed && (
              <div className="flex items-start gap-2 sm:col-span-2">
                <Timer className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" />
                <div>
                  <span className="font-medium text-primary">접수 마감</span>
                  {event.registrationEnd && (
                    <span> · {formatDateKo(event.registrationEnd, { weekday: true })}{event.registrationEndTime && ` ${event.registrationEndTime}`}까지</span>
                  )}
                </div>
              </div>
            )}
          </div>
          {event.registrationNote && (registrationClosed || registrationNeedsCheck || (showsRegistrationWindow && event.registrationEnd)) && (
            <details className="mt-2 border-t border-border text-sm">
              <summary className="cursor-pointer py-3 font-medium text-primary">접수 조건과 유의사항</summary>
              <p className="leading-relaxed text-secondary">{event.registrationNote.replace(/\*\*/g, '')}</p>
            </details>
          )}
          {event.postRaceNote && (
            <div className="mt-4 space-y-1 text-sm leading-relaxed">
              <p className="font-medium text-primary">대회 후 안내</p>
              <p className="text-secondary">{event.postRaceNote}</p>
              {event.lastVerified && (
                <p className="text-xs text-tertiary">{formatDateKo(event.lastVerified)} 확인 기준</p>
              )}
            </div>
          )}
          {/*
            status 를 마지막으로 확인한 날. 대회 status·참가비는 시간이 지나면 자동으로
            틀려지는 값이라, 언제 기준인지 없이 '접수중'만 보이면 그 자체가 오해를 만든다.
            현재 lastVerified 는 111개 중 18개(16%)에만 있어 없는 경우가 더 많다 —
            그 사실도 감추지 않는다.
          */}
          {(registrationClosed || registrationNeedsCheck || event.status === '접수중' || event.status === '접수예정') && (
            <p className="mt-3 font-mono text-[11px] text-tertiary">
              {registrationNeedsCheck
                ? '현재 신청·결제 가능 여부 미확인 — 공식 접수처에서 확인하세요'
                : event.lastVerified
                ? `접수 상태 ${formatDateKo(event.lastVerified, { weekday: true })} 확인 기준`
                : registrationClosed
                  ? '접수 상태 확인일 미기록 — 공식 공지를 확인하세요'
                  : '접수 상태 확인일 미기록 — 신청 전 공식 공지를 확인하세요'}
            </p>
          )}

          {sentences.length > 0 && (
            <details className="mt-3 border-t border-border text-sm">
              <summary className="cursor-pointer py-3 font-medium text-primary">대회 소개와 일정 안내</summary>
              <div className="space-y-2 leading-relaxed text-secondary">
                {sentences.map((sentence, i) => <p key={i}>{sentence}</p>)}
              </div>
            </details>
          )}

          {event.factCheck && (
            <div className="mt-4 space-y-2 text-sm leading-relaxed text-secondary">
              <p className="font-medium text-primary">{event.scheduleUnverified ? '자료 점검' : '정보 확인'} · {formatDateKo(event.factCheck.checkedAt)}</p>
              {event.factCheck.note && <p>{event.factCheck.note}</p>}
              <ul className="space-y-1">
                {event.factCheck.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                      {source.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* 참가 종목 */}
        <div className="section-card border border-[var(--accent-line)] bg-white/84 p-6">
          <h2 className="text-lg font-bold text-primary mb-4">참가 종목</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {event.distances.map((distance) => (
              <div
                key={distance}
                className={`rounded-[4px] border p-4 ${distanceColors[distance] || 'bg-gray-50 border-gray-200 text-gray-700'}`}
              >
                <span className="text-lg font-bold">{distance}</span>
                <p className="text-sm mt-1 opacity-80">{distanceDescriptions[distance]}</p>
                {distance === '울트라' && (
                  <a href="https://worldathletics.org/news/news/ultrarunning-introduction" target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-xs underline underline-offset-2">
                    거리 용어 기준 · World Athletics
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 본문 중간 광고 — raceInfo/courseInfo 있는(콘텐츠 충분한) 대회만 노출 (얇은 페이지 광고과다 정책 회피) */}
        {(event.raceInfo || event.courseInfo) && (
          <AdSlot
            slot={ADSENSE_SLOTS.marathonInArticle}
            format="fluid"
            layout="in-article"
            layoutKey="-fb+5w+4e-db+86"
            label="본문 중간 광고"
          />
        )}

        {/* 대회 정보 */}
        <div className="section-card border border-[var(--accent-line)] bg-white/84 p-6">
          <h2 className="text-lg font-bold text-primary mb-4">대회 정보</h2>
          <dl className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[4px] bg-surface p-3">
              <dt className="text-xs text-secondary mb-1">지역</dt>
              <dd className="font-medium text-primary">{event.region}</dd>
            </div>
            <div className="rounded-[4px] bg-surface p-3">
              <dt className="text-xs text-secondary mb-1">개최 장소</dt>
              <dd className="font-medium text-primary">{event.location}</dd>
            </div>
            <div className="rounded-[4px] bg-surface p-3">
              <dt className="text-xs text-secondary mb-1">대회 일시</dt>
              <dd className="font-medium text-primary">{event.scheduleUnverified && '참고 일정 · '}{formatDateKo(event.date, { weekday: true })}{event.postponed && ' → 일정 연기(새 날짜 미정)'}</dd>
            </div>
            <div className="rounded-[4px] bg-surface p-3">
              <dt className="text-xs text-secondary mb-1">접수 상태</dt>
              <dd>
                <RaceStatusBadge event={liveEvent} buildTime={buildTime} size="sm" />
              </dd>
              {event.lastVerified && (
                <p className="mt-1.5 text-[11px] leading-snug text-secondary">
                  {event.lastVerified.replace(/-/g, '.')} {event.scheduleUnverified ? '자료 점검 · 공식 일정 미확인' : '확인 · 신청 전 공식 페이지에서 다시 확인하세요.'}
                </p>
              )}
            </div>
          </dl>
        </div>

        {event.id === 'sonkeechung-peace-marathon-2026' && (
          <Link href="/marathon/sonkeechung-peace-marathon-2026/preview" className="block rounded-[4px] border border-[#b9b7a1] bg-[#1b2a22] px-6 py-6 text-[#eee8da] transition hover:bg-[#26392d]">
            <span className="text-[10px] tracking-[.18em] text-[#e2c18e]">COURSE FILM / 42.195 KM</span>
            <h2 className="mt-2 text-xl font-semibold">손기정 풀코스, 3D로 먼저 달려보기 ↗</h2>
            <p className="mt-2 text-xs leading-relaxed text-[#b9c2b2]">임진각에서 두 반환점을 지나 다시 임진각으로 · 공개 GPX 기반 참고 경로</p>
          </Link>
        )}

        {/* 코스 정보 */}
        {event.courseInfo && (
          <div className="section-card border border-[var(--accent-line)] bg-white/84 p-6">
            <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
              <Route className="h-5 w-5 text-sky-700" />
              코스 정보
            </h2>
            <div className="space-y-4">
              {event.courseInfo.gpx && (
                <CourseMap eventId={event.id} gpx={event.courseInfo.gpx} />
              )}

              <div className="flex flex-wrap gap-2">
                {event.courseInfo.difficulty && (
                  <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium ${difficultyStyles[event.courseInfo.difficulty]}`}>
                    <CircleGauge className="h-3.5 w-3.5" />
                    {event.courseInfo.difficulty}
                  </span>
                )}
                {event.courseInfo.terrain && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                    <Mountain className="h-3.5 w-3.5" />
                    {event.courseInfo.terrain}
                  </span>
                )}
                {event.courseInfo.certification && event.courseInfo.certification !== '없음' && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-3 py-1 text-sm font-medium text-sky-700">
                    <Award className="h-3.5 w-3.5" />
                    {event.courseInfo.certification} 공인
                  </span>
                )}
                {event.courseInfo.isLoopCourse !== undefined && (
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-600">
                    {event.courseInfo.isLoopCourse ? '순환 코스' : '편도 코스'}
                  </span>
                )}
              </div>

              <dl className="grid gap-3 sm:grid-cols-2">
                {event.courseInfo.elevationGain !== undefined && (
                  <div className="rounded-[4px] bg-surface p-3">
                    <dt className="text-xs text-secondary mb-1">총 고저차</dt>
                    <dd className="font-medium text-primary">{event.courseInfo.elevationGain}m</dd>
                  </div>
                )}
                {event.courseInfo.courseDescription && (
                  <div className="rounded-[4px] bg-surface p-3 sm:col-span-2">
                    <dt className="text-xs text-secondary mb-1">코스 설명</dt>
                    <dd className="font-medium text-primary text-sm leading-relaxed">{event.courseInfo.courseDescription}</dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        )}

        {/* 참가 안내 */}
        {event.raceInfo && (
          <div className="section-card border border-[var(--accent-line)] bg-white/84 p-6">
            <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
              <Users className="h-5 w-5 text-sky-700" />
              참가 안내
            </h2>
            <div className="space-y-5">
              {/* 출발 시간 & 참가 규모 */}
              {(event.raceInfo.startTime || event.raceInfo.expectedParticipants || event.raceInfo.aidStations || event.raceInfo.aidInterval) && (
                <div className="flex flex-wrap gap-4">
                  {event.raceInfo.startTime && (
                    <div className="flex items-center gap-2 rounded-[4px] bg-surface px-4 py-2.5">
                      <Clock className="h-4 w-4 text-sky-700" />
                      <div>
                        <span className="text-xs text-secondary">출발 시간</span>
                        <p className="font-bold text-primary">{event.raceInfo.startTime}</p>
                      </div>
                    </div>
                  )}
                  {event.raceInfo.expectedParticipants && (
                    <div className="flex items-center gap-2 rounded-[4px] bg-surface px-4 py-2.5">
                      <Users className="h-4 w-4 text-sky-700" />
                      <div>
                        <span className="text-xs text-secondary">예상 참가 규모</span>
                        <p className="font-bold text-primary">{event.raceInfo.expectedParticipants.toLocaleString('ko-KR')}명</p>
                      </div>
                    </div>
                  )}
                  {(event.raceInfo.aidStations || event.raceInfo.aidInterval) && (
                    <div className="flex items-center gap-2 rounded-[4px] bg-surface px-4 py-2.5">
                      <Droplets className="h-4 w-4 text-sky-700" />
                      <div>
                        <span className="text-xs text-secondary">에이드 스테이션</span>
                        <p className="font-bold text-primary">
                          {event.raceInfo.aidStations && `${event.raceInfo.aidStations}개소 `}
                          {event.raceInfo.aidInterval && <span className="text-sm font-normal text-secondary">{event.raceInfo.aidInterval}</span>}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 참가비 */}
              {entryFees && entryFees.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-secondary mb-2">참가비</h3>
                  <div className="overflow-hidden rounded-[4px] border border-border">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-surface">
                          <th className="px-4 py-2 text-left font-medium text-secondary">종목</th>
                          <th className="px-4 py-2 text-right font-medium text-secondary">참가비</th>
                        </tr>
                      </thead>
                      <tbody>
                        {entryFees.map(fee => (
                          <tr key={fee.distance} className="border-t border-border">
                            <td className="px-4 py-2 font-medium text-primary">{fee.distance}</td>
                            <td className="px-4 py-2 text-right text-primary">{formatFee(fee.fee, fee.currency)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {event.raceInfo.entryFeeNote && (
                    <p className="mt-2 text-sm text-secondary">{event.raceInfo.entryFeeNote}</p>
                  )}
                </div>
              )}
              {feePending && (
                <p className="text-sm text-secondary">
                  참가비 미정 · <a href={feePending.url} className="underline" target="_blank" rel="noopener noreferrer">주최 측 요강</a>
                </p>
              )}

              {/* 제한 시간 */}
              {event.raceInfo.timeLimits && event.raceInfo.timeLimits.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-secondary mb-2">제한 시간</h3>
                  <div className="overflow-hidden rounded-[4px] border border-border">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-surface">
                          <th className="px-4 py-2 text-left font-medium text-secondary">종목</th>
                          <th className="px-4 py-2 text-right font-medium text-secondary">제한 시간</th>
                        </tr>
                      </thead>
                      <tbody>
                        {event.raceInfo.timeLimits.map((tl) => (
                          <tr key={tl.distance} className="border-t border-border">
                            <td className="px-4 py-2 font-medium text-primary">{tl.distance}</td>
                            <td className="px-4 py-2 text-right text-primary flex items-center justify-end gap-1">
                              <Timer className="h-3.5 w-3.5 text-secondary" />
                              {formatTimeLimit(tl.hours, tl.minutes)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 기념품 · 지급품 — 신청 전에 실제로 확인하는 항목이다 */}
        {event.raceKit && (
          <div className="section-card border border-[var(--accent-line)] bg-white/84 p-6">
            <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
              <Gift className="h-5 w-5 text-sky-700" />
              기념품 · 지급품
            </h2>
            <div className="space-y-3">
              {/* 공식 발표 이미지만 넣는다(타입 주석 참조). 공식 기념품 이미지는 세로로 긴
                  안내 배너가 많아(실측 최대 1508×8191) 잘라서 미리보기하면 내용이 사라지고,
                  펼쳐 두면 페이지가 2~3화면 늘어난다 — 접기 안에 원본 비율로 담는다. */}
              {event.raceKit.images && event.raceKit.images.length > 0 && (
                <details className="rounded-[4px] border border-border bg-surface">
                  <summary className="cursor-pointer list-none px-3 py-2 text-sm font-semibold text-signal-dark [&::-webkit-details-marker]:hidden">
                    공식 기념품 이미지 {event.raceKit.images.length}장 보기
                  </summary>
                  <div className="space-y-2 px-3 pb-3">
                    {event.raceKit.images.map((im) => (
                      <Image
                        key={im.src}
                        src={im.src}
                        alt={im.alt}
                        width={800}
                        height={600}
                        sizes="(max-width: 768px) 100vw, 640px"
                        className="h-auto w-full rounded-[4px] border border-border"
                        loading="lazy"
                      />
                    ))}
                  </div>
                </details>
              )}
              {event.raceKit.items && event.raceKit.items.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {event.raceKit.items.map((it) => (
                    <li
                      key={it}
                      className="rounded-full border border-[var(--accent-line)] bg-surface px-3 py-1 text-sm text-primary"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              )}
              {event.raceKit.byDistance?.map((b) => (
                <div key={b.distance} className="rounded-[4px] bg-surface p-3">
                  <dt className="text-xs text-secondary mb-1">{b.distance} 전용 기념품</dt>
                  <dd className="text-sm font-medium text-primary">{b.item}</dd>
                </div>
              ))}
              {/* 미확정을 비워 두면 '안 준다'로 읽힌다 — 공식 표기를 그대로 노출한다 */}
              {event.raceKit.pending && (
                <p className="rounded-[4px] border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-800">
                  {event.raceKit.pending}
                </p>
              )}
              {event.raceKit.verifiedAt && (
                <p className="text-[11px] text-secondary">
                  공식 발표 기준 · {event.raceKit.verifiedAt} 확인
                </p>
              )}
            </div>
          </div>
        )}

        {/* 교통/편의 */}
        {event.logistics && (
          <div className="section-card border border-[var(--accent-line)] bg-white/84 p-6">
            <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
              <Bus className="h-5 w-5 text-sky-700" />
              교통 · 편의
            </h2>
            <dl className="grid gap-3">
              {event.logistics.publicTransport && (
                <div className="flex items-start gap-3 rounded-[4px] bg-surface p-3">
                  <Bus className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" />
                  <div>
                    <dt className="text-xs text-secondary mb-0.5">대중교통</dt>
                    <dd className="font-medium text-primary text-sm">{event.logistics.publicTransport}</dd>
                  </div>
                </div>
              )}
              {event.logistics.shuttle && (
                <div className="flex items-start gap-3 rounded-[4px] bg-surface p-3">
                  <Bus className="mt-0.5 h-5 w-5 shrink-0 text-slate-700" />
                  <div>
                    <dt className="text-xs text-secondary mb-0.5">셔틀버스</dt>
                    <dd className="font-medium text-primary text-sm">{event.logistics.shuttle}</dd>
                  </div>
                </div>
              )}
              {event.logistics.parking && (
                <div className="flex items-start gap-3 rounded-[4px] bg-surface p-3">
                  <Car className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" />
                  <div>
                    <dt className="text-xs text-secondary mb-0.5">주차</dt>
                    <dd className="font-medium text-primary text-sm">{event.logistics.parking}</dd>
                  </div>
                </div>
              )}
              {event.logistics.bagStorage !== undefined && (
                <div className="flex items-start gap-3 rounded-[4px] bg-surface p-3">
                  <Package className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <div>
                    <dt className="text-xs text-secondary mb-0.5">짐보관</dt>
                    <dd className="font-medium text-primary text-sm">{event.logistics.bagStorage ? '짐보관 서비스 제공' : '짐보관 서비스 없음'}</dd>
                  </div>
                </div>
              )}
            </dl>
          </div>
        )}

        {/* 뒤로가기 */}
        <div className="pt-2">
          <Link
            href="/marathon"
            className="inline-flex items-center gap-1.5 text-sm text-secondary transition hover:text-sky-700"
          >
            <ArrowLeft className="h-4 w-4" />
            전체 대회 목록으로 돌아가기
          </Link>
        </div>

        {!event.scheduleUnverified && (
          <MarathonShoeBridge distances={event.distances} eventName={event.name} />
        )}

        {/* 본문 하단 광고 */}
        <AdSlot slot={ADSENSE_SLOTS.marathonBottom} format="auto" label="본문 하단 광고" />

        <div className="h-28 md:h-20" aria-hidden="true" />
      </div>
    </>
  );
}
