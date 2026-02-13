'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Clock,
  Calendar,
  User,
  ArrowRight,
  TrendingUp,
  FileCheck,
  Megaphone,
  FlaskConical,
  Trophy,
  Rocket,
  Globe,
  Search,
  Mail,
  Sparkles,
  Hash,
  ListChecks,
  BookMarked,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { GlassCard } from '@/components/atoms/glass-card';
import { GlassButton } from '@/components/atoms/glass-button';
import { GlassInput } from '@/components/atoms/glass-input';
import { GradientText } from '@/components/atoms/gradient-text';
import { Badge } from '@/components/atoms/badge';
import { MeshBackground } from '@/components/atoms/mesh-background';
import { Navbar } from '@/components/organisms/navbar';
import { Footer } from '@/components/organisms/footer';

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

type CategoryKey = '전체' | '창업가이드' | '트렌드' | '규제/인허가' | '마케팅' | '성분/포뮬러' | '성공사례';

const categories: CategoryKey[] = [
  '전체',
  '창업가이드',
  '트렌드',
  '규제/인허가',
  '마케팅',
  '성분/포뮬러',
  '성공사례',
];

const categoryBadgeVariant: Record<string, 'emerald' | 'rose' | 'gold' | 'info' | 'warning' | 'default' | 'error'> = {
  '창업가이드': 'emerald',
  '트렌드': 'rose',
  '규제/인허가': 'info',
  '마케팅': 'gold',
  '성분/포뮬러': 'warning',
  '성공사례': 'default',
};

const categoryIcon: Record<string, React.ElementType> = {
  '창업가이드': Rocket,
  '트렌드': TrendingUp,
  '규제/인허가': FileCheck,
  '마케팅': Megaphone,
  '성분/포뮬러': FlaskConical,
  '성공사례': Trophy,
};

interface Article {
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
}

const featuredArticle: Article = {
  title: '2026년 K-뷰티 트렌드 리포트: 스킨티피케이션의 진화',
  excerpt:
    '피부 과학 기반 스킨케어가 메이크업까지 확장되는 스킨티피케이션 트렌드. 2026년 주목해야 할 5가지 핵심 트렌드와 브랜드 전략.',
  category: '트렌드',
  readTime: '12분',
  date: '2026.02.10',
  author: '클로버클럽 리서치팀',
};

const articles: Article[] = [
  {
    title: '화장품 브랜드 창업 완벽 가이드 2026',
    category: '창업가이드',
    readTime: '15분',
    date: '2026.02.08',
    author: '김서연 에디터',
    excerpt:
      '사업자 등록부터 첫 제품 출시까지. 화장품 브랜드 창업에 필요한 모든 단계를 상세히 안내합니다.',
  },
  {
    title: 'EU CPNP 등록 절차 A to Z',
    category: '규제/인허가',
    readTime: '10분',
    date: '2026.02.06',
    author: '박규제 전문가',
    excerpt:
      'EU 시장 진출의 첫 관문, CPNP 등록. 필요 서류부터 심사 기간까지 완벽 정리.',
  },
  {
    title: '클린뷰티 성분 트렌드 2026',
    category: '성분/포뮬러',
    readTime: '8분',
    date: '2026.02.05',
    author: '이포뮬러 연구원',
    excerpt:
      '파라벤 프리를 넘어 바이옴 케어까지. 올해 주목해야 할 클린뷰티 성분 트렌드.',
  },
  {
    title: '인스타그램 뷰티 마케팅 전략',
    category: '마케팅',
    readTime: '7분',
    date: '2026.02.03',
    author: '정마케터 팀장',
    excerpt:
      '릴스, 스토리, 콜라보레이션. K-뷰티 브랜드를 위한 인스타그램 마케팅 실전 가이드.',
  },
  {
    title: '소규모 브랜드의 OEM/ODM 선택 가이드',
    category: '창업가이드',
    readTime: '11분',
    date: '2026.02.01',
    author: '클로버클럽 팀',
    excerpt:
      '최소 MOQ, 품질 관리, 계약 시 주의사항까지. 소규모 브랜드를 위한 제조사 선택 노하우.',
  },
  {
    title: '중국 NMPA 인증 변경사항 2026',
    category: '규제/인허가',
    readTime: '9분',
    date: '2026.01.28',
    author: '왕인허가 전문가',
    excerpt:
      '2026년 달라진 중국 화장품 등록 제도. 동물실험 대체법 확대 적용 내용 정리.',
  },
  {
    title: '제로웨이스트 뷰티 패키지 혁신',
    category: '트렌드',
    readTime: '6분',
    date: '2026.01.25',
    author: '김디자인 디렉터',
    excerpt:
      'PCR 소재, 리필 시스템, 종이 튜브까지. 친환경 패키지의 최신 혁신 사례.',
  },
  {
    title: '뷰티 스타트업 투자 유치 전략',
    category: '창업가이드',
    readTime: '13분',
    date: '2026.01.22',
    author: '최투자 컨설턴트',
    excerpt:
      '시드 투자부터 시리즈A까지. 뷰티 스타트업이 알아야 할 투자 유치 전략과 IR 팁.',
  },
  {
    title: '일본 @cosme 입점 성공기',
    category: '성공사례',
    readTime: '8분',
    date: '2026.01.20',
    author: '박성공 대표',
    excerpt:
      '한국 클린뷰티 브랜드의 일본 @cosme 입점 성공 스토리. 현지화 전략과 마케팅 비하인드.',
  },
  {
    title: 'FDA OTC 화장품 규제 이해하기',
    category: '규제/인허가',
    readTime: '10분',
    date: '2026.01.18',
    author: '이규제 변호사',
    excerpt:
      '미국 시장 진출 시 반드시 알아야 할 FDA OTC 규제. 선크림, 여드름 제품 등 해당 카테고리 정리.',
  },
  {
    title: '2026 색조 화장품 컬러 트렌드',
    category: '트렌드',
    readTime: '5분',
    date: '2026.01.15',
    author: '한컬러 아티스트',
    excerpt:
      '팬톤 올해의 컬러부터 K-뷰티만의 색감까지. 2026년 색조 화장품 컬러 트렌드 분석.',
  },
  {
    title: '화장품 원가 계산 실전 가이드',
    category: '창업가이드',
    readTime: '9분',
    date: '2026.01.12',
    author: '김원가 회계사',
    excerpt:
      '원료비, 제조비, 포장비, 마진율까지. 화장품 가격 책정을 위한 원가 계산 가이드.',
  },
];

