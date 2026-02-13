'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Search,
  SlidersHorizontal,
  ChevronDown,
  X,
  ArrowRight,
  Sparkles,
  DollarSign,
  Calendar,
  FileText,
  Users,
  Zap,
  Flame,
  ClipboardList,
  Handshake,
  Target,
  Award,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { GlassCard } from '@/components/atoms/glass-card';
import { GlassButton } from '@/components/atoms/glass-button';
import { GradientText } from '@/components/atoms/gradient-text';
import { MeshBackground } from '@/components/atoms/mesh-background';
import { Badge } from '@/components/atoms/badge';
import { Navbar } from '@/components/organisms/navbar';
import { Footer } from '@/components/organisms/footer';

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
   TYPES & MOCK DATA
   ──────────────────────────────────────────────────────────── */

type ProjectStatus = '모집중' | '매칭완료' | '진행중';
type ProjectCategory = '포뮬레이션' | '패키지 디자인' | '브랜딩' | '규제/인허가' | '마케팅' | '제조/생산';

interface Project {
  id: string;
  title: string;
  brand: string;
  category: ProjectCategory;
  budget: string;
  timeline: string;
  proposals: number;
  posted: string;
  status: ProjectStatus;
  tags: string[];
  description: string;
  urgent?: boolean;
  deadlineDays?: number;
}

const projects: Project[] = [
  {
    id: 'proj-001',
    title: '비건 스킨케어 라인 포뮬레이션',
    brand: '그린블룸 코스메틱',
    category: '포뮬레이션',
    budget: '500~800만원',
    timeline: '8주',
    proposals: 12,
    posted: '2일 전',
    status: '모집중',
    tags: ['비건', '스킨케어', 'EWG 그린등급'],
    description: '20~30대 여성 타겟 비건 스킨케어 라인 5종 개발. 토너, 세럼, 크림, 아이크림, 미스트 포뮬레이션 필요.',
  },
  {
    id: 'proj-002',
    title: '프리미엄 선크림 패키지 리디자인',
    brand: '솔라쉴드 뷰티',
    category: '패키지 디자인',
    budget: '300~500만원',
    timeline: '4주',
    proposals: 8,
    posted: '1일 전',
    status: '모집중',
    tags: ['선크림', '리디자인', '프리미엄'],
    description: '기존 선크림 라인 3종의 패키지 리뉴얼. 일본 시장 진출을 위한 미니멀 고급 디자인.',
    urgent: true,
    deadlineDays: 3,
  },
  {
    id: 'proj-003',
    title: '클린뷰티 브랜드 런칭 전략',
    brand: '퓨어네이처',
    category: '브랜딩',
    budget: '800~1200만원',
    timeline: '12주',
    proposals: 15,
    posted: '5일 전',
    status: '모집중',
    tags: ['클린뷰티', '브랜딩', 'SNS'],
    description: '클린뷰티 컨셉의 신규 브랜드 런칭. BI 개발부터 SNS 마케팅 전략까지 통합 브랜딩.',
    urgent: true,
    deadlineDays: 5,
  },
  {
    id: 'proj-004',
    title: 'EU CPNP 등록 대행',
    brand: '코리아글로우',
    category: '규제/인허가',
    budget: '200~400만원',
    timeline: '6주',
    proposals: 5,
    posted: '3일 전',
    status: '모집중',
    tags: ['EU', 'CPNP', '수출'],
    description: '스킨케어 10종 EU CPNP 등록. 안전성 평가 보고서 작성 및 제출 대행.',
  },
  {
    id: 'proj-005',
    title: '마스크팩 OEM 제조사 매칭',
    brand: '뷰티라이즈',
    category: '제조/생산',
    budget: '1000~2000만원',
    timeline: '10주',
    proposals: 7,
    posted: '1주 전',
    status: '모집중',
    tags: ['마스크팩', 'OEM', '대량생산'],
    description: '하이드로겔 마스크팩 월 5만장 생산 가능한 OEM 제조사 매칭 및 품질 관리.',
    urgent: true,
    deadlineDays: 2,
  },
  {
    id: 'proj-006',
    title: '일본 시장 진출 마케팅',
    brand: '한뷰코',
    category: '마케팅',
    budget: '600~1000만원',
    timeline: '8주',
    proposals: 9,
    posted: '4일 전',
    status: '모집중',
    tags: ['일본', '마케팅', '인플루언서'],
    description: '일본 뷰티 시장 진출을 위한 통합 마케팅. 큐텐 입점, SNS 마케팅, 현지 인플루언서 협업.',
  },
  {
    id: 'proj-007',
    title: '안티에이징 세럼 처방 개발',
    brand: '에이지리스',
    category: '포뮬레이션',
    budget: '400~700만원',
    timeline: '6주',
    proposals: 18,
    posted: '6일 전',
    status: '매칭완료',
    tags: ['안티에이징', '세럼', '펩타이드'],
    description: '레티놀+펩타이드 기반 안티에이징 세럼 처방 개발. 임상시험 데이터 확보 필요.',
  },
  {
    id: 'proj-008',
    title: '중국 NMPA 인증 컨설팅',
    brand: '셀뷰티',
    category: '규제/인허가',
    budget: '500~800만원',
    timeline: '16주',
    proposals: 3,
    posted: '2주 전',
    status: '진행중',
    tags: ['중국', 'NMPA', '인증'],
    description: '색조 화장품 5종 중국 NMPA 등록. 동물실험 대체 시험법 적용 필요.',
  },
  {
    id: 'proj-009',
    title: '립 제품 라인 확장 개발',
    brand: '키스미',
    category: '포뮬레이션',
    budget: '300~600만원',
    timeline: '6주',
    proposals: 11,
    posted: '3일 전',
    status: '모집중',
    tags: ['립스틱', '립틴트', '색조'],
    description: '기존 립틴트 라인에 립스틱, 립글로스, 립밤 추가. 비건 포뮬러 필수.',
  },
  {
    id: 'proj-010',
    title: '친환경 패키지 소재 개발',
    brand: '에코뷰티랩',
    category: '패키지 디자인',
    budget: '400~700만원',
    timeline: '8주',
    proposals: 6,
    posted: '5일 전',
    status: '모집중',
    tags: ['친환경', '리필', 'PCR'],
    description: 'PCR 소재 활용 리필형 화장품 용기 디자인. 탄소발자국 인증 지원.',
  },
];

