'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import {
  Users,
  KanbanSquare,
  Bot,
  ArrowRight,
  Star,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Globe2,
  Shield,
  Rocket,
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
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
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
  hidden: { opacity: 0, scale: 0.92 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

/* ────────────────────────────────────────────────────────────
   DATA
   ──────────────────────────────────────────────────────────── */

const features = [
  {
    icon: Users,
    title: '검증된 전문가 매칭',
    description:
      '엄격한 검증 시스템을 통과한 뷰티 업계 최고의 전문가들과 매칭됩니다. 포뮬레이션, 패키징, 브랜딩, 규제까지 — 모든 분야를 아우릅니다.',
    glow: 'emerald' as const,
    accentColor: 'text-emerald-500',
    accentBg: 'bg-emerald-500/10',
  },
  {
    icon: KanbanSquare,
    title: '스마트 프로젝트 관리',
    description:
      '마일스톤 기반 워크플로우로 브랜드 런칭 과정을 체계적으로 관리합니다. 진행 상황을 한눈에 확인하고, 안전한 에스크로 결제로 보호받으세요.',
    glow: 'rose' as const,
    accentColor: 'text-rose-500',
    accentBg: 'bg-rose-500/10',
  },
  {
    icon: Bot,
    title: 'AI 글로벌 에이전트',
    description:
      'AI가 각국 규제, 성분 검토, 번역까지 글로벌 진출 장벽을 해소합니다. 40개국 이상의 시장에 진입할 수 있도록 지원합니다.',
    glow: 'gold' as const,
    accentColor: 'text-champagne-600',
    accentBg: 'bg-champagne-500/10',
  },
];

const steps = [
  {
    number: '01',
    title: '프로젝트 등록',
    description: '브랜드 비전과 요구사항을 등록하세요. 목표 시장, 제품 유형, 예산 등을 설정합니다.',
    icon: Rocket,
  },
  {
    number: '02',
    title: '전문가 매칭',
    description: 'AI가 프로젝트에 최적화된 전문가를 추천합니다. 포트폴리오와 리뷰를 비교하세요.',
    icon: Users,
  },
  {
    number: '03',
    title: '협업 시작',
    description: '마일스톤 기반으로 체계적으로 진행합니다. 실시간 소통과 파일 공유가 가능합니다.',
    icon: KanbanSquare,
  },
  {
    number: '04',
    title: '글로벌 런칭',
    description: 'AI 에이전트로 규제 검토, 성분 분석, 라벨 번역까지. 손쉬운 글로벌 확장을 경험하세요.',
    icon: Globe2,
  },
];

const featuredExperts = [
  {
    name: '김서연',
    headline: '15년차 스킨케어 포뮬레이터',
    rating: 4.9,
    reviews: 38,
    specializations: ['포뮬레이션', 'R&D', '클린뷰티'],
    startingPrice: '50만원~',
    tier: 'Elite',
  },
  {
    name: '이준혁',
    headline: '프리미엄 패키지 디자이너',
    rating: 4.8,
    reviews: 28,
    specializations: ['패키지 디자인', '럭셔리', '3D'],
    startingPrice: '80만원~',
    tier: 'Master',
  },
  {
    name: '박민지',
    headline: '뷰티 브랜드 전략가',
    rating: 4.9,
    reviews: 45,
    specializations: ['브랜딩', '마케팅', 'SNS'],
    startingPrice: '60만원~',
    tier: 'Elite',
  },
];

const stats = [
  { value: '102억$', label: 'K-뷰티 수출액 돌파', icon: TrendingUp },
  { value: '500+', label: '검증된 전문가', icon: Shield },
  { value: '98%', label: '프로젝트 성공률', icon: CheckCircle2 },
  { value: '40+', label: '수출 대상국', icon: Globe2 },
];

/* ────────────────────────────────────────────────────────────
   HELPER: Section wrapper with inView
   ──────────────────────────────────────────────────────────── */

function AnimatedSection({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      id={id}
      className={cn('relative', className)}
    >
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={staggerContainer}
      >
        {children}
      </motion.div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   STAR RATING
   ──────────────────────────────────────────────────────────── */

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            'w-3.5 h-3.5',
            i < Math.floor(rating)
              ? 'text-champagne-500 fill-champagne-500'
              : 'text-cream-300 dark:text-dark-600'
          )}
        />
      ))}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   MAIN PAGE COMPONENT
   ════════════════════════════════════════════════════════════ */

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <MeshBackground withGold />
      <Navbar />

      <main>
        {/* ──────────────────────────
            HERO SECTION
           ────────────────────────── */}
        <section className="relative flex min-h-[100dvh] items-center justify-center px-6 pt-28 pb-20">
          {/* Extra floating blobs */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -top-32 left-1/4 h-[480px] w-[480px] rounded-full bg-emerald-500/[0.07] blur-[100px] animate-pulse-glow" />
            <div className="absolute top-1/3 -right-24 h-[400px] w-[400px] rounded-full bg-rose-400/[0.06] blur-[100px] animate-pulse-glow [animation-delay:1s]" />
            <div className="absolute -bottom-20 left-1/3 h-[360px] w-[360px] rounded-full bg-champagne-400/[0.05] blur-[100px] animate-pulse-glow [animation-delay:2s]" />
          </div>

          <div className="relative z-10 mx-auto max-w-4xl text-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
            >
              <Badge variant="emerald" size="lg" dot className="mb-8">
                K-Beauty Launching Platform
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.15] tracking-tight text-cream-900 dark:text-cream-50"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              K-뷰티 브랜드의{'\n'}
              <GradientText variant="premium" as="span" className="inline-block mt-1">
                새로운 시작
              </GradientText>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="mx-auto mt-7 max-w-2xl text-base sm:text-lg leading-relaxed text-cream-600 dark:text-cream-400"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              검증된 전문가, 스마트한 프로젝트 관리, AI 글로벌 확장까지.
              <br className="hidden sm:block" />
              브랜드 런칭의 모든 것을 클로버클럽에서.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={3}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href={ROUTES.AUTH.REGISTER}>
                <GlassButton
                  variant="primary"
                  size="xl"
                  icon={<Sparkles className="w-5 h-5" />}
                  className="w-full sm:w-auto min-w-[200px] shadow-xl shadow-emerald-600/25"
                >
                  무료로 시작하기
                </GlassButton>
              </Link>
              <Link href={ROUTES.EXPERTS}>
                <GlassButton
                  variant="outline"
                  size="xl"
                  icon={<ArrowRight className="w-5 h-5" />}
                  iconPosition="right"
                  className="w-full sm:w-auto min-w-[200px]"
                >
                  전문가 둘러보기
                </GlassButton>
              </Link>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={4}
              className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10"
            >
              {[
                { value: '500+', label: '전문가' },
                { value: '1,200+', label: '프로젝트' },
                { value: '40+', label: '수출국' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span
                    className="text-sm font-semibold text-cream-800 dark:text-cream-200"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {item.value}
                  </span>
                  <span className="text-sm text-cream-500 dark:text-cream-400">
                    {item.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ──────────────────────────
            FEATURES SECTION
           ────────────────────────── */}
        <AnimatedSection
          id="features"
          className="px-6 py-24 sm:py-32"
        >
          <div className="mx-auto max-w-7xl">
            <motion.div variants={fadeUp} custom={0} className="text-center mb-16">
              <Badge variant="emerald" size="md" className="mb-4">
                Why CloverClub
              </Badge>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cream-900 dark:text-cream-50"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                왜{' '}
                <GradientText variant="emerald" as="span">
                  클로버클럽
                </GradientText>
                인가요?
              </h2>
              <p
                className="mt-4 text-base sm:text-lg text-cream-600 dark:text-cream-400 max-w-xl mx-auto"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                브랜드 런칭에 필요한 모든 것을 하나의 플랫폼에서
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {features.map((feature, i) => (
                <motion.div key={feature.title} variants={fadeUp} custom={i + 1}>
                  <GlassCard
                    level="elevated"
                    glow={feature.glow}
                    hoverable
                    padding="lg"
                    className="h-full flex flex-col"
                  >
                    <div
                      className={cn(
                        'w-14 h-14 rounded-2xl flex items-center justify-center mb-6',
                        feature.accentBg
                      )}
                    >
                      <feature.icon className={cn('w-7 h-7', feature.accentColor)} />
                    </div>
                    <h3
                      className="text-xl font-bold text-cream-900 dark:text-cream-50 mb-3"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed text-cream-600 dark:text-cream-400 flex-1"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {feature.description}
                    </p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* ──────────────────────────
            HOW IT WORKS SECTION
           ────────────────────────── */}
        <AnimatedSection
          id="how-it-works"
          className="px-6 py-24 sm:py-32"
        >
          <div className="mx-auto max-w-7xl">
            <motion.div variants={fadeUp} custom={0} className="text-center mb-16">
              <Badge variant="gold" size="md" className="mb-4">
                Process
              </Badge>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cream-900 dark:text-cream-50"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                이렇게{' '}
                <GradientText variant="gold" as="span">
                  진행됩니다
                </GradientText>
              </h2>
              <p
                className="mt-4 text-base sm:text-lg text-cream-600 dark:text-cream-400 max-w-xl mx-auto"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                4단계로 완성하는 K-뷰티 브랜드 런칭
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {steps.map((step, i) => (
                <motion.div key={step.number} variants={fadeUp} custom={i + 1}>
                  <GlassCard
                    level="card"
                    hoverable
                    padding="lg"
                    className="h-full flex flex-col items-center text-center relative"
                  >
                    {/* Connector line for desktop */}
                    {i < steps.length - 1 && (
                      <div
                        className="hidden lg:block absolute top-10 -right-4 lg:-right-4 w-8 h-px bg-gradient-to-r from-cream-300 to-transparent dark:from-dark-600"
                        aria-hidden="true"
                      />
                    )}

                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mb-5 relative">
                      <span
                        className="text-xl font-bold text-emerald-600"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {step.number}
                      </span>
                      <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center">
                        <step.icon className="w-3.5 h-3.5 text-emerald-500" />
                      </div>
                    </div>
                    <h3
                      className="text-lg font-bold text-cream-900 dark:text-cream-50 mb-2"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed text-cream-600 dark:text-cream-400"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {step.description}
                    </p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* ──────────────────────────
            EXPERT SHOWCASE SECTION
           ────────────────────────── */}
        <AnimatedSection
          id="experts"
          className="px-6 py-24 sm:py-32"
        >
          <div className="mx-auto max-w-7xl">
            <motion.div variants={fadeUp} custom={0} className="text-center mb-16">
              <Badge variant="rose" size="md" className="mb-4">
                Experts
              </Badge>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cream-900 dark:text-cream-50"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                최고의{' '}
                <GradientText variant="rose" as="span">
                  전문가들
                </GradientText>
              </h2>
              <p
                className="mt-4 text-base sm:text-lg text-cream-600 dark:text-cream-400 max-w-xl mx-auto"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                검증된 전문가들이 당신의 브랜드를 기다립니다
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {featuredExperts.map((expert, i) => (
                <motion.div key={expert.name} variants={scaleIn} custom={i + 1}>
                  <GlassCard
                    level="elevated"
                    hoverable
                    padding="lg"
                    className="h-full flex flex-col items-center text-center"
                  >
                    {/* Tier badge */}
                    <div className="w-full flex justify-end mb-2">
                      <Badge
                        variant={expert.tier === 'Elite' ? 'emerald' : 'gold'}
                        size="sm"
                      >
                        {expert.tier}
                      </Badge>
                    </div>

                    <Avatar name={expert.name} size="xl" className="mb-4" />

                    <h3
                      className="text-lg font-bold text-cream-900 dark:text-cream-50"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {expert.name}
                    </h3>
                    <p
                      className="text-sm text-cream-600 dark:text-cream-400 mt-1 mb-3"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {expert.headline}
                    </p>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-4">
                      <StarRating rating={expert.rating} />
                      <span className="text-sm font-medium text-cream-700 dark:text-cream-300">
                        {expert.rating}
                      </span>
                      <span className="text-xs text-cream-500">
                        ({expert.reviews})
                      </span>
                    </div>

                    {/* Specializations */}
                    <div className="flex flex-wrap justify-center gap-1.5 mb-5">
                      {expert.specializations.map((spec) => (
                        <Badge key={spec} variant="default" size="sm">
                          {spec}
                        </Badge>
                      ))}
                    </div>

                    {/* Price */}
                    <div className="mt-auto pt-4 border-t border-[var(--border-color)] w-full">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-cream-500" style={{ fontFamily: 'var(--font-body)' }}>
                          시작가
                        </span>
                        <span
                          className="text-lg font-bold text-emerald-600"
                          style={{ fontFamily: 'var(--font-body)' }}
                        >
                          {expert.startingPrice}
                        </span>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>

            <motion.div variants={fadeUp} custom={4} className="mt-12 flex justify-center">
              <Link href={ROUTES.EXPERTS}>
                <GlassButton
                  variant="outline"
                  size="lg"
                  icon={<ArrowRight className="w-4 h-4" />}
                  iconPosition="right"
                >
                  전문가 더 보기
                </GlassButton>
              </Link>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* ──────────────────────────
            STATS SECTION
           ────────────────────────── */}
        <AnimatedSection
          id="stats"
          className="px-6 py-24 sm:py-32"
        >
          <div className="mx-auto max-w-7xl">
            <GlassCard level="prominent" glow="emerald" padding="xl">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    variants={fadeUp}
                    custom={i}
                    className="flex flex-col items-center text-center"
                  >
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4">
                      <stat.icon className="w-6 h-6 text-emerald-500" />
                    </div>
                    <span
                      className="text-3xl sm:text-4xl font-bold text-cream-900 dark:text-cream-50"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {stat.value}
                    </span>
                    <span
                      className="mt-1 text-sm text-cream-600 dark:text-cream-400"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {stat.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </div>
        </AnimatedSection>

        {/* ──────────────────────────
            CTA SECTION
           ────────────────────────── */}
        <AnimatedSection
          id="cta"
          className="px-6 py-24 sm:py-32"
        >
          <div className="mx-auto max-w-4xl">
            <motion.div variants={fadeUp} custom={0}>
              <GlassCard
                level="prominent"
                glow="emerald"
                padding="xl"
                className="text-center relative overflow-hidden"
              >
                {/* Decorative glow orbs */}
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                  <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-emerald-500/[0.08] blur-[80px]" />
                  <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-champagne-500/[0.06] blur-[80px]" />
                </div>

                <div className="relative z-10 py-6 sm:py-10">
                  <motion.div variants={fadeUp} custom={1}>
                    <Badge variant="emerald" size="lg" dot className="mb-6">
                      Get Started Free
                    </Badge>
                  </motion.div>

                  <motion.h2
                    variants={fadeUp}
                    custom={2}
                    className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cream-900 dark:text-cream-50 mb-4"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    지금 바로{' '}
                    <GradientText variant="emerald" as="span">
                      시작하세요
                    </GradientText>
                  </motion.h2>

                  <motion.p
                    variants={fadeUp}
                    custom={3}
                    className="text-base sm:text-lg text-cream-600 dark:text-cream-400 mb-8 max-w-lg mx-auto"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    첫 프로젝트 컨설팅 무료.
                    <br className="hidden sm:block" />
                    지금 가입하고 K-뷰티 브랜드의 새로운 여정을 시작하세요.
                  </motion.p>

                  <motion.div variants={fadeUp} custom={4}>
                    <Link href={ROUTES.AUTH.REGISTER}>
                      <GlassButton
                        variant="primary"
                        size="xl"
                        icon={<Sparkles className="w-5 h-5" />}
                        className="shadow-xl shadow-emerald-600/25 min-w-[240px]"
                      >
                        무료로 시작하기
                      </GlassButton>
                    </Link>
                  </motion.div>

                  <motion.p
                    variants={fadeIn}
                    custom={5}
                    className="mt-5 text-xs text-cream-500 dark:text-cream-500"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    카드 등록 없이 시작 &middot; 언제든 취소 가능
                  </motion.p>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </AnimatedSection>
      </main>

      <Footer />
    </div>
  );
}
