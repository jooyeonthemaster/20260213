'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Star,
  CheckCircle2,
  Clock,
  Calendar,
  Briefcase,
  Award,
  MessageCircle,
  ChevronRight,
  ArrowRight,
  Globe,
  Shield,
  TrendingUp,
  FileText,
  ExternalLink,
  ThumbsUp,
  Zap,
  Users,
  MapPin,
  Languages,
  GraduationCap,
  Heart,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { GlassCard } from '@/components/atoms/glass-card';
import { GlassButton } from '@/components/atoms/glass-button';
import { GradientText } from '@/components/atoms/gradient-text';
import { MeshBackground } from '@/components/atoms/mesh-background';
import { Badge } from '@/components/atoms/badge';
import { Avatar } from '@/components/atoms/avatar';
import { Navbar } from '@/components/organisms/navbar';
import { Footer } from '@/components/organisms/footer';
import { ROUTES } from '@/lib/constants/routes';

/* ────────────────────────────────────────────────────────────
   ANIMATION VARIANTS
   ──────────────────────────────────────────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (i: number = 0) => ({
    opacity: 1,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' as const },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

/* ────────────────────────────────────────────────────────────
   MOCK DATA - EXPERT DETAIL
   ──────────────────────────────────────────────────────────── */

const expertDetail = {
  id: 'exp-001',
  name: '김서연',
  headline: '15년차 스킨케어 포뮬레이터',
  tier: 'elite' as const,
  availability: 'available' as const,
  rating: 4.9,
  reviews: 38,
  completedProjects: 47,
  responseTime: '2시간 이내',
  onTimeRate: 98,
  location: '서울, 대한민국',
  languages: ['한국어', 'English', '日本語'],
  memberSince: '2023년 3월',

  bio: `15년간 국내 주요 화장품 기업에서 스킨케어 제품 연구개발을 이끌어온 포뮬레이션 전문가입니다.

대한화장품학회 정회원이며, 특허 12건을 보유하고 있습니다. 클린뷰티, 비건 포뮬레이션, 기능성 화장품 개발에 특화되어 있으며, FDA/EU 규격에 맞는 글로벌 제품 개발 경험이 풍부합니다.

현재 클로버클럽에서 스타트업 및 인디 브랜드들의 첫 제품 포뮬레이션부터 양산까지 전 과정을 도와드리고 있습니다.`,

  specializations: ['포뮬레이션', 'R&D', '클린뷰티', '비건', '기능성 화장품'],
  badges: ['top_rated', 'verified_pro'],

  education: [
    { degree: '이학박사', school: '서울대학교 화학생물공학과', year: '2010' },
    { degree: '이학석사', school: '서울대학교 화학생물공학과', year: '2007' },
  ],

  certifications: [
    '대한화장품학회 정회원',
    'FDA OTC 모노그래프 전문',
    'ISO 22716 (GMP) 인증 심사원',
    '화장품 책임판매관리자',
  ],

  services: [
    {
      tier: 'Basic',
      name: '기본 컨설팅',
      price: '₩500,000',
      description: '제품 컨셉에 맞는 포뮬레이션 방향 컨설팅 및 성분 추천',
      deliveryDays: 7,
      features: [
        '1회 화상 미팅 (60분)',
        '포뮬레이션 방향서',
        '추천 성분 리스트',
        '시장 트렌드 분석',
      ],
    },
    {
      tier: 'Standard',
      name: '포뮬레이션 개발',
      price: '₩1,500,000',
      description: '시제품 포뮬레이션 개발 및 안정성 테스트 포함',
      deliveryDays: 30,
      features: [
        '기본 컨설팅 포함',
        '시제품 3회 개발',
        '안정성 테스트 리포트',
        '성분표 작성',
        '원가 분석표',
        '2회 수정 포함',
      ],
      popular: true,
    },
    {
      tier: 'Premium',
      name: '풀패키지 개발',
      price: '₩3,000,000',
      description: '포뮬레이션부터 양산 지원, FDA 등록까지 원스톱 서비스',
      deliveryDays: 60,
      features: [
        '스탠다드 전체 포함',
        '양산 공장 매칭',
        'FDA/EU 등록 지원',
        '품질관리 가이드',
        '6개월 사후 지원',
        '무제한 수정',
        '비밀유지계약(NDA)',
      ],
    },
  ],

  portfolio: [
    {
      id: 'p1',
      title: '비건 클렌징 오일 개발',
      category: '클린뷰티',
      description: '100% 식물성 원료 기반 비건 클렌징 오일. 파라벤, 실리콘 프리.',
      imageUrl: null,
    },
    {
      id: 'p2',
      title: '레티놀 세럼 안정화',
      category: '기능성',
      description: '불안정한 레티놀을 리포좀 기술로 안정화한 고효능 세럼 개발.',
      imageUrl: null,
    },
    {
      id: 'p3',
      title: '시카 라인업 풀 개발',
      category: 'R&D',
      description: '센텔라아시아티카 추출물 기반 토너-세럼-크림 3종 라인업.',
      imageUrl: null,
    },
    {
      id: 'p4',
      title: 'FDA OTC 선크림',
      category: '글로벌',
      description: 'FDA OTC 모노그래프 준수 미네랄 선크림. 미국 시장 진출 성공.',
      imageUrl: null,
    },
    {
      id: 'p5',
      title: '발효 에센스',
      category: 'K-뷰티',
      description: '갈락토미세스 발효 여과물 95% 함유 하이드레이션 에센스.',
      imageUrl: null,
    },
    {
      id: 'p6',
      title: 'EWG 그린등급 라인',
      category: '클린뷰티',
      description: '전 성분 EWG 그린 등급 달성. 민감성 피부 전용 라인.',
      imageUrl: null,
    },
  ],

  reviewsList: [
    {
      id: 'r1',
      author: '이지은',
      rating: 5,
      date: '2025년 12월',
      project: '비건 스킨케어 라인 개발',
      content: '처음 화장품 브랜드를 런칭하면서 포뮬레이션에 대해 아무것도 모르는 상태에서 시작했는데, 김서연 전문가님이 정말 체계적으로 가이드해주셨습니다. 특히 성분 하나하나에 대한 설명이 이해하기 쉬웠고, 3번의 시제품 수정을 거쳐 완벽한 제품이 나왔습니다.',
    },
    {
      id: 'r2',
      author: 'Sarah Kim',
      rating: 5,
      date: '2025년 11월',
      project: 'FDA 선크림 등록',
      content: 'FDA OTC 등록이 정말 복잡한데, 김서연 전문가님 덕분에 한 번에 통과했습니다. 모노그래프 요구사항부터 테스트 프로토콜까지 완벽하게 준비해주셔서 시간과 비용을 많이 절약했습니다. Highly recommended!',
    },
    {
      id: 'r3',
      author: '최현수',
      rating: 4,
      date: '2025년 10월',
      project: '기능성 세럼 개발',
      content: '레티놀 안정화 기술이 정말 인상적이었습니다. 다만 초기 일정이 조금 밀렸던 점이 아쉬웠지만, 결과물의 품질은 기대 이상이었습니다. 다음 프로젝트도 함께하고 싶습니다.',
    },
    {
      id: 'r4',
      author: '박수영',
      rating: 5,
      date: '2025년 9월',
      project: '클린뷰티 풀라인 개발',
      content: '우리 브랜드 철학에 맞는 EWG 그린 등급 제품을 개발하고 싶었는데, 김서연 전문가님이 성분 선택부터 최종 안정성 테스트까지 꼼꼼하게 진행해주셨습니다. 6개월간의 사후 지원도 큰 도움이 되었습니다.',
    },
  ],
};