const startupChecklist = [
  '사업 아이디어 및 브랜드 콘셉트 수립',
  '시장 조사 및 타겟 고객 분석',
  '사업자 등록 및 화장품제조판매업 신고',
  'OEM/ODM 제조사 선정 및 계약',
  '제품 포뮬러 개발 및 샘플 테스트',
  '패키지 디자인 및 브랜딩',
  '화장품 안전성 시험 및 인증',
  '제품 등록 및 라벨링 규정 준수',
  '온라인 판매 채널 구축',
  '런칭 마케팅 및 PR 활동',
];

const regulationComparison = [
  { country: '한국 (MFDS)', timeline: '2~4주', difficulty: '중간', notes: '화장품법 기반, 기능성 화장품 별도 심사' },
  { country: 'EU (CPNP)', timeline: '4~8주', difficulty: '높음', notes: 'RP 지정 필수, CPSR 보고서 필요' },
  { country: '미국 (FDA)', timeline: '2~6주', difficulty: '중간', notes: 'OTC 해당 시 별도 규제, 자율 등록' },
  { country: '중국 (NMPA)', timeline: '6~14개월', difficulty: '매우 높음', notes: '동물실험 대체법 점진적 확대 중' },
  { country: '일본 (PMDA)', timeline: '2~4주', difficulty: '중간', notes: '의약부외품 별도 신고, 성분 리스트 확인' },
  { country: '동남아 (ASEAN)', timeline: '4~12주', difficulty: '중~높음', notes: 'ASEAN 화장품 지침 통합 기준 적용' },
];

const trendingKeywords = [
  { text: '스킨티피케이션', weight: 5 },
  { text: '바이옴 케어', weight: 4 },
  { text: '리필러블', weight: 3 },
  { text: 'AI 퍼스널라이징', weight: 5 },
  { text: '프로바이오틱스', weight: 4 },
  { text: '비건 뷰티', weight: 3 },
  { text: '글루타치온', weight: 4 },
  { text: '슬로우 에이징', weight: 5 },
  { text: '워터리스 포뮬러', weight: 3 },
  { text: '뉴로코스메틱', weight: 4 },
  { text: '제로웨이스트', weight: 3 },
  { text: '펩타이드', weight: 5 },
  { text: '멀티밤', weight: 2 },
  { text: '바이오 레티놀', weight: 4 },
  { text: '각질 장벽 케어', weight: 3 },
  { text: '블루라이트 차단', weight: 2 },
];

