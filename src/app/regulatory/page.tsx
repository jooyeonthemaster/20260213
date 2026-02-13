'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  Globe,
  Shield,
  FileText,
  FlaskConical,
  Tag,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Search,
  Clock,
  DollarSign,
  ChevronRight,
  Zap,
  Building2,
  Check,
  Users,
  Bot,
  ClipboardCheck,
  Send,
  FileCheck,
  ScanEye,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { GlassCard } from '@/components/atoms/glass-card';
import { GlassButton } from '@/components/atoms/glass-button';
import { GradientText } from '@/components/atoms/gradient-text';
import { Badge } from '@/components/atoms/badge';
import { MeshBackground } from '@/components/atoms/mesh-background';
import { Navbar } from '@/components/organisms/navbar';
import { Footer } from '@/components/organisms/footer';

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

type GlowColor = 'emerald' | 'rose' | 'gold';

interface Country {
  name: string;
  flag: string;
  difficulty: string;
  difficultyBadge: 'emerald' | 'warning' | 'error';
  timeline: string;
  cost: string;
  requirements: string[];
  description: string;
  color: GlowColor;
}

const countries: Country[] = [
  {
    name: '미국 (FDA)',
    flag: '\u{1F1FA}\u{1F1F8}',
    difficulty: '높음',
    difficultyBadge: 'warning',
    timeline: '6~12개월',
    cost: '500~2,000만원',
    requirements: ['FDA 등록', 'OTC Drug Facts', '성분 검토', 'GMP 인증'],
    description: 'FDA 화장품 규제. OTC 제품은 Drug Facts 라벨 필수. MoCRA 법률에 따른 시설 등록 및 제품 리스팅 의무화.',
    color: 'emerald',
  },
  {
    name: '유럽연합 (EU)',
    flag: '\u{1F1EA}\u{1F1FA}',
    difficulty: '매우 높음',
    difficultyBadge: 'error',
    timeline: '8~16개월',
    cost: '800~3,000만원',
    requirements: ['CPNP 등록', 'PIF 작성', '안전성 평가', 'RP 지정'],
    description: 'EU 화장품 규정 (EC) No 1223/2009 준수 필요. Responsible Person 지정 및 Product Information File 필수.',
    color: 'rose',
  },
  {
    name: '중국 (NMPA)',
    flag: '\u{1F1E8}\u{1F1F3}',
    difficulty: '매우 높음',
    difficultyBadge: 'error',
    timeline: '12~24개월',
    cost: '1,000~5,000만원',
    requirements: ['NMPA 등록', '위생허가', '동물실험 대체', '라벨링'],
    description: '중국 NMPA 등록. 특수용도 화장품은 별도 허가. 2021년 이후 동물실험 면제 경로 확대.',
    color: 'gold',
  },
  {
    name: '일본 (PMDA)',
    flag: '\u{1F1EF}\u{1F1F5}',
    difficulty: '중간',
    difficultyBadge: 'emerald',
    timeline: '4~8개월',
    cost: '300~1,000만원',
    requirements: ['약사법 준수', '전성분 표시', 'INCI 변환', '수입판매업 등록'],
    description: '일본 약사법 기반 화장품 분류. 의약부외품은 별도 허가 절차. K-뷰티 선호도 높은 시장.',
    color: 'emerald',
  },
  {
    name: '동남아 (ASEAN)',
    flag: '\u{1F1F8}\u{1F1EC}',
    difficulty: '중간',
    difficultyBadge: 'emerald',
    timeline: '3~6개월',
    cost: '200~500만원',
    requirements: ['ASEAN 통일규격', '제품 신고', 'GMP 인증', '라벨링'],
    description: 'ASEAN 화장품 지침(ACD) 기반 통일 규격. 10개국 통합 인허가 가능. K-뷰티 최대 수출 지역.',
    color: 'emerald',
  },
  {
    name: '캐나다 (Health Canada)',
    flag: '\u{1F1E8}\u{1F1E6}',
    difficulty: '중간',
    difficultyBadge: 'emerald',
    timeline: '4~8개월',
    cost: '300~800만원',
    requirements: ['CNF 등록', '성분 검토', '라벨 규정', 'NHP 분류'],
    description: 'Health Canada 화장품/NHP 분류 체계. 미국 FDA와 유사하나 별도 등록 필요.',
    color: 'gold',
  },
  {
    name: '호주 (TGA)',
    flag: '\u{1F1E6}\u{1F1FA}',
    difficulty: '중간',
    difficultyBadge: 'emerald',
    timeline: '3~6개월',
    cost: '200~600만원',
    requirements: ['AICIS 등록', '성분 목록', '라벨링', 'GMP'],
    description: '호주 AICIS 기반 화장품 규제. 비교적 진입 장벽 낮으나 성분 규제 엄격.',
    color: 'emerald',
  },
  {
    name: '중동 (GCC)',
    flag: '\u{1F1E6}\u{1F1EA}',
    difficulty: '높음',
    difficultyBadge: 'warning',
    timeline: '6~12개월',
    cost: '400~1,500만원',
    requirements: ['할랄 인증', 'GSO 표준', '등록', '라벨링(아랍어)'],
    description: 'GCC 표준화기구 기반 화장품 규제. 할랄 인증 필수. 아랍어 라벨 요구.',
    color: 'rose',
  },
];

