import Link from 'next/link';
import { Clover, Instagram, Twitter, Linkedin, Youtube, Mail } from 'lucide-react';
import { ROUTES } from '@/lib/constants/routes';

const footerLinks = {
  서비스: [
    { label: '전문가 찾기', href: ROUTES.EXPERTS },
    { label: '프로젝트 관리', href: '/projects' },
    { label: 'AI 규제 검토', href: '/ai-tools' },
    { label: 'AI 성분 분석', href: '/ai-tools' },
    { label: '요금제', href: ROUTES.PRICING },
  ],
  리소스: [
    { label: '블로그', href: ROUTES.BLOG },
    { label: '성공 사례', href: '/case-studies' },
    { label: '도움말', href: ROUTES.HELP },
    { label: 'API 문서', href: '/api-docs' },
    { label: '파트너십', href: '/partners' },
  ],
  회사: [
    { label: '소개', href: ROUTES.ABOUT },
    { label: '채용', href: '/careers' },
    { label: '보도자료', href: '/press' },
    { label: '문의하기', href: ROUTES.CONTACT },
  ],
  법적고지: [
    { label: '이용약관', href: '/terms' },
    { label: '개인정보처리방침', href: '/privacy' },
    { label: '쿠키 정책', href: '/cookies' },
    { label: '환불 정책', href: '/refund-policy' },
  ],
};

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
];

export function Footer() {
  return (
    <footer className="bg-emerald-950 text-cream-300">
      <div className="mx-auto max-w-7xl px-6 py-16">
        {/* Top section */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href={ROUTES.HOME} className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
                <Clover className="w-5 h-5 text-white" />
              </div>
              <span
                className="text-lg font-bold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                CloverClub
              </span>
            </Link>
            <p className="text-sm text-cream-400 leading-relaxed mb-6">
              K-뷰티 브랜드 런칭의 모든 것,
              <br />
              클로버클럽에서 시작하세요.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-9 h-9 rounded-lg bg-emerald-900/50 flex items-center justify-center text-cream-400 hover:text-white hover:bg-emerald-800 transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-cream-400 hover:text-emerald-300 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-emerald-900 pt-8 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-white mb-1">
                뉴스레터 구독
              </h3>
              <p className="text-sm text-cream-400">
                K-뷰티 트렌드와 클로버클럽 소식을 받아보세요.
              </p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="이메일 주소"
                className="h-10 px-4 rounded-xl bg-emerald-900/50 border border-emerald-800 text-sm text-cream-200 placeholder:text-cream-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 w-full md:w-64"
              />
              <button className="h-10 px-5 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-500 transition-colors shrink-0 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                구독
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-emerald-900 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cream-500">
            &copy; {new Date().getFullYear()} CloverClub. All rights reserved.
          </p>
          <p className="text-xs text-cream-500">
            Made with care for the K-Beauty community
          </p>
        </div>
      </div>
    </footer>
  );
}