const ingredientGlossary = [
  { name: '나이아신아마이드', desc: '미백, 모공 축소, 피부 장벽 강화에 효과적인 비타민 B3 유도체' },
  { name: '히알루론산', desc: '자기 무게의 1,000배 수분을 끌어당기는 강력한 보습 성분' },
  { name: '레티놀', desc: '세포 회전율을 높여 주름 개선과 피부 탄력을 돕는 비타민 A' },
  { name: '세라마이드', desc: '피부 장벽의 핵심 지질 성분으로, 수분 손실 방지에 필수적' },
  { name: '아스코르빅애시드', desc: '강력한 항산화 작용과 콜라겐 합성 촉진으로 톤업 효과를 주는 비타민 C' },
  { name: '살리실산', desc: '각질 제거와 모공 청소에 뛰어난 BHA 성분, 여드름 피부에 추천' },
];

// ---------------------------------------------------------------------------
// Animation variants
// ---------------------------------------------------------------------------

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};
const fadeIn = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function MagazinePage() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('전체');

  const filteredArticles =
    activeCategory === '전체'
      ? articles
      : articles.filter((a) => a.category === activeCategory);

  const showFeatured =
    activeCategory === '전체' || featuredArticle.category === activeCategory;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <MeshBackground withGold />

      <main className="flex-1 pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div variants={container} initial="hidden" animate="show">
            {/* ----------------------------------------------------------------
                Hero Section
            ---------------------------------------------------------------- */}
            <motion.section variants={item} className="text-center mb-16">
              <Badge variant="rose" size="lg" dot className="mb-5">
                <BookOpen className="w-3.5 h-3.5" />
                Magazine
              </Badge>

              <h1
                className="text-4xl md:text-6xl font-bold text-cream-900 dark:text-cream-100 mb-5 tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <GradientText variant="premium" as="span">
                  뷰티 인사이트
                </GradientText>
              </h1>

              <p className="text-lg md:text-xl text-cream-600 dark:text-cream-400 max-w-2xl mx-auto leading-relaxed mb-10">
                K-뷰티 브랜드 창업부터 글로벌 진출까지, 필요한 모든 정보
              </p>

              {/* Category tabs */}
              <div className="flex flex-wrap justify-center gap-2">
                {categories.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={cn(
                        'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                        isActive
                          ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
                          : 'glass-subtle text-cream-700 dark:text-cream-300 hover:bg-cream-200/60 dark:hover:bg-dark-700/60'
                      )}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </motion.section>

            {/* ----------------------------------------------------------------
                Featured Article
            ---------------------------------------------------------------- */}
            <AnimatePresence mode="wait">
              {showFeatured && (
                <motion.section
                  key="featured"
                  variants={fadeIn}
                  initial="hidden"
                  animate="show"
                  exit="hidden"
                  className="mb-14"
                >
                  <GlassCard
                    level="prominent"
                    glow="rose"
                    padding="none"
                    hoverable
                    className="overflow-hidden"
                  >
                    <div className="grid md:grid-cols-2">
                      {/* Visual side */}
                      <div className="relative h-64 md:h-auto min-h-[320px] bg-gradient-to-br from-rose-600/90 via-rose-500/80 to-champagne-500/70 flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 opacity-10">
                          <div className="absolute top-8 left-8 w-40 h-40 rounded-full border border-white/30" />
                          <div className="absolute bottom-12 right-12 w-64 h-64 rounded-full border border-white/20" />
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-white/10" />
                        </div>
                        <div className="relative text-center p-8">
                          <TrendingUp className="w-16 h-16 text-white/80 mx-auto mb-4" />
                          <p
                            className="text-white/90 text-lg font-bold tracking-tight"
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            TREND REPORT
                          </p>
                          <p className="text-white/60 text-sm mt-1">2026 Edition</p>
                        </div>
                      </div>

                      {/* Content side */}
                      <div className="p-8 md:p-10 flex flex-col justify-center">
                        <div className="flex items-center gap-3 mb-4">
                          <Badge variant={categoryBadgeVariant[featuredArticle.category]} size="md" dot>
                            {featuredArticle.category}
                          </Badge>
                          <span className="text-xs text-cream-500">FEATURED</span>
                        </div>

                        <h2
                          className="text-2xl md:text-3xl font-bold text-cream-900 dark:text-cream-100 mb-4 leading-tight"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {featuredArticle.title}
                        </h2>

                        <p className="text-cream-600 dark:text-cream-400 leading-relaxed mb-6">
                          {featuredArticle.excerpt}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-cream-500 mb-6">
                          <span className="flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5" />
                            {featuredArticle.author}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            {featuredArticle.date}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            {featuredArticle.readTime} 읽기
                          </span>
                        </div>

                        <GlassButton
                          variant="rose"
                          size="lg"
                          icon={<ArrowRight className="w-4 h-4" />}
                          iconPosition="right"
                          className="self-start"
                        >
                          리포트 읽기
                        </GlassButton>
                      </div>
                    </div>
                  </GlassCard>
                </motion.section>
              )}
            </AnimatePresence>

            {/* ----------------------------------------------------------------
                Article Grid
            ---------------------------------------------------------------- */}
            <motion.section variants={item} className="mb-24">
              <div className="flex items-center justify-between mb-8">
                <h2
                  className="text-xl font-bold text-cream-900 dark:text-cream-100"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {activeCategory === '전체' ? '최신 아티클' : activeCategory}
                  <span className="ml-2 text-sm font-normal text-cream-500">
                    ({filteredArticles.length})
                  </span>
                </h2>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {filteredArticles.map((article, idx) => {
                    const CatIcon = categoryIcon[article.category] || BookOpen;
                    return (
                      <motion.div
                        key={article.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05, duration: 0.4 }}
                      >
                        <GlassCard
                          level="card"
                          padding="none"
                          hoverable
                          className="flex flex-col h-full overflow-hidden group"
                        >
                          {/* Card visual header */}
                          <div
                            className={cn(
                              'h-36 relative flex items-center justify-center overflow-hidden transition-all duration-300',
                              article.category === '창업가이드' && 'bg-gradient-to-br from-emerald-600/80 to-emerald-800/90',
                              article.category === '트렌드' && 'bg-gradient-to-br from-rose-500/80 to-rose-700/90',
                              article.category === '규제/인허가' && 'bg-gradient-to-br from-blue-500/80 to-blue-700/90',
                              article.category === '마케팅' && 'bg-gradient-to-br from-champagne-500/80 to-champagne-700/90',
                              article.category === '성분/포뮬러' && 'bg-gradient-to-br from-amber-500/80 to-amber-700/90',
                              article.category === '성공사례' && 'bg-gradient-to-br from-purple-500/80 to-purple-700/90'
                            )}
                          >
                            <div className="absolute inset-0 opacity-10">
                              <div className="absolute -top-4 -right-4 w-32 h-32 rounded-full border border-white/40" />
                              <div className="absolute -bottom-6 -left-6 w-40 h-40 rounded-full border border-white/20" />
                            </div>
                            <CatIcon className="w-10 h-10 text-white/70 group-hover:scale-110 transition-transform duration-300" />
                          </div>

                          {/* Card body */}
                          <div className="p-5 flex flex-col flex-1">
                            <div className="flex items-center gap-2 mb-3">
                              <Badge variant={categoryBadgeVariant[article.category]} size="sm">
                                {article.category}
                              </Badge>
                              <span className="text-[11px] text-cream-500 flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {article.readTime}
                              </span>
                            </div>

                            <h3 className="text-base font-bold text-cream-900 dark:text-cream-100 mb-2 leading-snug line-clamp-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                              {article.title}
                            </h3>

                            <p className="text-sm text-cream-600 dark:text-cream-400 leading-relaxed line-clamp-3 mb-4 flex-1">
                              {article.excerpt}
                            </p>

                            <div className="flex items-center justify-between pt-3 border-t border-cream-200/60 dark:border-dark-700/60">
                              <span className="text-xs text-cream-500 flex items-center gap-1">
                                <User className="w-3 h-3" />
                                {article.author}
                              </span>
                              <span className="text-xs text-cream-500">
                                {article.date}
                              </span>
                            </div>
                          </div>
                        </GlassCard>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>

              {filteredArticles.length === 0 && (
                <div className="text-center py-20">
                  <Search className="w-12 h-12 text-cream-400 mx-auto mb-4" />
                  <p className="text-cream-600 dark:text-cream-400 text-lg mb-2">
                    해당 카테고리의 아티클이 없습니다
                  </p>
                  <p className="text-cream-500 text-sm">
                    다른 카테고리를 선택하거나, 곧 업데이트될 콘텐츠를 기대해주세요.
                  </p>
                </div>
              )}
            </motion.section>

            {/* ----------------------------------------------------------------
                Knowledge Base / Guide Section
            ---------------------------------------------------------------- */}
            <motion.section variants={item} className="mb-24">
              <div className="text-center mb-12">
                <Badge variant="emerald" size="md" dot className="mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  Knowledge Base
                </Badge>
                <h2
                  className="text-2xl md:text-3xl font-bold text-cream-900 dark:text-cream-100 mb-3"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  뷰티 창업{' '}
                  <GradientText variant="emerald">핵심 레퍼런스</GradientText>
                </h2>
                <p className="text-cream-600 dark:text-cream-400 max-w-xl mx-auto">
                  브랜드 론칭과 글로벌 진출에 필요한 가이드를 한눈에 확인하세요
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Checklist Card */}
                <GlassCard level="elevated" padding="lg" glow="emerald" className="flex flex-col">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                      <ListChecks className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-cream-900 dark:text-cream-100">
                        화장품 창업 체크리스트
                      </h3>
                      <p className="text-xs text-cream-500">10단계 완벽 가이드</p>
                    </div>
                  </div>

                  <ol className="space-y-2.5 flex-1">
                    {startupChecklist.map((step, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-cream-700 dark:text-cream-300"
                      >
                        <span className="w-6 h-6 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>

                  <GlassButton
                    variant="outline"
                    size="md"
                    icon={<ArrowRight className="w-4 h-4" />}
                    iconPosition="right"
                    className="mt-6 self-start"
                  >
                    전체 가이드 보기
                  </GlassButton>
                </GlassCard>

                {/* Regulation Comparison Card */}
                <GlassCard level="elevated" padding="lg" glow="gold" className="flex flex-col">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-champagne-100 dark:bg-champagne-900/30 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-champagne-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-cream-900 dark:text-cream-100">
                        글로벌 인허가 비교표
                      </h3>
                      <p className="text-xs text-cream-500">주요 6개국 규제 요약</p>
                    </div>
                  </div>

                  <div className="overflow-x-auto flex-1 -mx-1">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-cream-200/60 dark:border-dark-700/60">
                          <th className="text-left py-2 px-2 text-xs font-semibold text-cream-500 uppercase tracking-wider">
                            국가
                          </th>
                          <th className="text-left py-2 px-2 text-xs font-semibold text-cream-500 uppercase tracking-wider">
                            소요기간
                          </th>
                          <th className="text-left py-2 px-2 text-xs font-semibold text-cream-500 uppercase tracking-wider">
                            난이도
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {regulationComparison.map((row) => (
                          <tr
                            key={row.country}
                            className="border-b border-cream-100/40 dark:border-dark-700/40 last:border-0"
                          >
                            <td className="py-2.5 px-2 font-medium text-cream-900 dark:text-cream-100 whitespace-nowrap">
                              {row.country}
                            </td>
                            <td className="py-2.5 px-2 text-cream-600 dark:text-cream-400 whitespace-nowrap">
                              {row.timeline}
                            </td>
                            <td className="py-2.5 px-2">
                              <Badge
                                variant={
                                  row.difficulty === '매우 높음'
                                    ? 'error'
                                    : row.difficulty === '높음'
                                    ? 'warning'
                                    : row.difficulty === '중~높음'
                                    ? 'gold'
                                    : 'emerald'
                                }
                                size="sm"
                              >
                                {row.difficulty}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <GlassButton
                    variant="outline"
                    size="md"
                    icon={<ArrowRight className="w-4 h-4" />}
                    iconPosition="right"
                    className="mt-6 self-start"
                  >
                    상세 비교표 보기
                  </GlassButton>
                </GlassCard>

                {/* Ingredient Glossary Card */}
                <GlassCard level="elevated" padding="lg" glow="rose" className="flex flex-col">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center">
                      <BookMarked className="w-5 h-5 text-rose-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-cream-900 dark:text-cream-100">
                        화장품 성분 사전
                      </h3>
                      <p className="text-xs text-cream-500">핵심 성분 하이라이트</p>
                    </div>
                  </div>

                  <div className="space-y-3 flex-1">
                    {ingredientGlossary.map((ing) => (
                      <div
                        key={ing.name}
                        className="p-3 rounded-xl bg-cream-100/50 dark:bg-dark-800/50"
                      >
                        <p className="text-sm font-semibold text-cream-900 dark:text-cream-100 mb-0.5">
                          {ing.name}
                        </p>
                        <p className="text-xs text-cream-600 dark:text-cream-400 leading-relaxed">
                          {ing.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  <GlassButton
                    variant="outline"
                    size="md"
                    icon={<ArrowRight className="w-4 h-4" />}
                    iconPosition="right"
                    className="mt-6 self-start"
                  >
                    전체 성분 사전 보기
                  </GlassButton>
                </GlassCard>

                {/* Trending Keywords Card */}
                <GlassCard level="elevated" padding="lg" className="flex flex-col">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                      <Hash className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-cream-900 dark:text-cream-100">
                        트렌드 키워드
                      </h3>
                      <p className="text-xs text-cream-500">2026 뷰티 산업 핫 키워드</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 flex-1 content-start">
                    {trendingKeywords.map((kw) => (
                      <span
                        key={kw.text}
                        className={cn(
                          'inline-flex items-center gap-1 rounded-full font-medium transition-all duration-200 cursor-default',
                          'hover:scale-105',
                          kw.weight >= 5 &&
                            'px-4 py-2 text-sm bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 ring-1 ring-emerald-200 dark:ring-emerald-800/50',
                          kw.weight === 4 &&
                            'px-3.5 py-1.5 text-sm bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300 ring-1 ring-rose-200 dark:ring-rose-800/50',
                          kw.weight === 3 &&
                            'px-3 py-1.5 text-xs bg-champagne-100 text-champagne-700 dark:bg-champagne-900/30 dark:text-champagne-300 ring-1 ring-champagne-200 dark:ring-champagne-800/50',
                          kw.weight <= 2 &&
                            'px-2.5 py-1 text-xs bg-cream-200 text-cream-600 dark:bg-dark-700 dark:text-cream-400 ring-1 ring-cream-300 dark:ring-dark-600'
                        )}
                      >
                        <TrendingUp
                          className={cn(
                            'shrink-0',
                            kw.weight >= 5 && 'w-3.5 h-3.5',
                            kw.weight === 4 && 'w-3 h-3',
                            kw.weight === 3 && 'w-2.5 h-2.5',
                            kw.weight <= 2 && 'w-2.5 h-2.5'
                          )}
                        />
                        {kw.text}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 pt-4 border-t border-cream-200/60 dark:border-dark-700/60">
                    <p className="text-xs text-cream-500 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      키워드 크기는 검색량 및 관심도 기반
                    </p>
                  </div>
                </GlassCard>
              </div>
            </motion.section>

            {/* ----------------------------------------------------------------
                Newsletter Subscription Section
            ---------------------------------------------------------------- */}
            <motion.section variants={item}>
              <GlassCard
                level="prominent"
                glow="emerald"
                padding="none"
                className="overflow-hidden"
              >
                <div className="relative p-8 md:p-12">
                  {/* Background decoration */}
                  <div className="absolute inset-0 opacity-5 pointer-events-none" aria-hidden="true">
                    <div className="absolute -top-10 -right-10 w-60 h-60 rounded-full border-2 border-emerald-500" />
                    <div className="absolute -bottom-8 -left-8 w-48 h-48 rounded-full border-2 border-champagne-500" />
                    <div className="absolute top-1/2 left-1/3 w-32 h-32 rounded-full bg-rose-500" />
                  </div>

                  <div className="relative max-w-2xl mx-auto text-center">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-600 flex items-center justify-center mx-auto mb-6">
                      <Mail className="w-7 h-7 text-white" />
                    </div>

                    <h2
                      className="text-2xl md:text-3xl font-bold text-cream-900 dark:text-cream-100 mb-3"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      뷰티 인사이트를{' '}
                      <GradientText variant="emerald">구독</GradientText>
                      하세요
                    </h2>

                    <p className="text-cream-600 dark:text-cream-400 mb-8">
                      매주 월요일, 최신 뷰티 산업 인사이트를 받아보세요
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                      <GlassInput
                        type="email"
                        placeholder="이메일 주소를 입력하세요"
                        icon={<Mail className="w-4 h-4" />}
                        className="flex-1"
                      />
                      <GlassButton
                        variant="primary"
                        size="lg"
                        icon={<ArrowRight className="w-4 h-4" />}
                        iconPosition="right"
                        className="shrink-0"
                      >
                        뷰티 인사이트 구독하기
                      </GlassButton>
                    </div>

                    <p className="text-xs text-cream-500 mt-4">
                      구독은 언제든 해지할 수 있습니다. 스팸 메일은 보내지 않습니다.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </motion.section>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