const categories = ['전체', '포뮬레이션', '패키지 디자인', '브랜딩', '규제/인허가', '마케팅', '제조/생산'] as const;

const budgetRanges = [
  { value: 'all', label: '전체 예산' },
  { value: 'under100', label: '100만원 미만' },
  { value: '100to500', label: '100~500만원' },
  { value: '500to1000', label: '500~1000만원' },
  { value: 'over1000', label: '1000만원 이상' },
];

const sortOptions = [
  { value: 'latest', label: '최신순' },
  { value: 'deadline', label: '마감임박' },
  { value: 'budget_high', label: '예산높은순' },
];

const statusConfig: Record<ProjectStatus, { badgeVariant: 'emerald' | 'gold' | 'info'; dotColor: string }> = {
  '모집중': { badgeVariant: 'emerald', dotColor: 'bg-emerald-400' },
  '매칭완료': { badgeVariant: 'gold', dotColor: 'bg-champagne-500' },
  '진행중': { badgeVariant: 'info', dotColor: 'bg-blue-400' },
};

const categoryColorMap: Record<string, 'emerald' | 'rose' | 'gold' | 'info' | 'warning' | 'default'> = {
  '포뮬레이션': 'emerald',
  '패키지 디자인': 'rose',
  '브랜딩': 'gold',
  '규제/인허가': 'info',
  '마케팅': 'warning',
  '제조/생산': 'default',
};

