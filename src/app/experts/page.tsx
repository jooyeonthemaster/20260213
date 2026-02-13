'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Search,
  Star,
  SlidersHorizontal,
  ChevronDown,
  X,
  CheckCircle2,
  Clock,
  Award,
  TrendingUp,
  ArrowRight,
  Sparkles,
  Filter,
  Briefcase,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { GlassCard } from '@/components/atoms/glass-card';
import { GlassButton } from '@/components/atoms/glass-button';
import { GlassInput } from '@/components/atoms/glass-input';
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
    transition: { staggerChildren: 0.08 },
  },
};

/* ────────────────────────────────────────────────────────────
   MOCK DATA
   ──────────────────────────────────────────────────────────── */

type ExpertTier = 'elite' | 'master' | 'pro' | 'rising';
type ExpertAvailability = 'available' | 'busy' | 'unavailable';
type ExpertBadge = 'top_rated' | 'verified_pro' | 'fast_responder' | 'best_seller' | 'rising_star';

interface Expert {
  id: string;
  name: string;
  headline: string;
  specializations: string[];
  rating: number;
  reviews: number;
  tier: ExpertTier;
  availability: ExpertAvailability;
  startingPrice: string;
  badges: ExpertBadge[];
  completedProjects: number;
}

const experts: Expert[] = [
  {
    id: 'exp-001',
    name: '김서연',
    headline: '15년차 스킨케어 포뮬레이터',
    specializations: ['포뮬레이션'],
    rating: 4.9,
    reviews: 38,
    tier: 'elite',
    availability: 'available',
    startingPrice: '₩500,000',
    badges: ['top_rated', 'verified_pro'],
    completedProjects: 47,
  },
  {
    id: 'exp-002',
    name: '이준혁',
    headline: '프리미엄 패키지 디자이너',
    specializations: ['패키지 디자인'],
    rating: 4.8,
    reviews: 28,
    tier: 'master',
    availability: 'available',
    startingPrice: '₩800,000',
    badges: ['top_rated'],
    completedProjects: 35,
  },
  {
    id: 'exp-003',
    name: '박민지',
    headline: '뷰티 브랜드 전략가',
    specializations: ['브랜딩', '마케팅'],
    rating: 4.9,
    reviews: 45,
    tier: 'elite',
    availability: 'available',
    startingPrice: '₩600,000',
    badges: ['top_rated', 'fast_responder', 'best_seller'],
    completedProjects: 52,
  },
  {
    id: 'exp-004',
    name: '정하늘',
    headline: 'FDA/EU/NMPA 인허가 전문',
    specializations: ['규제/인허가'],
    rating: 4.8,
    reviews: 72,
    tier: 'elite',
    availability: 'busy',
    startingPrice: '₩400,000',
    badges: ['top_rated', 'verified_pro'],
    completedProjects: 89,
  },
  {
    id: 'exp-005',
    name: '최유나',
    headline: 'OEM/ODM 매칭 & 공급망 전문',
    specializations: ['생산관리'],
    rating: 4.7,
    reviews: 51,
    tier: 'pro',
    availability: 'available',
    startingPrice: '₩300,000',
    badges: ['rising_star'],
    completedProjects: 63,
  },
  {
    id: 'exp-006',
    name: 'David Chen',
    headline: 'Global Beauty Market Strategist',
    specializations: ['전략', '마케팅'],
    rating: 4.6,
    reviews: 22,
    tier: 'pro',
    availability: 'available',
    startingPrice: '$1,500',
    badges: [],
    completedProjects: 28,
  },
];

const categories = [
  '전체',
  '포뮬레이션',
  '패키지 디자인',
  '브랜딩',
  '마케팅',
  '규제/인허가',
  '생산관리',
  '전략',
];

const sortOptions = [
  { value: 'recommended', label: '추천순' },
  { value: 'rating', label: '평점순' },
  { value: 'price_low', label: '가격낮은순' },
  { value: 'reviews', label: '리뷰많은순' },
];

/* ────────────────────────────────────────────────────────────
   TIER CONFIGURATION
   ──────────────────────────────────────────────────────────── */