interface AITool {
  id: string;
  title: string;
  subtitle: string;
  icon: typeof Shield;
  color: GlowColor;
}

const aiTools: AITool[] = [
  {
    id: 'compliance',
    title: '규제 적합성 검토',
    subtitle: '제품 성분 목록 기반 각국 규제 적합성 자동 분석',
    icon: Shield,
    color: 'emerald',
  },
  {
    id: 'documents',
    title: '인허가 문서 자동 생성',
    subtitle: '각국 요구 문서 템플릿 자동 생성 및 검토',
    icon: FileText,
    color: 'gold',
  },
  {
    id: 'safety',
    title: '성분 안전성 스크리닝',
    subtitle: 'EWG 등급 기반 성분 안전성 분석',
    icon: FlaskConical,
    color: 'rose',
  },
  {
    id: 'label',
    title: '라벨 규정 검토',
    subtitle: '각국 라벨 규정 자동 검토 및 교정',
    icon: Tag,
    color: 'emerald',
  },
];

interface ComplianceResult {
  country: string;
  flag: string;
  status: 'pass' | 'fail' | 'warning';
  note: string;
}

const mockComplianceResults: ComplianceResult[] = [
  { country: '미국', flag: '\u{1F1FA}\u{1F1F8}', status: 'pass', note: '모든 성분 FDA 규정 적합' },
  { country: 'EU', flag: '\u{1F1EA}\u{1F1FA}', status: 'warning', note: 'Phenoxyethanol 농도 확인 필요 (1% 이하)' },
  { country: '중국', flag: '\u{1F1E8}\u{1F1F3}', status: 'fail', note: 'Retinol 농도 초과 (0.5% 기준)' },
  { country: '일본', flag: '\u{1F1EF}\u{1F1F5}', status: 'pass', note: '약사법 기준 적합' },
  { country: 'ASEAN', flag: '\u{1F1F8}\u{1F1EC}', status: 'pass', note: 'ACD 기준 적합' },
];

interface DocumentType {
  name: string;
  region: string;
  pages: number;
  status: 'ready' | 'generating';
}

const mockDocuments: DocumentType[] = [
  { name: 'Product Information File (PIF)', region: 'EU', pages: 45, status: 'ready' },
  { name: 'CPNP 등록 신고서', region: 'EU', pages: 12, status: 'ready' },
  { name: 'FDA Facility Registration', region: 'US', pages: 8, status: 'ready' },
  { name: 'NMPA 특수용도 화장품 신청서', region: 'CN', pages: 32, status: 'generating' },
  { name: '안전성 평가 보고서', region: 'Global', pages: 28, status: 'ready' },
];

interface SafetyIngredient {
  name: string;
  inci: string;
  ewg: number;
  status: 'safe' | 'moderate' | 'hazard';
}

