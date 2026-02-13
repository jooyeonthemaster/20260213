'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, ArrowLeft, ChevronDown, ChevronUp,
  CheckCircle2, AlertTriangle, XCircle, Loader2,
  FileCheck, Globe, Sparkles, Info,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { GlassCard } from '@/components/atoms/glass-card';
import { GlassButton } from '@/components/atoms/glass-button';
import { GlassInput } from '@/components/atoms/glass-input';
import { GradientText } from '@/components/atoms/gradient-text';
import { Badge } from '@/components/atoms/badge';
import { ROUTES } from '@/lib/constants/routes';

type AnalysisStatus = 'idle' | 'analyzing' | 'done';

interface CountryResult {
  country: string;
  countryCode: string;
  status: 'compliant' | 'non_compliant' | 'review_needed';
  issues: {
    severity: 'high' | 'medium' | 'low';
    title: string;
    description: string;
    regulation: string;
  }[];
  recommendations: string[];
}

interface AnalysisResult {
  overallStatus: 'compliant' | 'non_compliant' | 'review_needed';
  score: number;
  countries: CountryResult[];
  analyzedAt: string;
}

const targetCountries = [
  { code: 'KR', label: '한국 (MFDS)', flag: '🇰🇷' },
  { code: 'US', label: '미국 (FDA)', flag: '🇺🇸' },
  { code: 'EU', label: 'EU (EC)', flag: '🇪🇺' },
  { code: 'CN', label: '중국 (NMPA)', flag: '🇨🇳' },
  { code: 'JP', label: '일본 (PMDA)', flag: '🇯🇵' },
];

const productCategories = [
  '스킨케어 - 세럼/에센스',
  '스킨케어 - 크림/로션',
  '스킨케어 - 클렌저',
  '메이크업 - 립',
  '메이크업 - 아이',
  '메이크업 - 페이스',
  '헤어케어',
  '바디케어',
  '선케어',
];

const mockResults: AnalysisResult = {
  overallStatus: 'review_needed',
  score: 78,
  analyzedAt: '2026-02-13 14:32',
  countries: [
    {
      country: '한국 (MFDS)',
      countryCode: 'KR',
      status: 'compliant',
      issues: [],
      recommendations: [
        '기능성 화장품 심사를 위해 인체적용시험 자료를 준비하세요.',
        '전성분 표시 순서가 MFDS 기준에 부합합니다.',
      ],
    },
    {
      country: '미국 (FDA)',
      countryCode: 'US',
      status: 'review_needed',
      issues: [
        {
          severity: 'medium',
          title: '라벨링 문구 검토 필요',
          description: '"주름 개선" 클레임이 FDA 기준으로 drug claim에 해당할 수 있습니다.',
          regulation: 'FD&C Act Section 201(g)(1)',
        },
        {
          severity: 'low',
          title: 'SPF 표시 형식',
          description: 'Broad Spectrum SPF 표시 형식이 FDA OTC Monograph와 일부 상이합니다.',
          regulation: 'FDA 21 CFR 201.327',
        },
      ],
      recommendations: [
        '"주름 개선" 대신 "Helps reduce the appearance of fine lines"로 변경을 권장합니다.',
        'SPF 표시를 "Broad Spectrum SPF 50+" 형식으로 수정하세요.',
      ],
    },
    {
      country: 'EU (EC)',
      countryCode: 'EU',
      status: 'compliant',
      issues: [
        {
          severity: 'low',
          title: 'CPNP 등록 확인',
          description: 'EU 시장 출시 전 Cosmetic Products Notification Portal 등록이 필요합니다.',
          regulation: 'EC No 1223/2009 Article 13',
        },
      ],
      recommendations: [
        'Responsible Person (RP)를 EU 내에 지정하세요.',
        'Product Information File (PIF) 준비를 시작하세요.',
      ],
    },
    {
      country: '중국 (NMPA)',
      countryCode: 'CN',
      status: 'non_compliant',
      issues: [
        {
          severity: 'high',
          title: '동물실험 대체시험 자료 필요',
          description: '중국 일반 화장품 등록 시 대체시험 자료 또는 중국 내 지정 기관 시험 보고서가 필요합니다.',
          regulation: 'NMPA 화장품 등록 관리 방법 제24조',
        },
        {
          severity: 'high',
          title: '중문 라벨 미비',
          description: '중국어 전성분 표시 및 중문 라벨이 필수입니다.',
          regulation: 'GB 5296.3-2008',
        },
        {
          severity: 'medium',
          title: '성분 등록 확인',
          description: 'Niacinamide 10% 함량이 중국 기준으로 별도 안전성 평가가 필요할 수 있습니다.',
          regulation: 'NMPA 화장품 안전성 기술 규범',
        },
      ],
      recommendations: [
        '비동물시험 대체 자료를 ISO 17025 인증 기관에서 발급받으세요.',
        '중문 라벨 전문 번역 서비스를 이용하세요 (AI 번역 도구 활용 가능).',
        'NMPA 등록 대행사와 사전 상담을 권장합니다.',
      ],
    },
    {
      country: '일본 (PMDA)',
      countryCode: 'JP',
      status: 'compliant',
      issues: [],
      recommendations: [
        '일본 화장품 기준에 부합합니다.',
        '일본어 전성분 표시를 INCI에서 일본 화장품 원료 기준으로 변환하세요.',
      ],
    },
  ],
};