const tierConfig: Record<ExpertTier, { label: string; color: string; badgeVariant: 'gold' | 'rose' | 'emerald' | 'info' }> = {
  elite: { label: 'Elite', color: 'text-champagne-600', badgeVariant: 'gold' },
  master: { label: 'Master', color: 'text-rose-600', badgeVariant: 'rose' },
  pro: { label: 'Pro', color: 'text-emerald-600', badgeVariant: 'emerald' },
  rising: { label: 'Rising', color: 'text-blue-500', badgeVariant: 'info' },
};

const availabilityConfig: Record<ExpertAvailability, { label: string; dotClass: string }> = {
  available: { label: '상담 가능', dotClass: 'bg-emerald-400' },
  busy: { label: '상담 대기', dotClass: 'bg-champagne-500' },
  unavailable: { label: '상담 불가', dotClass: 'bg-cream-400' },
};

const badgeLabelMap: Record<ExpertBadge, string> = {
  top_rated: '최고 평점',
  verified_pro: '인증 전문가',
  fast_responder: '빠른 응답',
  best_seller: '인기 전문가',
  rising_star: '떠오르는 별',
};

/* ────────────────────────────────────────────────────────────
   STAR RATING COMPONENT
   ──────────────────────────────────────────────────────────── */

function StarRating({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const starSize = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            starSize,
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
   ANIMATED SECTION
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

/* ────────────────────────────────────────────────────────────
   EXPERT CARD COMPONENT
   ──────────────────────────────────────────────────────────── */

function ExpertCard({ expert, index }: { expert: Expert; index: number }) {
  const tier = tierConfig[expert.tier];
  const availability = availabilityConfig[expert.availability];

  return (
    <motion.div variants={scaleIn} custom={index}>
      <Link href={`/experts/${expert.id}`}>
        <GlassCard
          level="elevated"
          hoverable
          padding="none"
          className="h-full flex flex-col overflow-hidden group"
        >
          {/* Top accent bar */}
          <div
            className={cn(
              'h-1 w-full',
              expert.tier === 'elite' && 'bg-gradient-to-r from-champagne-500 to-champagne-300',
              expert.tier === 'master' && 'bg-gradient-to-r from-rose-600 to-rose-400',
              expert.tier === 'pro' && 'bg-gradient-to-r from-emerald-500 to-emerald-300',
              expert.tier === 'rising' && 'bg-gradient-to-r from-blue-500 to-blue-300'
            )}
          />

          <div className="p-6 flex flex-col flex-1">
            {/* Header: Avatar + Tier + Availability */}
            <div className="flex items-start gap-4 mb-4">
              <div className="relative">
                <Avatar name={expert.name} size="lg" />
                {/* Tier badge overlay */}
                <div className="absolute -bottom-1 -right-1">
                  <Badge variant={tier.badgeVariant} size="sm" className="shadow-sm">
                    {tier.label}
                  </Badge>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h3
                    className="text-lg font-bold text-cream-900 dark:text-cream-50 truncate"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {expert.name}
                  </h3>
                  {expert.badges.includes('verified_pro') && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  )}
                </div>
                <p
                  className="text-sm text-cream-600 dark:text-cream-400 truncate"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {expert.headline}
                </p>
              </div>
            </div>

            {/* Rating row */}
            <div className="flex items-center gap-2 mb-4">
              <StarRating rating={expert.rating} />
              <span className="text-sm font-semibold text-cream-800 dark:text-cream-200">
                {expert.rating}
              </span>
              <span className="text-xs text-cream-500">
                ({expert.reviews}건)
              </span>
              <span className="mx-1 text-cream-300 dark:text-dark-600">|</span>
              <div className="flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-cream-500" />
                <span className="text-xs text-cream-500">
                  {expert.completedProjects}건 완료
                </span>
              </div>
            </div>

            {/* Specialization badges */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {expert.specializations.map((spec) => (
                <Badge key={spec} variant="default" size="sm">
                  {spec}
                </Badge>
              ))}
              {expert.badges.includes('top_rated') && (
                <Badge variant="gold" size="sm">
                  {badgeLabelMap.top_rated}
                </Badge>
              )}
              {expert.badges.includes('fast_responder') && (
                <Badge variant="emerald" size="sm">
                  {badgeLabelMap.fast_responder}
                </Badge>
              )}
            </div>

            {/* Bottom section */}
            <div className="mt-auto pt-4 border-t border-[var(--border-color)]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={cn('w-2 h-2 rounded-full', availability.dotClass)}
                  />
                  <span className="text-xs text-cream-600 dark:text-cream-400">
                    {availability.label}
                  </span>
                </div>
                <div className="text-right">
                  <p
                    className="text-xs text-cream-500 mb-0.5"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    시작가
                  </p>
                  <p
                    className="text-lg font-bold text-emerald-600"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {expert.startingPrice}~
                  </p>
                </div>
              </div>

              <GlassButton
                variant="outline"
                size="sm"
                className="w-full mt-4 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 transition-all duration-300"
                icon={<ArrowRight className="w-3.5 h-3.5" />}
                iconPosition="right"
              >
                프로필 보기
              </GlassButton>
            </div>
          </div>
        </GlassCard>
      </Link>
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════════════
   EXPERTS PAGE
   ════════════════════════════════════════════════════════════ */

export default function ExpertsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('전체');
  const [sortBy, setSortBy] = useState('recommended');
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filter states
  const [selectedTiers, setSelectedTiers] = useState<ExpertTier[]>([]);
  const [availableOnly, setAvailableOnly] = useState(false);

  // Filter logic
  const filteredExperts = experts.filter((expert) => {
    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        expert.name.toLowerCase().includes(q) ||
        expert.headline.toLowerCase().includes(q) ||
        expert.specializations.some((s) => s.toLowerCase().includes(q));
      if (!matchesSearch) return false;
    }

    // Category
    if (activeCategory !== '전체') {
      if (!expert.specializations.includes(activeCategory)) return false;
    }

    // Tier
    if (selectedTiers.length > 0) {
      if (!selectedTiers.includes(expert.tier)) return false;
    }

    // Availability
    if (availableOnly && expert.availability !== 'available') return false;

    return true;
  });

  // Sort logic
  const sortedExperts = [...filteredExperts].sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'price_low':
        return parseInt(a.startingPrice.replace(/[^0-9]/g, '')) - parseInt(b.startingPrice.replace(/[^0-9]/g, ''));
      case 'reviews':
        return b.reviews - a.reviews;
      default:
        return 0;
    }
  });

  const toggleTier = (tier: ExpertTier) => {
    setSelectedTiers((prev) =>
      prev.includes(tier) ? prev.filter((t) => t !== tier) : [...prev, tier]
    );
  };

  const clearFilters = () => {
    setSelectedTiers([]);
    setAvailableOnly(false);
    setSearchQuery('');
    setActiveCategory('전체');
    setSortBy('recommended');
  };

  const hasActiveFilters = selectedTiers.length > 0 || availableOnly || activeCategory !== '전체';

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <MeshBackground />
      <Navbar />

      <main>
        {/* ──────────────────────────
            HERO SECTION
           ────────────────────────── */}
        <section className="relative px-6 pt-32 pb-12">
          {/* Decorative blobs */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -top-32 left-1/4 h-[400px] w-[400px] rounded-full bg-emerald-500/[0.06] blur-[100px]" />
            <div className="absolute top-20 -right-24 h-[350px] w-[350px] rounded-full bg-rose-400/[0.05] blur-[100px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-4xl text-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
            >
              <Badge variant="emerald" size="lg" dot className="mb-6">
                Expert Marketplace
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-cream-900 dark:text-cream-50"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              최고의 뷰티 전문가를{' '}
              <GradientText variant="premium" as="span">
                만나보세요
              </GradientText>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-cream-600 dark:text-cream-400"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              포뮬레이션부터 브랜딩, 글로벌 인허가까지 -- K-뷰티의 모든 분야를 아우르는
              <br className="hidden sm:block" />
              검증된 전문가들이 당신의 브랜드를 기다립니다.
            </motion.p>

            {/* Search bar */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={3}
              className="mt-10 mx-auto max-w-2xl"
            >
              <GlassCard level="elevated" padding="sm" className="flex items-center gap-2">
                <Search className="w-5 h-5 text-cream-500 ml-2 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="전문가 이름, 전문 분야, 키워드로 검색..."
                  className="flex-1 h-12 bg-transparent text-cream-900 dark:text-cream-100 placeholder:text-cream-400 text-base focus:outline-none"
                  style={{ fontFamily: 'var(--font-body)' }}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="p-2 rounded-lg hover:bg-cream-200/50 dark:hover:bg-dark-700/50 transition-colors"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4 text-cream-500" />
                  </button>
                )}
                <GlassButton variant="primary" size="md" className="shrink-0">
                  <Search className="w-4 h-4" />
                </GlassButton>
              </GlassCard>
            </motion.div>
          </div>
        </section>

        {/* ──────────────────────────
            CATEGORY TABS
           ────────────────────────── */}
        <section className="px-6 pb-6">
          <div className="mx-auto max-w-7xl">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={4}
              className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    'shrink-0 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300',
                    activeCategory === cat
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
                      : 'glass-subtle text-cream-700 dark:text-cream-300 hover:bg-[var(--glass-fill-md)]'
                  )}
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {cat}
                </button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ──────────────────────────
            MAIN CONTENT
           ────────────────────────── */}
        <section className="px-6 pb-24">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* ── FILTER SIDEBAR ── */}
              <div className="lg:w-64 shrink-0">
                {/* Mobile filter toggle */}
                <button
                  onClick={() => setIsFilterOpen(!isFilterOpen)}
                  className="lg:hidden flex items-center gap-2 mb-4 px-4 py-2.5 glass-subtle rounded-xl text-sm font-medium text-cream-700 dark:text-cream-300"
                >
                  <Filter className="w-4 h-4" />
                  필터
                  {hasActiveFilters && (
                    <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[10px] flex items-center justify-center">
                      {selectedTiers.length + (availableOnly ? 1 : 0)}
                    </span>
                  )}
                </button>

                <AnimatePresence>
                  {(isFilterOpen || typeof window !== 'undefined') && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className={cn(
                        'lg:block overflow-hidden',
                        !isFilterOpen && 'hidden lg:block'
                      )}
                    >
                      <GlassCard level="card" padding="lg" className="sticky top-28">
                        <div className="flex items-center justify-between mb-6">
                          <h3
                            className="text-sm font-semibold text-cream-800 dark:text-cream-200 uppercase tracking-wider"
                            style={{ fontFamily: 'var(--font-body)' }}
                          >
                            필터
                          </h3>
                          {hasActiveFilters && (
                            <button
                              onClick={clearFilters}
                              className="text-xs text-emerald-600 hover:text-emerald-500 font-medium transition-colors"
                            >
                              초기화
                            </button>
                          )}
                        </div>

                        {/* Availability */}
                        <div className="mb-6">
                          <h4
                            className="text-xs font-semibold text-cream-700 dark:text-cream-300 uppercase tracking-wider mb-3"
                            style={{ fontFamily: 'var(--font-body)' }}
                          >
                            상담 가능 여부
                          </h4>
                          <label className="flex items-center gap-3 cursor-pointer group">
                            <div className="relative">
                              <input
                                type="checkbox"
                                checked={availableOnly}
                                onChange={(e) => setAvailableOnly(e.target.checked)}
                                className="peer sr-only"
                              />
                              <div className="w-5 h-5 rounded-md border-2 border-cream-300 dark:border-dark-600 peer-checked:bg-emerald-600 peer-checked:border-emerald-600 transition-all flex items-center justify-center">
                                {availableOnly && (
                                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                  </svg>
                                )}
                              </div>
                            </div>
                            <span className="text-sm text-cream-700 dark:text-cream-300 group-hover:text-cream-900 dark:group-hover:text-cream-100 transition-colors">
                              지금 상담 가능한 전문가만
                            </span>
                          </label>
                        </div>

                        {/* Tier filter */}
                        <div className="mb-6">
                          <h4
                            className="text-xs font-semibold text-cream-700 dark:text-cream-300 uppercase tracking-wider mb-3"
                            style={{ fontFamily: 'var(--font-body)' }}
                          >
                            전문가 등급
                          </h4>
                          <div className="flex flex-col gap-2">
                            {(Object.entries(tierConfig) as [ExpertTier, typeof tierConfig[ExpertTier]][]).map(([key, config]) => (
                              <label key={key} className="flex items-center gap-3 cursor-pointer group">
                                <div className="relative">
                                  <input
                                    type="checkbox"
                                    checked={selectedTiers.includes(key)}
                                    onChange={() => toggleTier(key)}
                                    className="peer sr-only"
                                  />
                                  <div className="w-5 h-5 rounded-md border-2 border-cream-300 dark:border-dark-600 peer-checked:bg-emerald-600 peer-checked:border-emerald-600 transition-all flex items-center justify-center">
                                    {selectedTiers.includes(key) && (
                                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                      </svg>
                                    )}
                                  </div>
                                </div>
                                <Badge variant={config.badgeVariant} size="sm">
                                  {config.label}
                                </Badge>
                              </label>
                            ))}
                          </div>
                        </div>

                        {/* Rating filter */}
                        <div className="mb-6">
                          <h4
                            className="text-xs font-semibold text-cream-700 dark:text-cream-300 uppercase tracking-wider mb-3"
                            style={{ fontFamily: 'var(--font-body)' }}
                          >
                            최소 평점
                          </h4>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1">
                              {[4.0, 4.5, 4.7, 4.9].map((r) => (
                                <button
                                  key={r}
                                  className={cn(
                                    'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                                    'glass-subtle hover:bg-[var(--glass-fill-md)]',
                                    'text-cream-700 dark:text-cream-300'
                                  )}
                                >
                                  {r}+
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Price range */}
                        <div>
                          <h4
                            className="text-xs font-semibold text-cream-700 dark:text-cream-300 uppercase tracking-wider mb-3"
                            style={{ fontFamily: 'var(--font-body)' }}
                          >
                            가격대
                          </h4>
                          <div className="flex flex-col gap-2">
                            {['전체', '~₩500,000', '₩500,000~₩1,000,000', '₩1,000,000~'].map((range) => (
                              <button
                                key={range}
                                className={cn(
                                  'px-3 py-2 rounded-lg text-xs font-medium text-left transition-all',
                                  'glass-subtle hover:bg-[var(--glass-fill-md)]',
                                  'text-cream-700 dark:text-cream-300'
                                )}
                              >
                                {range}
                              </button>
                            ))}
                          </div>
                        </div>
                      </GlassCard>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* ── MAIN GRID ── */}
              <div className="flex-1 min-w-0">
                {/* Toolbar: results count + sort */}
                <div className="flex items-center justify-between mb-6">
                  <p
                    className="text-sm text-cream-600 dark:text-cream-400"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    <span className="font-semibold text-cream-800 dark:text-cream-200">
                      {sortedExperts.length}
                    </span>
                    명의 전문가
                    {hasActiveFilters && (
                      <button
                        onClick={clearFilters}
                        className="ml-3 text-xs text-emerald-600 hover:text-emerald-500 font-medium"
                      >
                        필터 초기화
                      </button>
                    )}
                  </p>

                  {/* Sort dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setIsSortOpen(!isSortOpen)}
                      className="flex items-center gap-2 px-4 py-2 glass-subtle rounded-xl text-sm font-medium text-cream-700 dark:text-cream-300 hover:bg-[var(--glass-fill-md)] transition-all"
                    >
                      <SlidersHorizontal className="w-4 h-4" />
                      <span>{sortOptions.find((s) => s.value === sortBy)?.label}</span>
                      <ChevronDown className={cn('w-3.5 h-3.5 transition-transform', isSortOpen && 'rotate-180')} />
                    </button>

                    <AnimatePresence>
                      {isSortOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          className="absolute right-0 top-full mt-2 z-20 w-44"
                        >
                          <GlassCard level="elevated" padding="sm" className="shadow-xl">
                            {sortOptions.map((option) => (
                              <button
                                key={option.value}
                                onClick={() => {
                                  setSortBy(option.value);
                                  setIsSortOpen(false);
                                }}
                                className={cn(
                                  'w-full text-left px-3 py-2 rounded-lg text-sm transition-all',
                                  sortBy === option.value
                                    ? 'bg-emerald-500/10 text-emerald-600 font-medium'
                                    : 'text-cream-700 dark:text-cream-300 hover:bg-cream-200/50 dark:hover:bg-dark-700/50'
                                )}
                              >
                                {option.label}
                              </button>
                            ))}
                          </GlassCard>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Expert grid */}
                {sortedExperts.length > 0 ? (
                  <AnimatedSection>
                    <motion.div
                      variants={staggerContainer}
                      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                    >
                      {sortedExperts.map((expert, i) => (
                        <ExpertCard key={expert.id} expert={expert} index={i} />
                      ))}
                    </motion.div>
                  </AnimatedSection>
                ) : (
                  /* Empty state */
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="py-20 text-center"
                  >
                    <GlassCard level="card" padding="xl" className="max-w-md mx-auto">
                      <Search className="w-12 h-12 text-cream-400 mx-auto mb-4" />
                      <h3
                        className="text-lg font-bold text-cream-800 dark:text-cream-200 mb-2"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        검색 결과가 없습니다
                      </h3>
                      <p
                        className="text-sm text-cream-500 mb-6"
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        다른 키워드나 필터로 다시 검색해보세요.
                      </p>
                      <GlassButton variant="outline" size="md" onClick={clearFilters}>
                        필터 초기화
                      </GlassButton>
                    </GlassCard>
                  </motion.div>
                )}

                {/* Pagination */}
                {sortedExperts.length > 0 && (
                  <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={6}
                    className="mt-12 flex items-center justify-center gap-2"
                  >
                    <button
                      className="px-4 py-2 rounded-xl glass-subtle text-sm font-medium text-cream-500 cursor-not-allowed opacity-50"
                      disabled
                    >
                      이전
                    </button>
                    {[1, 2, 3].map((page) => (
                      <button
                        key={page}
                        className={cn(
                          'w-10 h-10 rounded-xl text-sm font-medium transition-all',
                          page === 1
                            ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
                            : 'glass-subtle text-cream-700 dark:text-cream-300 hover:bg-[var(--glass-fill-md)]'
                        )}
                      >
                        {page}
                      </button>
                    ))}
                    <button className="px-4 py-2 rounded-xl glass-subtle text-sm font-medium text-cream-700 dark:text-cream-300 hover:bg-[var(--glass-fill-md)] transition-all">
                      다음
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ──────────────────────────
            CTA BANNER
           ────────────────────────── */}
        <section className="px-6 pb-24">
          <div className="mx-auto max-w-4xl">
            <GlassCard
              level="prominent"
              glow="emerald"
              padding="xl"
              className="text-center relative overflow-hidden"
            >
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-emerald-500/[0.08] blur-[80px]" />
                <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-champagne-500/[0.06] blur-[80px]" />
              </div>

              <div className="relative z-10 py-4">
                <Award className="w-10 h-10 text-emerald-500 mx-auto mb-4" />
                <h2
                  className="text-2xl sm:text-3xl font-bold text-cream-900 dark:text-cream-50 mb-3"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  당신도{' '}
                  <GradientText variant="emerald" as="span">
                    전문가
                  </GradientText>
                  인가요?
                </h2>
                <p
                  className="text-sm sm:text-base text-cream-600 dark:text-cream-400 mb-6 max-w-lg mx-auto"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  클로버클럽에서 K-뷰티 브랜드들과 함께하세요.
                  <br className="hidden sm:block" />
                  검증된 전문가로 등록하고 새로운 기회를 만나보세요.
                </p>
                <Link href={ROUTES.AUTH.REGISTER}>
                  <GlassButton
                    variant="primary"
                    size="lg"
                    icon={<Sparkles className="w-4 h-4" />}
                    className="shadow-lg shadow-emerald-600/25"
                  >
                    전문가 등록하기
                  </GlassButton>
                </Link>
              </div>
            </GlassCard>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