const mockIngredients: SafetyIngredient[] = [
  { name: '나이아신아마이드', inci: 'Niacinamide', ewg: 1, status: 'safe' },
  { name: '히알루론산', inci: 'Sodium Hyaluronate', ewg: 1, status: 'safe' },
  { name: '알파알부틴', inci: 'Alpha-Arbutin', ewg: 1, status: 'safe' },
  { name: '페녹시에탄올', inci: 'Phenoxyethanol', ewg: 4, status: 'moderate' },
  { name: '레티놀', inci: 'Retinol', ewg: 5, status: 'moderate' },
  { name: '향료', inci: 'Fragrance', ewg: 8, status: 'hazard' },
];

interface LabelIssue {
  field: string;
  country: string;
  issue: string;
  severity: 'error' | 'warning' | 'info';
}

const mockLabelIssues: LabelIssue[] = [
  { field: '전성분 표시', country: 'EU', issue: 'INCI 명칭 순서 오류 - 함량 순 재배열 필요', severity: 'error' },
  { field: '용량 표시', country: '미국', issue: 'fl oz 병기 필요 (현재 mL만 표시)', severity: 'warning' },
  { field: '제조국 표시', country: '중국', issue: '"Made in Korea" 중국어 번체 표기 필요', severity: 'error' },
  { field: '사용기한', country: '일본', issue: 'PAO 기호 외 일본어 사용기한 표기 추가 권장', severity: 'info' },
  { field: '할랄 마크', country: 'GCC', issue: '할랄 인증 마크 미표시 - 필수 항목', severity: 'error' },
];

interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: typeof FileText;
}

const processSteps: ProcessStep[] = [
  { step: 1, title: '제품 정보 입력', description: '성분 목록, 제형, 용량 등 제품 기본 정보를 입력합니다.', icon: ClipboardCheck },
  { step: 2, title: 'AI 규제 분석', description: 'AI가 40개국 이상의 규제 데이터베이스와 대조 분석합니다.', icon: Bot },
  { step: 3, title: '문서 자동 생성', description: '각국 요구 서류를 자동으로 생성하고 포맷팅합니다.', icon: FileCheck },
  { step: 4, title: '전문가 검토', description: '인허가 전문가가 AI 결과를 최종 검토하고 보완합니다.', icon: ScanEye },
  { step: 5, title: '인허가 신청', description: '각국 규제 기관에 인허가 서류를 제출합니다.', icon: Send },
];

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  icon: typeof Sparkles;
  gradient: string;
  glow: 'none' | GlowColor;
  features: string[];
  cta: string;
  ctaVariant: 'outline' | 'primary' | 'gold';
  popular: boolean;
}

const pricingPlans: PricingPlan[] = [
  {
    name: 'Basic',
    price: '무료',
    period: '',
    description: '규제 환경을 탐색 중인 브랜드',
    icon: Sparkles,
    gradient: 'from-cream-400 to-cream-500',
    glow: 'none',
    features: ['AI 규제 검토 1회/월', '기본 성분 분석', '국가별 규제 가이드', '커뮤니티 접근'],
    cta: '무료로 시작',
    ctaVariant: 'outline',
    popular: false,
  },
  {
    name: 'Professional',
    price: '49만원',
    period: '/월',
    description: '본격적인 글로벌 진출을 준비하는 브랜드',
    icon: Zap,
    gradient: 'from-emerald-500 to-emerald-600',
    glow: 'emerald',
    features: [
      '무제한 규제 검토',
      '문서 자동 생성 (월 10건)',
      '성분 안전성 스크리닝',
      '라벨 규정 검토',
      '전문가 상담 월 2회',
      '이메일/슬랙 알림',
    ],
    cta: '프로 시작하기',
    ctaVariant: 'primary',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: '별도 협의',
    period: '',
    description: '대규모 포트폴리오를 운영하는 기업',
    icon: Building2,
    gradient: 'from-champagne-500 to-champagne-600',
    glow: 'gold',
    features: [
      'Professional의 모든 기능',
      '전담 인허가 매니저',
      '인허가 대행 서비스',
      'API 연동',
      '맞춤 규제 보고서',
      'SLA 보장',
      'SSO 지원',
    ],
    cta: '문의하기',
    ctaVariant: 'gold',
    popular: false,
  },
];

/* ------------------------------------------------------------------ */
/*  ANIMATIONS                                                         */
/* ------------------------------------------------------------------ */

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

