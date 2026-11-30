import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border py-10 mt-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div>
            <h3 className="font-bold mb-2 text-primary">러닝의 모든것</h3>
            <p className="text-sm text-secondary">한국 러너를 위한 전문 러닝화 리뷰</p>
          </div>
          <div className="grid grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-8 break-keep">
            <div>
              <h4 className="font-medium text-sm mb-3 text-primary">카테고리</h4>
              <ul className="space-y-2 text-sm text-secondary">
                <li><Link href="/best/beginner" className="hover:text-primary transition">입문화</Link></li>
                <li><Link href="/best/daily-trainer" className="hover:text-primary transition">데일리</Link></li>
                <li><Link href="/best/racing" className="hover:text-primary transition">레이싱</Link></li>
                <li><Link href="/best" className="hover:text-primary transition">전체 가이드 →</Link></li>
                <li><Link href="/saved" className="hover:text-primary transition">찜한 목록 ♡</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-sm mb-3 text-primary">에너지 젤</h4>
              <ul className="space-y-2 text-sm text-secondary">
                <li><Link href="/gels" className="hover:text-primary transition">전체 보기</Link></li>
                <li><Link href="/gels/maurten-gel-100" className="hover:text-primary transition">Maurten Gel 100</Link></li>
                <li><Link href="/gels/k-yanggang" className="hover:text-primary transition">양갱</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-sm mb-3 text-primary">러닝복 원단</h4>
              <ul className="space-y-2 text-sm text-secondary">
                <li><Link href="/fabrics" className="hover:text-primary transition">원단 사전</Link></li>
                <li><Link href="/fabrics/kca-running-jacket-2025" className="hover:text-primary transition">재킷 8종 실측</Link></li>
                <li><Link href="/fabrics/polyester" className="hover:text-primary transition">폴리에스터</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-sm mb-3 text-primary">마라톤 대회</h4>
              <ul className="space-y-2 text-sm text-secondary">
                <li><Link href="/marathon" className="hover:text-primary transition">전체 일정</Link></li>
                <li><Link href={{ pathname: '/marathon', query: { status: '접수중' } }} className="hover:text-primary transition">접수중 대회</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-sm mb-3 text-primary">블로그</h4>
              <ul className="space-y-2 text-sm text-secondary">
                <li><Link href="/blog" className="hover:text-primary transition">전체 보기</Link></li>
                <li><Link href="/blog/first-running-shoe-guide-2026" className="hover:text-primary transition">초보자 가이드</Link></li>
                <li><Link href="/blog/wide-feet-running-shoes-korea" className="hover:text-primary transition">발볼 넓은 분</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-sm mb-3 text-primary">정보</h4>
              <ul className="space-y-2 text-sm text-secondary">
                <li><Link href="/running-card" prefetch={false} className="hover:text-primary transition">나의 러닝카드 만들기</Link></li>
                <li><Link href="/about" className="hover:text-primary transition">사이트 소개</Link></li>
                <li><Link href="/faq" className="hover:text-primary transition">자주 묻는 질문</Link></li>
                <li><Link href="/privacy" className="hover:text-primary transition">개인정보처리방침</Link></li>
                <li><Link href="/contact" className="hover:text-primary transition">문의하기</Link></li>
              </ul>
            </div>
          </div>
        </div>
        {/* 법적 고지 */}
        <div className="border-t border-border mt-8 pt-6">
          <p className="text-xs text-tertiary leading-relaxed max-w-3xl mx-auto text-center mb-4">
            <strong>러닝의 모든것</strong>은 상품 판매 당사자가 아니며, 제휴 업체가 제공하는 상품 정보 및 거래에 대하여 법적 책임을 지지 않습니다.
            상품의 상태, 배송, 환불 및 정품 여부 등에 관한 모든 책임은 실제 판매처에 있습니다.
            이 포스팅은 네이버 쇼핑 커넥트 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다.{' '}
            <Link href="/legal" className="underline hover:text-secondary">자세히 보기</Link>
          </p>
          <p className="text-center text-xs text-tertiary">
            © {new Date().getFullYear()} 러닝의 모든것
          </p>
        </div>
      </div>
    </footer>
  );
}