/* ────────────────────────────────────────────────────────────
   HELPER: Budget parsing for sorting and filtering
   ──────────────────────────────────────────────────────────── */

function parseBudgetMax(budget: string): number {
  const match = budget.match(/(\d+)/g);
  if (!match) return 0;
  return Math.max(...match.map(Number));
}

function matchBudgetRange(budget: string, range: string): boolean {
  if (range === 'all') return true;
  const max = parseBudgetMax(budget);
  switch (range) {
    case 'under100': return max < 100;
    case '100to500': return max >= 100 && max <= 500;
    case '500to1000': return max > 500 && max <= 1000;
    case 'over1000': return max > 1000;
    default: return true;
  }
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
   COUNTDOWN TIMER COMPONENT
   ──────────────────────────────────────────────────────────── */

function CountdownTimer({ days }: { days: number }) {
  const [timeLeft, setTimeLeft] = useState({
    days,
    hours: Math.floor(Math.random() * 24),
    minutes: Math.floor(Math.random() * 60),
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        let { days: d, hours: h, minutes: m } = prev;
        m -= 1;
        if (m < 0) {
          m = 59;
          h -= 1;
        }
        if (h < 0) {
          h = 23;
          d -= 1;
        }
        if (d < 0) d = 0;
        return { days: d, hours: h, minutes: m };
      });
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-1">
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-rose-600/15 text-rose-600 dark:text-rose-400 text-xs font-bold tabular-nums">
          {String(timeLeft.days).padStart(2, '0')}
        </span>
        <span className="text-rose-500 text-xs font-bold">:</span>
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-rose-600/15 text-rose-600 dark:text-rose-400 text-xs font-bold tabular-nums">
          {String(timeLeft.hours).padStart(2, '0')}
        </span>
        <span className="text-rose-500 text-xs font-bold">:</span>
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-rose-600/15 text-rose-600 dark:text-rose-400 text-xs font-bold tabular-nums">
          {String(timeLeft.minutes).padStart(2, '0')}
        </span>
      </div>
      <span className="text-[10px] text-rose-500 font-medium ml-1">남음</span>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   PROJECT CARD COMPONENT
   ──────────────────────────────────────────────────────────── */

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const statusCfg = statusConfig[project.status];
  const catColor = categoryColorMap[project.category] || 'default';

  return (
    <motion.div variants={scaleIn} custom={index}>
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
            catColor === 'emerald' && 'bg-gradient-to-r from-emerald-500 to-emerald-300',
            catColor === 'rose' && 'bg-gradient-to-r from-rose-600 to-rose-400',
            catColor === 'gold' && 'bg-gradient-to-r from-champagne-500 to-champagne-300',
            catColor === 'info' && 'bg-gradient-to-r from-blue-500 to-blue-300',
            catColor === 'warning' && 'bg-gradient-to-r from-yellow-500 to-yellow-300',
            catColor === 'default' && 'bg-gradient-to-r from-cream-500 to-cream-300',
          )}
        />

        <div className="p-6 flex flex-col flex-1">
          {/* Header: Status + Category + Posted */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Badge variant={statusCfg.badgeVariant} size="sm" dot>
                {project.status}
              </Badge>
              <Badge variant={catColor} size="sm">
                {project.category}
              </Badge>
            </div>
            <span
              className="text-xs text-cream-500 dark:text-cream-500"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {project.posted}
            </span>
          </div>

          {/* Title */}
          <h3
            className="text-lg font-bold text-cream-900 dark:text-cream-50 mb-1 line-clamp-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {project.title}
          </h3>

          {/* Brand */}
          <p
            className="text-sm text-cream-600 dark:text-cream-400 mb-3"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {project.brand}
          </p>

          {/* Description */}
          <p
            className="text-sm text-cream-600 dark:text-cream-400 leading-relaxed line-clamp-2 mb-4"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="default" size="sm">
                {tag}
              </Badge>
            ))}
          </div>

          {/* Budget & Timeline & Proposals */}
          <div className="flex items-center gap-4 mb-4 text-sm">
            <div className="flex items-center gap-1.5 text-cream-700 dark:text-cream-300">
              <DollarSign className="w-3.5 h-3.5 text-emerald-500" />
              <span className="font-semibold" style={{ fontFamily: 'var(--font-body)' }}>
                {project.budget}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-cream-600 dark:text-cream-400">
              <Calendar className="w-3.5 h-3.5 text-cream-500" />
              <span style={{ fontFamily: 'var(--font-body)' }}>{project.timeline}</span>
            </div>
          </div>

          {/* Bottom section */}
          <div className="mt-auto pt-4 border-t border-[var(--border-color)]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-cream-500" />
                <span
                  className="text-sm text-cream-600 dark:text-cream-400"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  제안 <span className="font-semibold text-cream-800 dark:text-cream-200">{project.proposals}</span>건
                </span>
              </div>
              {project.urgent && (
                <div className="flex items-center gap-1 text-rose-500">
                  <Flame className="w-3.5 h-3.5" />
                  <span className="text-xs font-semibold">마감임박</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <GlassButton
                variant="outline"
                size="sm"
                className="flex-1 group-hover:border-emerald-500/50 transition-all duration-300"
                icon={<ArrowRight className="w-3.5 h-3.5" />}
                iconPosition="right"
              >
                자세히 보기
              </GlassButton>
              {project.status === '모집중' && (
                <GlassButton
                  variant="primary"
                  size="sm"
                  className="flex-1"
                >
                  제안하기
                </GlassButton>
              )}
            </div>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

/* ────────────────────────────────────────────────────────────
   URGENT PROJECT CARD COMPONENT
   ──────────────────────────────────────────────────────────── */

function UrgentProjectCard({ project, index }: { project: Project; index: number }) {
  const catColor = categoryColorMap[project.category] || 'default';

  return (
    <motion.div variants={scaleIn} custom={index}>
      <GlassCard
        level="prominent"
        glow="rose"
        hoverable
        padding="none"
        className="h-full flex flex-col overflow-hidden relative"
      >
        {/* Glow overlay */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-rose-500/[0.08] blur-[60px]" />
          <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-champagne-500/[0.06] blur-[60px]" />
        </div>

        {/* Urgent bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-rose-600 via-rose-500 to-champagne-500" />

        <div className="p-6 flex flex-col flex-1 relative z-10">
          {/* Urgent badge + countdown */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Badge variant="error" size="md" dot>
                <Flame className="w-3 h-3 mr-1" />
                긴급 모집
              </Badge>
              <Badge variant={catColor} size="sm">
                {project.category}
              </Badge>
            </div>
          </div>

          {/* Countdown */}
          <div className="mb-4">
            <p className="text-xs text-cream-500 mb-2" style={{ fontFamily: 'var(--font-body)' }}>
              모집 마감까지
            </p>
            <CountdownTimer days={project.deadlineDays || 3} />
          </div>

          {/* Title */}
          <h3
            className="text-xl font-bold text-cream-900 dark:text-cream-50 mb-2"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {project.title}
          </h3>

          {/* Brand */}
          <p
            className="text-sm text-cream-600 dark:text-cream-400 mb-3"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {project.brand}
          </p>

          {/* Description */}
          <p
            className="text-sm text-cream-600 dark:text-cream-400 leading-relaxed line-clamp-2 mb-4"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {project.description}
          </p>

          {/* Budget & Timeline */}
          <div className="flex items-center gap-6 mb-4">
            <div>
              <p className="text-xs text-cream-500 mb-0.5" style={{ fontFamily: 'var(--font-body)' }}>
                예산
              </p>
              <p className="text-lg font-bold text-emerald-600" style={{ fontFamily: 'var(--font-body)' }}>
                {project.budget}
              </p>
            </div>
            <div>
              <p className="text-xs text-cream-500 mb-0.5" style={{ fontFamily: 'var(--font-body)' }}>
                기간
              </p>
              <p className="text-base font-semibold text-cream-800 dark:text-cream-200" style={{ fontFamily: 'var(--font-body)' }}>
                {project.timeline}
              </p>
            </div>
            <div>
              <p className="text-xs text-cream-500 mb-0.5" style={{ fontFamily: 'var(--font-body)' }}>
                제안
              </p>
              <p className="text-base font-semibold text-cream-800 dark:text-cream-200" style={{ fontFamily: 'var(--font-body)' }}>
                {project.proposals}건
              </p>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="default" size="sm">
                {tag}
              </Badge>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-auto pt-4">
            <GlassButton
              variant="rose"
              size="lg"
              className="w-full shadow-lg shadow-rose-600/20"
              icon={<Zap className="w-4 h-4" />}
            >
              지금 제안하기
            </GlassButton>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

/* ════════════════════════════════════════════════════════════
   PROJECTS MARKETPLACE PAGE
   ════════════════════════════════════════════════════════════ */

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('전체');
  const [activeBudget, setActiveBudget] = useState('all');
  const [sortBy, setSortBy] = useState('latest');
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isBudgetOpen, setIsBudgetOpen] = useState(false);

  // Filter logic
  const filteredProjects = projects.filter((project) => {
    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        project.title.toLowerCase().includes(q) ||
        project.brand.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.tags.some((t) => t.toLowerCase().includes(q));
      if (!matchesSearch) return false;
    }

    // Category
    if (activeCategory !== '전체') {
      if (project.category !== activeCategory) return false;
    }

    // Budget
    if (!matchBudgetRange(project.budget, activeBudget)) return false;

    return true;
  });

  // Sort logic
  const sortedProjects = [...filteredProjects].sort((a, b) => {
    switch (sortBy) {
      case 'deadline':
        return (a.deadlineDays ?? 999) - (b.deadlineDays ?? 999);
      case 'budget_high':
        return parseBudgetMax(b.budget) - parseBudgetMax(a.budget);
      default:
        return 0;
    }
  });

  const urgentProjects = projects.filter((p) => p.urgent && p.status === '모집중');

  const clearFilters = () => {
    setSearchQuery('');
    setActiveCategory('전체');
    setActiveBudget('all');
    setSortBy('latest');
  };

  const hasActiveFilters = activeCategory !== '전체' || activeBudget !== 'all' || searchQuery.length > 0;

  // How it works steps
  const howItWorks = [
    {
      icon: ClipboardList,
      step: '01',
      title: '프로젝트 등록',
      description: '필요한 작업과 예산을 상세히 작성하세요. AI가 최적의 전문가를 추천해드립니다.',
    },
    {
      icon: Users,
      step: '02',
      title: '전문가 제안 수신',
      description: '검증된 전문가들의 제안서를 비교하고, 포트폴리오와 리뷰를 확인하세요.',
    },
    {
      icon: Handshake,
      step: '03',
      title: '매칭 & 계약',
      description: '최적의 전문가를 선택하고 에스크로 결제로 안전하게 계약을 진행하세요.',
    },
    {
      icon: Target,
      step: '04',
      title: '프로젝트 완료',
      description: '마일스톤 기반 관리와 품질 보장 시스템으로 성공적인 결과를 얻으세요.',
    },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <MeshBackground />
      <Navbar />

      <main>
        {/* ──────────────────────────
            HERO SECTION
           ────────────────────────── */}
        <section className="relative px-6 pt-32 pb-16">
          {/* Decorative blobs */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -top-32 left-1/4 h-[400px] w-[400px] rounded-full bg-emerald-500/[0.06] blur-[100px]" />
            <div className="absolute top-20 -right-24 h-[350px] w-[350px] rounded-full bg-champagne-400/[0.05] blur-[100px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-4xl text-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
            >
              <Badge variant="emerald" size="lg" dot className="mb-6">
                Project Marketplace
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
              <GradientText variant="premium" as="span">
                프로젝트 마켓플레이스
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
              K-뷰티 브랜드의 프로젝트를 등록하고, 검증된 전문가의 제안을 받아보세요.
              <br className="hidden sm:block" />
              포뮬레이션부터 글로벌 진출까지, 최적의 매칭을 경험하세요.
            </motion.p>

            {/* CTA Button */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={3}
              className="mt-8"
            >
              <Link href="/creator/projects/new">
                <GlassButton
                  variant="primary"
                  size="xl"
                  icon={<Sparkles className="w-5 h-5" />}
                  className="shadow-lg shadow-emerald-600/25"
                >
                  프로젝트 등록하기
                </GlassButton>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={4}
              className="mt-12 mx-auto max-w-xl"
            >
              <GlassCard level="elevated" padding="md">
                <div className="grid grid-cols-3 gap-6 text-center">
                  <div>
                    <p
                      className="text-2xl sm:text-3xl font-bold text-emerald-600"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      128
                    </p>
                    <p
                      className="text-xs sm:text-sm text-cream-500 mt-1"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      활성 프로젝트
                    </p>
                  </div>
                  <div className="border-x border-[var(--border-color)]">
                    <p
                      className="text-2xl sm:text-3xl font-bold text-cream-800 dark:text-cream-200"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      2.3<span className="text-lg">일</span>
                    </p>
                    <p
                      className="text-xs sm:text-sm text-cream-500 mt-1"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      평균 매칭 시간
                    </p>
                  </div>
                  <div>
                    <p
                      className="text-2xl sm:text-3xl font-bold text-champagne-600"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      96<span className="text-lg">%</span>
                    </p>
                    <p
                      className="text-xs sm:text-sm text-cream-500 mt-1"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      성공률
                    </p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </section>

        {/* ──────────────────────────
            SEARCH & FILTERS
           ────────────────────────── */}
        <section className="px-6 pb-4">
          <div className="mx-auto max-w-7xl">
            {/* Search bar */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={5}
              className="mb-6"
            >
              <GlassCard level="elevated" padding="sm" className="flex items-center gap-2">
                <Search className="w-5 h-5 text-cream-500 ml-2 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="프로젝트명, 브랜드, 키워드로 검색..."
                  className="flex-1 h-12 bg-transparent text-cream-900 dark:text-cream-100 placeholder:text-cream-400 text-base focus:outline-none"
                  style={{ fontFamily: 'var(--font-body)' }}
                  aria-label="프로젝트 검색"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="p-2 rounded-lg hover:bg-cream-200/50 dark:hover:bg-dark-700/50 transition-colors"
                    aria-label="검색어 지우기"
                  >
                    <X className="w-4 h-4 text-cream-500" />
                  </button>
                )}
                <GlassButton variant="primary" size="md" className="shrink-0">
                  <Search className="w-4 h-4" />
                </GlassButton>
              </GlassCard>
            </motion.div>

            {/* Category tabs */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={6}
              className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none"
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

            {/* Budget & Sort bar */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={7}
              className="flex items-center justify-between gap-3 pb-2"
            >
              <div className="flex items-center gap-3">
                {/* Budget dropdown */}
                <div className="relative">
                  <button
                    onClick={() => { setIsBudgetOpen(!isBudgetOpen); setIsSortOpen(false); }}
                    className="flex items-center gap-2 px-4 py-2 glass-subtle rounded-xl text-sm font-medium text-cream-700 dark:text-cream-300 hover:bg-[var(--glass-fill-md)] transition-all"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    <DollarSign className="w-4 h-4" />
                    <span>{budgetRanges.find((b) => b.value === activeBudget)?.label}</span>
                    <ChevronDown className={cn('w-3.5 h-3.5 transition-transform', isBudgetOpen && 'rotate-180')} />
                  </button>

                  <AnimatePresence>
                    {isBudgetOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="absolute left-0 top-full mt-2 z-20 w-48"
                      >
                        <GlassCard level="elevated" padding="sm" className="shadow-xl">
                          {budgetRanges.map((range) => (
                            <button
                              key={range.value}
                              onClick={() => {
                                setActiveBudget(range.value);
                                setIsBudgetOpen(false);
                              }}
                              className={cn(
                                'w-full text-left px-3 py-2 rounded-lg text-sm transition-all',
                                activeBudget === range.value
                                  ? 'bg-emerald-500/10 text-emerald-600 font-medium'
                                  : 'text-cream-700 dark:text-cream-300 hover:bg-cream-200/50 dark:hover:bg-dark-700/50'
                              )}
                              style={{ fontFamily: 'var(--font-body)' }}
                            >
                              {range.label}
                            </button>
                          ))}
                        </GlassCard>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Active filter indicator */}
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-rose-600 hover:text-rose-500 bg-rose-50 dark:bg-rose-900/20 hover:bg-rose-100 dark:hover:bg-rose-900/30 transition-all"
                  >
                    <X className="w-3 h-3" />
                    필터 초기화
                  </button>
                )}
              </div>

              {/* Sort dropdown */}
              <div className="relative">
                <button
                  onClick={() => { setIsSortOpen(!isSortOpen); setIsBudgetOpen(false); }}
                  className="flex items-center gap-2 px-4 py-2 glass-subtle rounded-xl text-sm font-medium text-cream-700 dark:text-cream-300 hover:bg-[var(--glass-fill-md)] transition-all"
                  style={{ fontFamily: 'var(--font-body)' }}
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
                            style={{ fontFamily: 'var(--font-body)' }}
                          >
                            {option.label}
                          </button>
                        ))}
                      </GlassCard>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ──────────────────────────
            URGENT PROJECTS
           ────────────────────────── */}
        {urgentProjects.length > 0 && (
          <section className="px-6 pb-12">
            <div className="mx-auto max-w-7xl">
              <AnimatedSection>
                <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-rose-600/15 flex items-center justify-center">
                      <Flame className="w-4 h-4 text-rose-500" />
                    </div>
                    <h2
                      className="text-xl font-bold text-cream-900 dark:text-cream-50"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      긴급 모집 프로젝트
                    </h2>
                  </div>
                  <Badge variant="error" size="sm" dot>
                    마감임박
                  </Badge>
                </motion.div>

                <motion.div
                  variants={staggerContainer}
                  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                  {urgentProjects.map((project, i) => (
                    <UrgentProjectCard key={project.id} project={project} index={i} />
                  ))}
                </motion.div>
              </AnimatedSection>
            </div>
          </section>
        )}

        {/* ──────────────────────────
            PROJECT GRID
           ────────────────────────── */}
        <section className="px-6 pb-16">
          <div className="mx-auto max-w-7xl">
            {/* Results count */}
            <div className="flex items-center justify-between mb-6">
              <p
                className="text-sm text-cream-600 dark:text-cream-400"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                <span className="font-semibold text-cream-800 dark:text-cream-200">
                  {sortedProjects.length}
                </span>
                개의 프로젝트
              </p>
            </div>

            {sortedProjects.length > 0 ? (
              <AnimatedSection>
                <motion.div
                  variants={staggerContainer}
                  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                  {sortedProjects.map((project, i) => (
                    <ProjectCard key={project.id} project={project} index={i} />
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
            {sortedProjects.length > 0 && (
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={8}
                className="mt-12 flex items-center justify-center gap-2"
              >
                <button
                  className="px-4 py-2 rounded-xl glass-subtle text-sm font-medium text-cream-500 cursor-not-allowed opacity-50"
                  disabled
                  aria-label="이전 페이지"
                >
                  이전
                </button>
                {[1, 2, 3, 4, 5].map((page) => (
                  <button
                    key={page}
                    className={cn(
                      'w-10 h-10 rounded-xl text-sm font-medium transition-all',
                      page === 1
                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
                        : 'glass-subtle text-cream-700 dark:text-cream-300 hover:bg-[var(--glass-fill-md)]'
                    )}
                    aria-label={`페이지 ${page}`}
                    aria-current={page === 1 ? 'page' : undefined}
                  >
                    {page}
                  </button>
                ))}
                <button
                  className="px-4 py-2 rounded-xl glass-subtle text-sm font-medium text-cream-700 dark:text-cream-300 hover:bg-[var(--glass-fill-md)] transition-all"
                  aria-label="다음 페이지"
                >
                  다음
                </button>
              </motion.div>
            )}
          </div>
        </section>

        {/* ──────────────────────────
            HOW IT WORKS
           ────────────────────────── */}
        <section className="px-6 pb-24">
          <div className="mx-auto max-w-6xl">
            <AnimatedSection>
              <motion.div variants={fadeUp} className="text-center mb-12">
                <Badge variant="gold" size="lg" className="mb-4">
                  For Brands
                </Badge>
                <h2
                  className="text-2xl sm:text-3xl md:text-4xl font-bold text-cream-900 dark:text-cream-50 mb-4"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  프로젝트 진행 방법
                </h2>
                <p
                  className="text-base text-cream-600 dark:text-cream-400 max-w-xl mx-auto"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  4단계 간단한 프로세스로 최고의 전문가를 만나보세요.
                </p>
              </motion.div>

              <motion.div
                variants={staggerContainer}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {howItWorks.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <motion.div key={step.step} variants={scaleIn} custom={i}>
                      <GlassCard
                        level="card"
                        hoverable
                        padding="lg"
                        className="text-center relative overflow-hidden h-full"
                      >
                        {/* Step number watermark */}
                        <div
                          className="absolute top-3 right-4 text-6xl font-black text-cream-200/40 dark:text-dark-700/40 select-none"
                          style={{ fontFamily: 'var(--font-display)' }}
                          aria-hidden="true"
                        >
                          {step.step}
                        </div>

                        <div className="relative z-10">
                          <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-5">
                            <Icon className="w-7 h-7 text-emerald-600" />
                          </div>
                          <h3
                            className="text-lg font-bold text-cream-900 dark:text-cream-50 mb-2"
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            {step.title}
                          </h3>
                          <p
                            className="text-sm text-cream-600 dark:text-cream-400 leading-relaxed"
                            style={{ fontFamily: 'var(--font-body)' }}
                          >
                            {step.description}
                          </p>
                        </div>

                        {/* Connector line for desktop (only between steps, not after last) */}
                        {i < howItWorks.length - 1 && (
                          <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-cream-300 dark:bg-dark-600" aria-hidden="true" />
                        )}
                      </GlassCard>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatedSection>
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
                  당신의 프로젝트를{' '}
                  <GradientText variant="emerald" as="span">
                    시작하세요
                  </GradientText>
                </h2>
                <p
                  className="text-sm sm:text-base text-cream-600 dark:text-cream-400 mb-6 max-w-lg mx-auto"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  평균 2.3일 이내 전문가 매칭, 96% 프로젝트 성공률.
                  <br className="hidden sm:block" />
                  지금 바로 프로젝트를 등록하고 최적의 전문가를 만나보세요.
                </p>
                <div className="flex items-center justify-center gap-3 flex-wrap">
                  <Link href="/creator/projects/new">
                    <GlassButton
                      variant="primary"
                      size="lg"
                      icon={<Sparkles className="w-4 h-4" />}
                      className="shadow-lg shadow-emerald-600/25"
                    >
                      프로젝트 등록하기
                    </GlassButton>
                  </Link>
                  <Link href="/experts">
                    <GlassButton
                      variant="outline"
                      size="lg"
                      icon={<ArrowRight className="w-4 h-4" />}
                      iconPosition="right"
                    >
                      전문가 둘러보기
                    </GlassButton>
                  </Link>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