/* ------------------------------------------------------------------ */
/*  SECTION WRAPPERS                                                   */
/* ------------------------------------------------------------------ */

function AnimatedSection({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={fadeUp}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/* ------------------------------------------------------------------ */
/*  SUB-COMPONENTS                                                     */
/* ------------------------------------------------------------------ */

function StatusIcon({ status }: { status: 'pass' | 'fail' | 'warning' }) {
  if (status === 'pass') return <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />;
  if (status === 'fail') return <XCircle className="w-5 h-5 text-red-500 shrink-0" />;
  return <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0" />;
}

function EWGBadge({ score }: { score: number }) {
  const color = score <= 2 ? 'bg-emerald-500' : score <= 6 ? 'bg-yellow-500' : 'bg-red-500';
  return (
    <span className={cn('inline-flex items-center justify-center w-7 h-7 rounded-full text-white text-xs font-bold', color)}>
      {score}
    </span>
  );
}

function SeverityDot({ severity }: { severity: 'error' | 'warning' | 'info' }) {
  const colors = { error: 'bg-red-500', warning: 'bg-yellow-500', info: 'bg-blue-400' };
  return <span className={cn('w-2 h-2 rounded-full shrink-0 mt-1.5', colors[severity])} />;
}

/* ------------------------------------------------------------------ */
/*  TOOL PANEL RENDERERS                                               */
/* ------------------------------------------------------------------ */

function CompliancePanel() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="ingredients-input" className="block text-sm font-medium text-cream-700 dark:text-cream-300 mb-2">
          성분 목록 입력
        </label>
        <textarea
          id="ingredients-input"
          rows={3}
          className="w-full rounded-xl glass-subtle px-4 py-3 text-sm text-cream-900 dark:text-cream-100 placeholder-cream-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 resize-none"
          placeholder="Water, Niacinamide, Sodium Hyaluronate, Alpha-Arbutin, Phenoxyethanol, Retinol, Fragrance..."
          defaultValue="Water, Niacinamide, Sodium Hyaluronate, Alpha-Arbutin, Phenoxyethanol, Retinol, Fragrance"
          aria-label="성분 목록"
        />
      </div>
      {!submitted ? (
        <GlassButton variant="primary" size="md" icon={<Search className="w-4 h-4" />} onClick={() => setSubmitted(true)}>
          규제 적합성 분석
        </GlassButton>
      ) : (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-2.5">
          {mockComplianceResults.map((r) => (
            <div key={r.country} className="flex items-start gap-3 glass-subtle rounded-xl px-4 py-3">
              <StatusIcon status={r.status} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-lg" role="img" aria-label={r.country}>{r.flag}</span>
                  <span className="text-sm font-semibold text-cream-900 dark:text-cream-100">{r.country}</span>
                  <Badge
                    variant={r.status === 'pass' ? 'emerald' : r.status === 'fail' ? 'error' : 'warning'}
                    size="sm"
                  >
                    {r.status === 'pass' ? '적합' : r.status === 'fail' ? '부적합' : '주의'}
                  </Badge>
                </div>
                <p className="text-xs text-cream-500 mt-0.5">{r.note}</p>
              </div>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
}

function DocumentsPanel() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-1">
        <Badge variant="gold" size="sm">5개 문서</Badge>
        <span className="text-xs text-cream-500">자동 생성 완료</span>
      </div>
      {mockDocuments.map((doc) => (
        <div key={doc.name} className="flex items-center gap-3 glass-subtle rounded-xl px-4 py-3 group">
          <div className="w-9 h-9 rounded-lg bg-champagne-100 dark:bg-champagne-900/30 flex items-center justify-center shrink-0">
            <FileText className="w-4 h-4 text-champagne-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-cream-900 dark:text-cream-100 truncate">{doc.name}</p>
            <p className="text-xs text-cream-500">{doc.region} &middot; {doc.pages}p</p>
          </div>
          {doc.status === 'ready' ? (
            <Badge variant="emerald" size="sm">완료</Badge>
          ) : (
            <Badge variant="warning" size="sm" dot>생성 중</Badge>
          )}
        </div>
      ))}
    </div>
  );
}

function SafetyPanel() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xs text-cream-500">EWG 기준 안전성 등급 (1~10, 낮을수록 안전)</span>
      </div>
      {mockIngredients.map((ing) => (
        <div key={ing.inci} className="flex items-center gap-3 glass-subtle rounded-xl px-4 py-3">
          <EWGBadge score={ing.ewg} />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-cream-900 dark:text-cream-100">{ing.name}</p>
            <p className="text-xs text-cream-400 font-mono">{ing.inci}</p>
          </div>
          <Badge
            variant={ing.status === 'safe' ? 'emerald' : ing.status === 'moderate' ? 'warning' : 'error'}
            size="sm"
          >
            {ing.status === 'safe' ? '안전' : ing.status === 'moderate' ? '주의' : '위험'}
          </Badge>
        </div>
      ))}
    </div>
  );
}

function LabelPanel() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-1">
        <Badge variant="error" size="sm">3개 오류</Badge>
        <Badge variant="warning" size="sm">1개 경고</Badge>
        <Badge variant="info" size="sm">1개 권장</Badge>
      </div>
      {mockLabelIssues.map((issue, idx) => (
        <div key={idx} className="flex items-start gap-3 glass-subtle rounded-xl px-4 py-3">
          <SeverityDot severity={issue.severity} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-sm font-semibold text-cream-900 dark:text-cream-100">{issue.field}</span>
              <Badge variant="default" size="sm">{issue.country}</Badge>
            </div>
            <p className="text-xs text-cream-500">{issue.issue}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  MAIN PAGE                                                          */
/* ------------------------------------------------------------------ */

export default function RegulatoryPage() {
  const [selectedCountry, setSelectedCountry] = useState<number>(0);
  const [activeTool, setActiveTool] = useState<string>('compliance');

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <MeshBackground withGold />

      <main className="flex-1 pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div variants={container} initial="hidden" animate="show">
            {/* ====================================================== */}
            {/*  1. HERO SECTION                                        */}
            {/* ====================================================== */}
            <motion.div variants={item} className="text-center mb-24">
              <Badge variant="gold" size="lg" className="mb-6">
                Global Regulatory
              </Badge>

              <h1
                className="text-4xl md:text-6xl font-bold text-cream-900 dark:text-cream-100 mb-6 leading-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <GradientText variant="premium" as="span">글로벌 인허가</GradientText>
              </h1>

              <p className="text-lg md:text-xl text-cream-600 dark:text-cream-400 max-w-3xl mx-auto leading-relaxed mb-12">
                AI 기반 글로벌 화장품 규제 검토 및 인허가 문서 자동 생성.
                <br className="hidden md:block" />
                40개국 이상의 규제 데이터베이스를 실시간으로 분석하여 최적의 인허가 경로를 제시합니다.
              </p>

              {/* Hero Stats */}
              <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
                {[
                  { value: '40+', label: '대상국', icon: Globe },
                  { value: '98%', label: '정확도', icon: Shield },
                  { value: '2,500+', label: '처리 건수', icon: FileText },
                ].map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <GlassCard key={stat.label} level="card" padding="md" className="text-center">
                      <Icon className="w-5 h-5 text-champagne-500 mx-auto mb-2" />
                      <p className="text-2xl md:text-3xl font-bold text-cream-900 dark:text-cream-100">{stat.value}</p>
                      <p className="text-sm text-cream-500 mt-0.5">{stat.label}</p>
                    </GlassCard>
                  );
                })}
              </div>
            </motion.div>

            {/* ====================================================== */}
            {/*  2. COUNTRY REGULATION CARDS                            */}
            {/* ====================================================== */}
            <AnimatedSection className="mb-28">
              <div className="text-center mb-12">
                <h2
                  className="text-2xl md:text-3xl font-bold text-cream-900 dark:text-cream-100 mb-3"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  주요 수출국 규제 현황
                </h2>
                <p className="text-cream-600 dark:text-cream-400 max-w-xl mx-auto">
                  각 국가의 화장품 인허가 요건, 예상 소요 기간, 비용을 한눈에 비교하세요.
                </p>
              </div>

              {/* Country Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {countries.map((c, idx) => (
                  <GlassCard
                    key={c.name}
                    level={selectedCountry === idx ? 'elevated' : 'card'}
                    glow={selectedCountry === idx ? c.color : 'none'}
                    padding="md"
                    hoverable
                    className={cn(
                      'cursor-pointer transition-all duration-300',
                      selectedCountry === idx && 'ring-2 ring-emerald-500/30'
                    )}
                    onClick={() => setSelectedCountry(idx)}
                    role="button"
                    tabIndex={0}
                    aria-pressed={selectedCountry === idx}
                    aria-label={`${c.name} 규제 정보 보기`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedCountry(idx);
                      }
                    }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl" role="img" aria-label={c.name}>{c.flag}</span>
                      <div>
                        <h3 className="text-sm font-bold text-cream-900 dark:text-cream-100">{c.name}</h3>
                        <Badge variant={c.difficultyBadge} size="sm">{c.difficulty}</Badge>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs text-cream-600 dark:text-cream-400">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-cream-400" />
                        <span>{c.timeline}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <DollarSign className="w-3.5 h-3.5 text-cream-400" />
                        <span>{c.cost}</span>
                      </div>
                    </div>
                  </GlassCard>
                ))}
              </div>

              {/* Selected Country Detail */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCountry}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                >
                  <GlassCard level="prominent" glow={countries[selectedCountry].color} padding="lg">
                    <div className="flex flex-col md:flex-row gap-8">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="text-4xl" role="img" aria-label={countries[selectedCountry].name}>
                            {countries[selectedCountry].flag}
                          </span>
                          <div>
                            <h3 className="text-xl font-bold text-cream-900 dark:text-cream-100">
                              {countries[selectedCountry].name}
                            </h3>
                            <Badge variant={countries[selectedCountry].difficultyBadge} size="md">
                              난이도: {countries[selectedCountry].difficulty}
                            </Badge>
                          </div>
                        </div>
                        <p className="text-sm text-cream-600 dark:text-cream-400 leading-relaxed mb-4">
                          {countries[selectedCountry].description}
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="glass-subtle rounded-xl px-4 py-3">
                            <p className="text-xs text-cream-500 mb-0.5">예상 기간</p>
                            <p className="text-sm font-semibold text-cream-900 dark:text-cream-100">
                              {countries[selectedCountry].timeline}
                            </p>
                          </div>
                          <div className="glass-subtle rounded-xl px-4 py-3">
                            <p className="text-xs text-cream-500 mb-0.5">예상 비용</p>
                            <p className="text-sm font-semibold text-cream-900 dark:text-cream-100">
                              {countries[selectedCountry].cost}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="md:w-72 shrink-0">
                        <h4 className="text-sm font-semibold text-cream-900 dark:text-cream-100 mb-3">필수 요구 사항</h4>
                        <ul className="space-y-2">
                          {countries[selectedCountry].requirements.map((req) => (
                            <li key={req} className="flex items-center gap-2 text-sm">
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                              <span className="text-cream-700 dark:text-cream-300">{req}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-5">
                          <GlassButton variant="primary" size="md" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right" className="w-full">
                            인허가 시작하기
                          </GlassButton>
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              </AnimatePresence>
            </AnimatedSection>

            {/* ====================================================== */}
            {/*  3. AI DOCUMENT GENERATION TOOLS                        */}
            {/* ====================================================== */}
            <AnimatedSection className="mb-28">
              <div className="text-center mb-12">
                <Badge variant="emerald" size="md" className="mb-4">AI-Powered</Badge>
                <h2
                  className="text-2xl md:text-3xl font-bold text-cream-900 dark:text-cream-100 mb-3"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  AI 인허가 도구
                </h2>
                <p className="text-cream-600 dark:text-cream-400 max-w-xl mx-auto">
                  4가지 AI 도구로 인허가 프로세스를 자동화하고 시간과 비용을 절감하세요.
                </p>
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                {/* Tool Selector Sidebar */}
                <div className="lg:col-span-4 flex flex-row lg:flex-col gap-3">
                  {aiTools.map((tool) => {
                    const Icon = tool.icon;
                    const isActive = activeTool === tool.id;
                    return (
                      <button
                        key={tool.id}
                        onClick={() => setActiveTool(tool.id)}
                        className={cn(
                          'flex items-start gap-3 rounded-2xl px-4 py-4 text-left transition-all duration-300 flex-1 lg:flex-none',
                          isActive
                            ? 'glass-elevated ring-2 ring-emerald-500/30 shadow-lg'
                            : 'glass-subtle hover:bg-cream-100/50 dark:hover:bg-dark-700/50'
                        )}
                        aria-pressed={isActive}
                      >
                        <div
                          className={cn(
                            'w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors',
                            isActive
                              ? tool.color === 'emerald'
                                ? 'bg-emerald-600 text-white'
                                : tool.color === 'gold'
                                  ? 'bg-champagne-600 text-white'
                                  : 'bg-rose-600 text-white'
                              : 'bg-cream-200 dark:bg-dark-700 text-cream-500'
                          )}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="hidden sm:block min-w-0">
                          <p
                            className={cn(
                              'text-sm font-semibold truncate',
                              isActive ? 'text-cream-900 dark:text-cream-100' : 'text-cream-600 dark:text-cream-400'
                            )}
                          >
                            {tool.title}
                          </p>
                          <p className="text-xs text-cream-500 mt-0.5 line-clamp-2">{tool.subtitle}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Tool Content Panel */}
                <div className="lg:col-span-8">
                  <GlassCard level="elevated" padding="lg" glow={aiTools.find((t) => t.id === activeTool)?.color}>
                    <div className="flex items-center gap-3 mb-6">
                      {(() => {
                        const tool = aiTools.find((t) => t.id === activeTool);
                        const Icon = tool?.icon ?? Shield;
                        return (
                          <>
                            <div
                              className={cn(
                                'w-10 h-10 rounded-xl flex items-center justify-center',
                                tool?.color === 'emerald'
                                  ? 'bg-emerald-100 dark:bg-emerald-900/30'
                                  : tool?.color === 'gold'
                                    ? 'bg-champagne-100 dark:bg-champagne-900/30'
                                    : 'bg-rose-100 dark:bg-rose-900/30'
                              )}
                            >
                              <Icon
                                className={cn(
                                  'w-5 h-5',
                                  tool?.color === 'emerald'
                                    ? 'text-emerald-600'
                                    : tool?.color === 'gold'
                                      ? 'text-champagne-600'
                                      : 'text-rose-600'
                                )}
                              />
                            </div>
                            <div>
                              <h3 className="text-lg font-bold text-cream-900 dark:text-cream-100">{tool?.title}</h3>
                              <p className="text-xs text-cream-500">{tool?.subtitle}</p>
                            </div>
                          </>
                        );
                      })()}
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTool}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.25 }}
                      >
                        {activeTool === 'compliance' && <CompliancePanel />}
                        {activeTool === 'documents' && <DocumentsPanel />}
                        {activeTool === 'safety' && <SafetyPanel />}
                        {activeTool === 'label' && <LabelPanel />}
                      </motion.div>
                    </AnimatePresence>
                  </GlassCard>
                </div>
              </div>
            </AnimatedSection>

            {/* ====================================================== */}
            {/*  4. PROCESS TIMELINE                                    */}
            {/* ====================================================== */}
            <AnimatedSection className="mb-28">
              <div className="text-center mb-12">
                <h2
                  className="text-2xl md:text-3xl font-bold text-cream-900 dark:text-cream-100 mb-3"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  인허가 프로세스
                </h2>
                <p className="text-cream-600 dark:text-cream-400 max-w-xl mx-auto">
                  5단계 자동화 프로세스로 인허가 소요 시간을 최대 60% 단축합니다.
                </p>
              </div>

              <div className="relative">
                {/* Connecting Line */}
                <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-cream-300 dark:bg-dark-600 -translate-y-1/2" aria-hidden="true" />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                  {processSteps.map((step, idx) => {
                    const Icon = step.icon;
                    return (
                      <motion.div
                        key={step.step}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.12, duration: 0.5 }}
                      >
                        <GlassCard level="card" padding="md" hoverable className="text-center relative">
                          {/* Step Number */}
                          <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center mx-auto mb-4 text-white text-sm font-bold relative z-10">
                            {step.step}
                          </div>
                          <div className="w-11 h-11 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-3">
                            <Icon className="w-5 h-5 text-emerald-600" />
                          </div>
                          <h3 className="text-sm font-bold text-cream-900 dark:text-cream-100 mb-1.5">{step.title}</h3>
                          <p className="text-xs text-cream-500 leading-relaxed">{step.description}</p>

                          {/* Arrow for large screens */}
                          {idx < processSteps.length - 1 && (
                            <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20" aria-hidden="true">
                              <ChevronRight className="w-5 h-5 text-cream-400 dark:text-dark-500" />
                            </div>
                          )}
                        </GlassCard>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </AnimatedSection>

            {/* ====================================================== */}
            {/*  5. PRICING                                             */}
            {/* ====================================================== */}
            <AnimatedSection className="mb-28">
              <div className="text-center mb-12">
                <Badge variant="gold" size="md" className="mb-4">Pricing</Badge>
                <h2
                  className="text-2xl md:text-3xl font-bold text-cream-900 dark:text-cream-100 mb-3"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  인허가 서비스 요금
                </h2>
                <p className="text-cream-600 dark:text-cream-400 max-w-xl mx-auto">
                  브랜드의 규모와 니즈에 맞는 플랜을 선택하세요.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {pricingPlans.map((plan) => {
                  const Icon = plan.icon;
                  return (
                    <GlassCard
                      key={plan.name}
                      level={plan.popular ? 'prominent' : 'card'}
                      glow={plan.glow}
                      padding="lg"
                      className={cn(
                        'relative flex flex-col',
                        plan.popular && 'ring-2 ring-emerald-500/50 scale-[1.02]'
                      )}
                    >
                      {plan.popular && (
                        <Badge variant="emerald" size="sm" className="absolute -top-2.5 left-1/2 -translate-x-1/2">
                          추천
                        </Badge>
                      )}
                      <div className={cn('w-12 h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-4', plan.gradient)}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-sm font-medium text-cream-500 uppercase tracking-wider">{plan.name}</h3>
                      <div className="mt-2 mb-1">
                        <span className="text-3xl font-bold text-cream-900 dark:text-cream-100">{plan.price}</span>
                        {plan.period && <span className="text-sm text-cream-500 ml-1">{plan.period}</span>}
                      </div>
                      <p className="text-sm text-cream-600 mb-6">{plan.description}</p>

                      <ul className="space-y-2.5 mb-8 flex-1">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2 text-sm">
                            <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span className="text-cream-700 dark:text-cream-300">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <GlassButton variant={plan.ctaVariant} size="lg" className="w-full">
                        {plan.cta}
                      </GlassButton>
                    </GlassCard>
                  );
                })}
              </div>
            </AnimatedSection>

            {/* ====================================================== */}
            {/*  6. CTA                                                 */}
            {/* ====================================================== */}
            <AnimatedSection>
              <GlassCard level="prominent" glow="gold" padding="xl" className="text-center">
                <div className="max-w-2xl mx-auto">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-champagne-500 to-emerald-500 flex items-center justify-center mx-auto mb-6">
                    <Globe className="w-8 h-8 text-white" />
                  </div>
                  <h2
                    className="text-2xl md:text-4xl font-bold text-cream-900 dark:text-cream-100 mb-4"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    지금 바로{' '}
                    <GradientText variant="premium" as="span">글로벌 인허가</GradientText>를
                    <br />
                    시작하세요
                  </h2>
                  <p className="text-cream-600 dark:text-cream-400 leading-relaxed mb-8">
                    AI가 40개국 이상의 규제를 실시간으로 분석하고, 인허가 문서를 자동 생성합니다.
                    <br className="hidden sm:block" />
                    K-뷰티의 글로벌 성공, 클로버클럽이 함께합니다.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <GlassButton variant="primary" size="xl" icon={<ArrowRight className="w-5 h-5" />} iconPosition="right">
                      무료로 시작하기
                    </GlassButton>
                    <GlassButton variant="outline" size="xl" icon={<Users className="w-5 h-5" />} iconPosition="left">
                      전문가 상담 요청
                    </GlassButton>
                  </div>
                </div>
              </GlassCard>
            </AnimatedSection>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