const statusConfig = {
  compliant: {
    label: '적합',
    icon: CheckCircle2,
    color: 'text-emerald-600',
    bg: 'bg-emerald-100 dark:bg-emerald-900/30',
    badge: 'emerald' as const,
  },
  non_compliant: {
    label: '부적합',
    icon: XCircle,
    color: 'text-red-600',
    bg: 'bg-red-100 dark:bg-red-900/30',
    badge: 'error' as const,
  },
  review_needed: {
    label: '검토 필요',
    icon: AlertTriangle,
    color: 'text-yellow-600',
    bg: 'bg-yellow-100 dark:bg-yellow-900/30',
    badge: 'warning' as const,
  },
};

const severityConfig = {
  high: { label: '높음', color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20', border: 'border-red-200 dark:border-red-800/40' },
  medium: { label: '보통', color: 'text-yellow-600', bg: 'bg-yellow-50 dark:bg-yellow-900/20', border: 'border-yellow-200 dark:border-yellow-800/40' },
  low: { label: '낮음', color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20', border: 'border-blue-200 dark:border-blue-800/40' },
};

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function CompliancePage() {
  const [productName, setProductName] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [selectedCountries, setSelectedCountries] = useState<string[]>(['KR', 'US']);
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState<AnalysisStatus>('idle');
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [expandedCountry, setExpandedCountry] = useState<string | null>(null);

  const toggleCountry = (code: string) => {
    setSelectedCountries((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const handleAnalyze = () => {
    if (!productName || !ingredients || selectedCountries.length === 0) return;
    setStatus('analyzing');
    setResults(null);
    setTimeout(() => {
      const filtered = {
        ...mockResults,
        countries: mockResults.countries.filter((c) =>
          selectedCountries.includes(c.countryCode)
        ),
      };
      setResults(filtered);
      setStatus('done');
      if (filtered.countries.length > 0) {
        setExpandedCountry(filtered.countries[0].countryCode);
      }
    }, 2800);
  };

  const overallStatusInfo = results ? statusConfig[results.overallStatus] : null;

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">
      {/* Header */}
      <motion.div variants={item}>
        <Link
          href={ROUTES.CREATOR.AI_TOOLS}
          className="inline-flex items-center gap-1.5 text-sm text-cream-500 hover:text-cream-700 dark:hover:text-cream-300 mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          AI 도구
        </Link>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <h1
            className="text-2xl font-bold text-cream-900 dark:text-cream-100"
            style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem' }}
          >
            규제 <GradientText variant="emerald">컴플라이언스</GradientText> 체커
          </h1>
        </div>
        <p className="text-cream-600 dark:text-cream-400">
          AI가 대상 국가의 화장품 규제를 분석하고 적합 여부를 판단합니다
        </p>
      </motion.div>

      {/* Input Form */}
      <motion.div variants={item}>
        <GlassCard level="card" padding="lg">
          <div className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <GlassInput
                label="제품명"
                placeholder="예: 비건 히알루론 세럼"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
              />
              <div className="flex flex-col gap-1.5">
                <label
                  className="text-sm font-medium text-cream-800 dark:text-cream-200 tracking-wide uppercase"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', letterSpacing: '0.06em' }}
                >
                  제품 카테고리
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={cn(
                    'w-full h-11 rounded-xl px-4 text-sm',
                    'glass-subtle',
                    'text-cream-900 dark:text-cream-100',
                    'focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500/50',
                    'transition-all duration-200',
                    !category && 'text-cream-500',
                  )}
                >
                  <option value="">카테고리 선택</option>
                  {productCategories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                className="text-sm font-medium text-cream-800 dark:text-cream-200 tracking-wide uppercase"
                style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', letterSpacing: '0.06em' }}
              >
                성분 목록 (INCI)
              </label>
              <textarea
                value={ingredients}
                onChange={(e) => setIngredients(e.target.value)}
                placeholder="예: Aqua, Niacinamide, Glycerin, Hyaluronic Acid, Panthenol, Centella Asiatica Extract..."
                rows={4}
                className={cn(
                  'w-full rounded-xl px-4 py-3 text-sm resize-none',
                  'glass-subtle',
                  'text-cream-900 dark:text-cream-100',
                  'placeholder:text-cream-500 dark:placeholder:text-cream-600',
                  'focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500/50',
                  'transition-all duration-200',
                )}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                className="text-sm font-medium text-cream-800 dark:text-cream-200 tracking-wide uppercase"
                style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', letterSpacing: '0.06em' }}
              >
                대상 국가
              </label>
              <div className="flex flex-wrap gap-2">
                {targetCountries.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => toggleCountry(c.code)}
                    className={cn(
                      'inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                      'border',
                      selectedCountries.includes(c.code)
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300 dark:border-emerald-600'
                        : 'border-cream-300 dark:border-dark-600 text-cream-600 dark:text-cream-400 hover:border-cream-400 dark:hover:border-dark-500',
                    )}
                  >
                    <span>{c.flag}</span>
                    <span>{c.label}</span>
                    {selectedCountries.includes(c.code) && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2 text-xs text-cream-500">
                <Info className="w-3.5 h-3.5" />
                <span>분석에 약 15-30초가 소요됩니다 (AI 크레딧 5 소모)</span>
              </div>
              <GlassButton
                variant="primary"
                size="lg"
                onClick={handleAnalyze}
                loading={status === 'analyzing'}
                disabled={!productName || !ingredients || selectedCountries.length === 0}
                icon={status === 'analyzing' ? undefined : <Sparkles className="w-4 h-4" />}
              >
                {status === 'analyzing' ? '분석 중...' : '분석 시작'}
              </GlassButton>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Loading State */}
      <AnimatePresence>
        {status === 'analyzing' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <GlassCard level="card" padding="lg" className="text-center">
              <Loader2 className="w-10 h-10 text-emerald-500 mx-auto mb-4 animate-spin" />
              <p className="text-sm font-medium text-cream-900 dark:text-cream-100">
                AI가 규제 데이터베이스를 분석하고 있습니다...
              </p>
              <p className="text-xs text-cream-500 mt-2">
                {selectedCountries.length}개 국가의 규제를 검토 중
              </p>
              <div className="w-48 h-1.5 rounded-full bg-cream-200 dark:bg-dark-700 mx-auto mt-4 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400"
                  initial={{ width: '0%' }}
                  animate={{ width: '90%' }}
                  transition={{ duration: 2.5, ease: 'easeInOut' }}
                />
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results */}
      <AnimatePresence>
        {status === 'done' && results && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Overall Status */}
            <GlassCard level="elevated" padding="lg">
              <div className="flex items-center justify-between mb-4">
                <h2
                  className="text-lg font-semibold text-cream-900 dark:text-cream-100"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  종합 분석 결과
                </h2>
                <span className="text-xs text-cream-500">{results.analyzedAt}</span>
              </div>
              <div className="flex items-center gap-6">
                <div className="relative">
                  <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50" cy="50" r="40"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="8"
                      className="text-cream-200 dark:text-dark-700"
                    />
                    <circle
                      cx="50" cy="50" r="40"
                      fill="none"
                      strokeWidth="8"
                      strokeDasharray={`${results.score * 2.51} 251`}
                      strokeLinecap="round"
                      className={cn(
                        results.overallStatus === 'compliant' && 'stroke-emerald-500',
                        results.overallStatus === 'review_needed' && 'stroke-yellow-500',
                        results.overallStatus === 'non_compliant' && 'stroke-red-500',
                      )}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xl font-bold text-cream-900 dark:text-cream-100">
                      {results.score}
                    </span>
                  </div>
                </div>
                <div className="flex-1">
                  {overallStatusInfo && (
                    <div className="flex items-center gap-2 mb-2">
                      <overallStatusInfo.icon className={cn('w-5 h-5', overallStatusInfo.color)} />
                      <Badge variant={overallStatusInfo.badge} size="lg" dot>
                        {overallStatusInfo.label}
                      </Badge>
                    </div>
                  )}
                  <p className="text-sm text-cream-600 dark:text-cream-400">
                    {results.countries.length}개 국가 분석 완료.{' '}
                    {results.countries.filter((c) => c.issues.length > 0).length > 0
                      ? `${results.countries.reduce((acc, c) => acc + c.issues.length, 0)}건의 검토 사항이 발견되었습니다.`
                      : '모든 항목이 적합합니다.'}
                  </p>
                  <div className="flex gap-4 mt-3">
                    {(['compliant', 'review_needed', 'non_compliant'] as const).map((s) => {
                      const count = results.countries.filter((c) => c.status === s).length;
                      if (count === 0) return null;
                      const cfg = statusConfig[s];
                      return (
                        <div key={s} className="flex items-center gap-1.5 text-xs">
                          <span className={cn('w-2 h-2 rounded-full', cfg.bg.replace('bg-', 'bg-').split(' ')[0])} />
                          <span className="text-cream-600 dark:text-cream-400">
                            {cfg.label} {count}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Country-by-Country Results */}
            <div className="space-y-3">
              <h2
                className="text-lg font-semibold text-cream-900 dark:text-cream-100"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                국가별 상세 결과
              </h2>
              {results.countries.map((country) => {
                const isExpanded = expandedCountry === country.countryCode;
                const cfg = statusConfig[country.status];
                const StatusIcon = cfg.icon;
                return (
                  <GlassCard key={country.countryCode} level="card" padding="none">
                    <button
                      type="button"
                      onClick={() => setExpandedCountry(isExpanded ? null : country.countryCode)}
                      className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-cream-200/20 dark:hover:bg-dark-700/20 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', cfg.bg)}>
                          <StatusIcon className={cn('w-4 h-4', cfg.color)} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-cream-900 dark:text-cream-100">
                            {country.country}
                          </p>
                          <p className="text-xs text-cream-500">
                            {country.issues.length > 0
                              ? `${country.issues.length}건의 이슈`
                              : '이슈 없음'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={cfg.badge} size="sm" dot>
                          {cfg.label}
                        </Badge>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-cream-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-cream-400" />
                        )}
                      </div>
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 space-y-4 border-t border-[var(--border-color)]">
                            {/* Issues */}
                            {country.issues.length > 0 && (
                              <div className="pt-4 space-y-3">
                                <p className="text-xs font-medium text-cream-500 uppercase tracking-wider">
                                  발견된 이슈
                                </p>
                                {country.issues.map((issue, idx) => {
                                  const sev = severityConfig[issue.severity];
                                  return (
                                    <div
                                      key={idx}
                                      className={cn('rounded-xl p-4 border', sev.bg, sev.border)}
                                    >
                                      <div className="flex items-center gap-2 mb-1">
                                        <Badge
                                          variant={
                                            issue.severity === 'high'
                                              ? 'error'
                                              : issue.severity === 'medium'
                                                ? 'warning'
                                                : 'info'
                                          }
                                          size="sm"
                                        >
                                          {sev.label}
                                        </Badge>
                                        <span className="text-sm font-semibold text-cream-900 dark:text-cream-100">
                                          {issue.title}
                                        </span>
                                      </div>
                                      <p className="text-sm text-cream-600 dark:text-cream-400 mt-1">
                                        {issue.description}
                                      </p>
                                      <p className="text-xs text-cream-500 mt-2 flex items-center gap-1.5">
                                        <FileCheck className="w-3 h-3" />
                                        {issue.regulation}
                                      </p>
                                    </div>
                                  );
                                })}
                              </div>
                            )}

                            {/* Recommendations */}
                            {country.recommendations.length > 0 && (
                              <div className="space-y-2">
                                <p className="text-xs font-medium text-cream-500 uppercase tracking-wider">
                                  권장 사항
                                </p>
                                {country.recommendations.map((rec, idx) => (
                                  <div
                                    key={idx}
                                    className="flex items-start gap-2.5 p-3 rounded-lg bg-cream-100/50 dark:bg-dark-800/50"
                                  >
                                    <Globe className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                                    <p className="text-sm text-cream-700 dark:text-cream-300">{rec}</p>
                                  </div>
                                ))}
                              </div>
                            )}

                            {country.issues.length === 0 && (
                              <div className="pt-4 flex items-center gap-3 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20">
                                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                <p className="text-sm text-emerald-700 dark:text-emerald-300">
                                  해당 국가의 모든 규제 기준을 충족합니다.
                                </p>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </GlassCard>
                );
              })}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <GlassButton variant="outline" icon={<FileCheck className="w-4 h-4" />}>
                리포트 다운로드
              </GlassButton>
              <GlassButton variant="ghost" onClick={() => { setStatus('idle'); setResults(null); }}>
                다시 분석하기
              </GlassButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