type TabId = 'intro' | 'services' | 'portfolio' | 'reviews';

/* ────────────────────────────────────────────────────────────
   STAR RATING COMPONENT
   ──────────────────────────────────────────────────────────── */

function StarRating({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' | 'lg' }) {
  const sizeMap = { sm: 'w-3.5 h-3.5', md: 'w-4 h-4', lg: 'w-5 h-5' };
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            sizeMap[size],
            i < Math.floor(rating)
              ? 'text-champagne-500 fill-champagne-500'
              : i < rating
                ? 'text-champagne-500 fill-champagne-500/50'
                : 'text-cream-300 dark:text-dark-600'
          )}
        />
      ))}
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   ANIMATED SECTION WRAPPER
   ──────────────────────────────────────────────────────────── */

function AnimatedSection({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <div ref={ref} className={cn('relative', className)}>
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   EXPERT DETAIL PAGE
   ════════════════════════════════════════════════════════════ */

export default function ExpertDetailPage() {
  const [activeTab, setActiveTab] = useState<TabId>('intro');

  const expert = expertDetail;

  const tabs: { id: TabId; label: string }[] = [
    { id: 'intro', label: '소개' },
    { id: 'services', label: '서비스' },
    { id: 'portfolio', label: '포트폴리오' },
    { id: 'reviews', label: '리뷰' },
  ];

  const ratingDistribution = [
    { stars: 5, count: 30, percentage: 79 },
    { stars: 4, count: 6, percentage: 16 },
    { stars: 3, count: 2, percentage: 5 },
    { stars: 2, count: 0, percentage: 0 },
    { stars: 1, count: 0, percentage: 0 },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <MeshBackground />
      <Navbar />

      <main>
        {/* ──────────────────────────
            HERO BANNER
           ────────────────────────── */}
        <section className="relative pt-28 pb-0">
          {/* Gradient background */}
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/5 via-transparent to-transparent" />
            <div className="absolute -top-32 left-1/4 h-[500px] w-[500px] rounded-full bg-emerald-500/[0.06] blur-[120px]" />
            <div className="absolute top-0 -right-24 h-[400px] w-[400px] rounded-full bg-champagne-400/[0.05] blur-[100px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-6">
            {/* Breadcrumb */}
            <motion.nav
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              custom={0}
              className="flex items-center gap-2 mb-8 text-sm"
              aria-label="Breadcrumb"
            >
              <Link
                href={ROUTES.HOME}
                className="text-cream-500 hover:text-cream-700 dark:hover:text-cream-300 transition-colors"
              >
                홈
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-cream-400" />
              <Link
                href={ROUTES.EXPERTS}
                className="text-cream-500 hover:text-cream-700 dark:hover:text-cream-300 transition-colors"
              >
                전문가
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-cream-400" />
              <span className="text-cream-800 dark:text-cream-200 font-medium">
                {expert.name}
              </span>
            </motion.nav>

            {/* Expert hero card */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
            >
              <GlassCard level="elevated" padding="xl" className="relative overflow-hidden">
                {/* Top accent bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-champagne-500 via-emerald-500 to-champagne-300" />

                <div className="flex flex-col md:flex-row gap-8">
                  {/* Left: Avatar + quick info */}
                  <div className="flex flex-col items-center md:items-start gap-4">
                    <div className="relative">
                      <Avatar name={expert.name} size="xl" className="w-28 h-28 text-3xl" />
                      <div className="absolute -bottom-2 -right-2">
                        <Badge variant="gold" size="md" className="shadow-lg">
                          Elite
                        </Badge>
                      </div>
                    </div>

                    {/* Availability */}
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-subtle">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs font-medium text-emerald-600">
                        지금 상담 가능
                      </span>
                    </div>
                  </div>

                  {/* Right: Details */}
                  <div className="flex-1 text-center md:text-left">
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-2">
                      <h1
                        className="text-3xl sm:text-4xl font-bold text-cream-900 dark:text-cream-50"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {expert.name}
                      </h1>
                      <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                    </div>

                    <p
                      className="text-lg text-cream-600 dark:text-cream-400 mb-4"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {expert.headline}
                    </p>

                    {/* Specialization tags */}
                    <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-6">
                      {expert.specializations.map((spec) => (
                        <Badge key={spec} variant="default" size="md">
                          {spec}
                        </Badge>
                      ))}
                    </div>

                    {/* Quick info row */}
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-cream-600 dark:text-cream-400">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-cream-500" />
                        <span>{expert.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Languages className="w-4 h-4 text-cream-500" />
                        <span>{expert.languages.join(', ')}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-cream-500" />
                        <span>{expert.memberSince} 가입</span>
                      </div>
                    </div>
                  </div>

                  {/* Stats + CTA */}
                  <div className="flex flex-col items-center gap-4 md:min-w-[200px]">
                    <div className="flex items-center gap-2 mb-1">
                      <StarRating rating={expert.rating} size="md" />
                      <span className="text-xl font-bold text-cream-900 dark:text-cream-50">
                        {expert.rating}
                      </span>
                    </div>
                    <span className="text-sm text-cream-500">
                      {expert.reviews}개 리뷰
                    </span>

                    <GlassButton
                      variant="primary"
                      size="lg"
                      icon={<MessageCircle className="w-4 h-4" />}
                      className="w-full shadow-lg shadow-emerald-600/20"
                    >
                      전문가에게 문의하기
                    </GlassButton>

                    <GlassButton
                      variant="outline"
                      size="md"
                      icon={<Heart className="w-4 h-4" />}
                      className="w-full"
                    >
                      저장하기
                    </GlassButton>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="mt-6"
            >
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    icon: Briefcase,
                    value: `${expert.completedProjects}건`,
                    label: '완료 프로젝트',
                    color: 'text-emerald-500',
                    bg: 'bg-emerald-500/10',
                  },
                  {
                    icon: Star,
                    value: `${expert.rating}`,
                    label: '평균 평점',
                    color: 'text-champagne-600',
                    bg: 'bg-champagne-500/10',
                  },
                  {
                    icon: Clock,
                    value: expert.responseTime,
                    label: '평균 응답시간',
                    color: 'text-blue-500',
                    bg: 'bg-blue-500/10',
                  },
                  {
                    icon: TrendingUp,
                    value: `${expert.onTimeRate}%`,
                    label: '납기 준수율',
                    color: 'text-rose-500',
                    bg: 'bg-rose-500/10',
                  },
                ].map((stat, i) => (
                  <GlassCard key={stat.label} level="card" padding="md">
                    <div className="flex items-center gap-3">
                      <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', stat.bg)}>
                        <stat.icon className={cn('w-5 h-5', stat.color)} />
                      </div>
                      <div>
                        <p
                          className="text-lg font-bold text-cream-900 dark:text-cream-50"
                          style={{ fontFamily: 'var(--font-body)' }}
                        >
                          {stat.value}
                        </p>
                        <p className="text-xs text-cream-500">{stat.label}</p>
                      </div>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ──────────────────────────
            TAB NAVIGATION
           ────────────────────────── */}
        <section className="sticky top-20 z-30 mt-8">
          <div className="mx-auto max-w-7xl px-6">
            <GlassCard level="elevated" padding="none" className="flex items-center overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'relative px-8 py-4 text-sm font-medium transition-all shrink-0',
                    activeTab === tab.id
                      ? 'text-emerald-600'
                      : 'text-cream-600 dark:text-cream-400 hover:text-cream-800 dark:hover:text-cream-200'
                  )}
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </GlassCard>
          </div>
        </section>

        {/* ──────────────────────────
            TAB CONTENT
           ────────────────────────── */}
        <section className="px-6 py-12 pb-24">
          <div className="mx-auto max-w-7xl">
            <AnimatePresence mode="wait">
              {/* ── INTRO TAB ── */}
              {activeTab === 'intro' && (
                <motion.div
                  key="intro"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main bio */}
                    <div className="lg:col-span-2">
                      <AnimatedSection>
                        <motion.div variants={fadeUp} custom={0}>
                          <GlassCard level="card" padding="lg">
                            <h2
                              className="text-xl font-bold text-cream-900 dark:text-cream-50 mb-6"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              소개
                            </h2>
                            <div
                              className="text-sm leading-relaxed text-cream-700 dark:text-cream-300 whitespace-pre-line"
                              style={{ fontFamily: 'var(--font-body)' }}
                            >
                              {expert.bio}
                            </div>
                          </GlassCard>
                        </motion.div>

                        {/* Certifications */}
                        <motion.div variants={fadeUp} custom={1} className="mt-6">
                          <GlassCard level="card" padding="lg">
                            <h2
                              className="text-xl font-bold text-cream-900 dark:text-cream-50 mb-6"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              자격 및 인증
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {expert.certifications.map((cert) => (
                                <div
                                  key={cert}
                                  className="flex items-center gap-3 p-3 rounded-xl glass-subtle"
                                >
                                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0">
                                    <Shield className="w-4 h-4 text-emerald-500" />
                                  </div>
                                  <span className="text-sm text-cream-700 dark:text-cream-300">
                                    {cert}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </GlassCard>
                        </motion.div>
                      </AnimatedSection>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                      <AnimatedSection>
                        {/* Education */}
                        <motion.div variants={fadeUp} custom={0}>
                          <GlassCard level="card" padding="lg">
                            <h3
                              className="text-lg font-bold text-cream-900 dark:text-cream-50 mb-4"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              학력
                            </h3>
                            <div className="flex flex-col gap-4">
                              {expert.education.map((edu) => (
                                <div key={edu.degree} className="flex items-start gap-3">
                                  <div className="w-8 h-8 rounded-lg bg-champagne-500/10 flex items-center justify-center shrink-0 mt-0.5">
                                    <GraduationCap className="w-4 h-4 text-champagne-600" />
                                  </div>
                                  <div>
                                    <p className="text-sm font-semibold text-cream-800 dark:text-cream-200">
                                      {edu.degree}
                                    </p>
                                    <p className="text-xs text-cream-500">
                                      {edu.school} ({edu.year})
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </GlassCard>
                        </motion.div>

                        {/* Quick stats card */}
                        <motion.div variants={fadeUp} custom={1} className="mt-6">
                          <GlassCard level="elevated" glow="emerald" padding="lg">
                            <h3
                              className="text-lg font-bold text-cream-900 dark:text-cream-50 mb-4"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              빠른 시작
                            </h3>
                            <div className="flex flex-col gap-3 mb-6">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-cream-500">시작가</span>
                                <span className="font-bold text-emerald-600 text-lg">₩500,000~</span>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-cream-500">응답시간</span>
                                <span className="font-medium text-cream-800 dark:text-cream-200">{expert.responseTime}</span>
                              </div>
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-cream-500">납기 준수율</span>
                                <span className="font-medium text-cream-800 dark:text-cream-200">{expert.onTimeRate}%</span>
                              </div>
                            </div>
                            <GlassButton
                              variant="primary"
                              size="lg"
                              icon={<MessageCircle className="w-4 h-4" />}
                              className="w-full shadow-lg shadow-emerald-600/20"
                            >
                              전문가에게 문의하기
                            </GlassButton>
                          </GlassCard>
                        </motion.div>
                      </AnimatedSection>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ── SERVICES TAB ── */}
              {activeTab === 'services' && (
                <motion.div
                  key="services"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.3 }}
                >
                  <AnimatedSection>
                    <motion.div variants={fadeUp} custom={0} className="text-center mb-10">
                      <h2
                        className="text-2xl sm:text-3xl font-bold text-cream-900 dark:text-cream-50"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        서비스 패키지
                      </h2>
                      <p
                        className="mt-2 text-sm text-cream-600 dark:text-cream-400"
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        프로젝트 규모에 맞는 패키지를 선택하세요
                      </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                      {expert.services.map((service, i) => (
                        <motion.div key={service.tier} variants={scaleIn} custom={i}>
                          <GlassCard
                            level={service.popular ? 'prominent' : 'elevated'}
                            glow={service.popular ? 'emerald' : 'none'}
                            padding="none"
                            className={cn(
                              'h-full flex flex-col relative overflow-hidden',
                              service.popular && 'ring-2 ring-emerald-500/30'
                            )}
                          >
                            {/* Popular badge */}
                            {service.popular && (
                              <div className="bg-emerald-600 text-white text-xs font-semibold text-center py-1.5">
                                가장 인기 있는 패키지
                              </div>
                            )}

                            <div className="p-7 flex flex-col flex-1">
                              {/* Tier label */}
                              <Badge
                                variant={
                                  service.tier === 'Premium'
                                    ? 'gold'
                                    : service.tier === 'Standard'
                                      ? 'emerald'
                                      : 'default'
                                }
                                size="sm"
                                className="self-start mb-3"
                              >
                                {service.tier}
                              </Badge>

                              <h3
                                className="text-xl font-bold text-cream-900 dark:text-cream-50 mb-2"
                                style={{ fontFamily: 'var(--font-display)' }}
                              >
                                {service.name}
                              </h3>

                              <p
                                className="text-sm text-cream-600 dark:text-cream-400 mb-6"
                                style={{ fontFamily: 'var(--font-body)' }}
                              >
                                {service.description}
                              </p>

                              {/* Price */}
                              <div className="mb-6">
                                <span
                                  className="text-3xl font-bold text-cream-900 dark:text-cream-50"
                                  style={{ fontFamily: 'var(--font-body)' }}
                                >
                                  {service.price}
                                </span>
                                <span className="text-sm text-cream-500 ml-1">~</span>
                              </div>

                              {/* Delivery time */}
                              <div className="flex items-center gap-2 mb-6 text-sm text-cream-600 dark:text-cream-400">
                                <Clock className="w-4 h-4 text-cream-500" />
                                <span>예상 {service.deliveryDays}일</span>
                              </div>

                              {/* Features */}
                              <div className="flex flex-col gap-3 mb-8 flex-1">
                                {service.features.map((feature) => (
                                  <div key={feature} className="flex items-start gap-2.5">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                    <span
                                      className="text-sm text-cream-700 dark:text-cream-300"
                                      style={{ fontFamily: 'var(--font-body)' }}
                                    >
                                      {feature}
                                    </span>
                                  </div>
                                ))}
                              </div>

                              {/* CTA */}
                              <GlassButton
                                variant={service.popular ? 'primary' : 'outline'}
                                size="lg"
                                className={cn(
                                  'w-full',
                                  service.popular && 'shadow-lg shadow-emerald-600/20'
                                )}
                              >
                                {service.popular ? '이 패키지 선택' : '문의하기'}
                              </GlassButton>
                            </div>
                          </GlassCard>
                        </motion.div>
                      ))}
                    </div>

                    {/* Custom request note */}
                    <motion.div variants={fadeUp} custom={3} className="mt-10">
                      <GlassCard level="card" padding="lg" className="text-center">
                        <Zap className="w-8 h-8 text-champagne-600 mx-auto mb-3" />
                        <h3
                          className="text-lg font-bold text-cream-900 dark:text-cream-50 mb-2"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          맞춤형 프로젝트가 필요하신가요?
                        </h3>
                        <p
                          className="text-sm text-cream-600 dark:text-cream-400 mb-4"
                          style={{ fontFamily: 'var(--font-body)' }}
                        >
                          위 패키지에 맞지 않는 특별한 요구사항이 있으시다면 직접 문의해주세요.
                        </p>
                        <GlassButton variant="outline" size="md">
                          맞춤 견적 요청
                        </GlassButton>
                      </GlassCard>
                    </motion.div>
                  </AnimatedSection>
                </motion.div>
              )}

              {/* ── PORTFOLIO TAB ── */}
              {activeTab === 'portfolio' && (
                <motion.div
                  key="portfolio"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.3 }}
                >
                  <AnimatedSection>
                    <motion.div variants={fadeUp} custom={0} className="text-center mb-10">
                      <h2
                        className="text-2xl sm:text-3xl font-bold text-cream-900 dark:text-cream-50"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        포트폴리오
                      </h2>
                      <p
                        className="mt-2 text-sm text-cream-600 dark:text-cream-400"
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        {expert.completedProjects}건 이상의 프로젝트 경험
                      </p>
                    </motion.div>

                    <motion.div
                      variants={staggerContainer}
                      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                      {expert.portfolio.map((item, i) => (
                        <motion.div key={item.id} variants={scaleIn} custom={i}>
                          <GlassCard
                            level="elevated"
                            hoverable
                            padding="none"
                            className="h-full flex flex-col overflow-hidden group"
                          >
                            {/* Placeholder image area */}
                            <div className="relative h-48 bg-gradient-to-br from-emerald-500/10 via-cream-200/50 to-champagne-500/10 dark:from-emerald-500/5 dark:via-dark-700/50 dark:to-champagne-500/5 flex items-center justify-center">
                              <div className="w-16 h-16 rounded-2xl glass-elevated flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                <FileText className="w-8 h-8 text-cream-500" />
                              </div>
                              {/* Category badge */}
                              <div className="absolute top-3 left-3">
                                <Badge variant="emerald" size="sm">
                                  {item.category}
                                </Badge>
                              </div>
                            </div>

                            <div className="p-5 flex flex-col flex-1">
                              <h3
                                className="text-base font-bold text-cream-900 dark:text-cream-50 mb-2"
                                style={{ fontFamily: 'var(--font-display)' }}
                              >
                                {item.title}
                              </h3>
                              <p
                                className="text-sm text-cream-600 dark:text-cream-400 flex-1"
                                style={{ fontFamily: 'var(--font-body)' }}
                              >
                                {item.description}
                              </p>
                              <button className="mt-4 flex items-center gap-1.5 text-sm font-medium text-emerald-600 hover:text-emerald-500 transition-colors">
                                자세히 보기
                                <ExternalLink className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </GlassCard>
                        </motion.div>
                      ))}
                    </motion.div>
                  </AnimatedSection>
                </motion.div>
              )}

              {/* ── REVIEWS TAB ── */}
              {activeTab === 'reviews' && (
                <motion.div
                  key="reviews"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.3 }}
                >
                  <AnimatedSection>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      {/* Rating overview */}
                      <motion.div variants={fadeUp} custom={0} className="lg:col-span-1">
                        <GlassCard level="elevated" padding="lg" className="sticky top-36">
                          <div className="text-center mb-6">
                            <p
                              className="text-5xl font-bold text-cream-900 dark:text-cream-50 mb-2"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              {expert.rating}
                            </p>
                            <StarRating rating={expert.rating} size="lg" />
                            <p className="text-sm text-cream-500 mt-2">
                              {expert.reviews}개 리뷰
                            </p>
                          </div>

                          {/* Rating distribution */}
                          <div className="flex flex-col gap-2">
                            {ratingDistribution.map((row) => (
                              <div key={row.stars} className="flex items-center gap-3">
                                <span className="text-xs text-cream-600 dark:text-cream-400 w-4 text-right">
                                  {row.stars}
                                </span>
                                <Star className="w-3 h-3 text-champagne-500 fill-champagne-500" />
                                <div className="flex-1 h-2 rounded-full bg-cream-200 dark:bg-dark-700 overflow-hidden">
                                  <div
                                    className="h-full rounded-full bg-champagne-500 transition-all duration-500"
                                    style={{ width: `${row.percentage}%` }}
                                  />
                                </div>
                                <span className="text-xs text-cream-500 w-8">
                                  {row.count}
                                </span>
                              </div>
                            ))}
                          </div>
                        </GlassCard>
                      </motion.div>

                      {/* Review list */}
                      <div className="lg:col-span-2">
                        <motion.div variants={staggerContainer} className="flex flex-col gap-6">
                          {expert.reviewsList.map((review, i) => (
                            <motion.div key={review.id} variants={fadeUp} custom={i}>
                              <GlassCard level="card" padding="lg">
                                <div className="flex items-start justify-between mb-4">
                                  <div className="flex items-center gap-3">
                                    <Avatar name={review.author} size="md" />
                                    <div>
                                      <p className="text-sm font-semibold text-cream-800 dark:text-cream-200">
                                        {review.author}
                                      </p>
                                      <p className="text-xs text-cream-500">
                                        {review.date}
                                      </p>
                                    </div>
                                  </div>
                                  <StarRating rating={review.rating} />
                                </div>

                                {/* Project name */}
                                <div className="mb-3">
                                  <Badge variant="default" size="sm">
                                    {review.project}
                                  </Badge>
                                </div>

                                <p
                                  className="text-sm leading-relaxed text-cream-700 dark:text-cream-300"
                                  style={{ fontFamily: 'var(--font-body)' }}
                                >
                                  {review.content}
                                </p>

                                {/* Helpful button */}
                                <div className="mt-4 pt-4 border-t border-[var(--border-color)]">
                                  <button className="flex items-center gap-1.5 text-xs text-cream-500 hover:text-cream-700 dark:hover:text-cream-300 transition-colors">
                                    <ThumbsUp className="w-3.5 h-3.5" />
                                    도움이 됐어요
                                  </button>
                                </div>
                              </GlassCard>
                            </motion.div>
                          ))}
                        </motion.div>

                        {/* Load more */}
                        <motion.div variants={fadeUp} custom={5} className="mt-8 text-center">
                          <GlassButton variant="outline" size="md">
                            리뷰 더 보기
                          </GlassButton>
                        </motion.div>
                      </div>
                    </div>
                  </AnimatedSection>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* ──────────────────────────
            FLOATING CTA (MOBILE)
           ────────────────────────── */}
        <div className="fixed bottom-0 left-0 right-0 z-40 p-4 lg:hidden">
          <GlassCard level="prominent" padding="sm">
            <div className="flex items-center gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-xs text-cream-500">시작가</p>
                <p className="text-lg font-bold text-emerald-600" style={{ fontFamily: 'var(--font-body)' }}>
                  ₩500,000~
                </p>
              </div>
              <GlassButton
                variant="primary"
                size="lg"
                icon={<MessageCircle className="w-4 h-4" />}
                className="shadow-lg shadow-emerald-600/20"
              >
                전문가에게 문의하기
              </GlassButton>
            </div>
          </GlassCard>
        </div>
      </main>

      <Footer />
    </div>
  );
}
