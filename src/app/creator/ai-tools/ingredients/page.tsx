'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FlaskConical, ArrowLeft, Plus, X, Loader2,
  Sparkles, AlertTriangle, CheckCircle2, Info,
  RefreshCw, ShieldAlert, Beaker, ArrowRightLeft,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { GlassCard } from '@/components/atoms/glass-card';
import { GlassButton } from '@/components/atoms/glass-button';
import { GlassInput } from '@/components/atoms/glass-input';
import { GradientText } from '@/components/atoms/gradient-text';
import { Badge } from '@/components/atoms/badge';
import { ROUTES } from '@/lib/constants/routes';

type AnalysisStatus = 'idle' | 'analyzing' | 'done';

interface IngredientResult {
  name: string;
  ewgScore: number;
  concerns: string[];
  restrictions: {
    country: string;
    status: 'allowed' | 'restricted' | 'banned';
    maxConcentration?: string;
    note?: string;
  }[];
  alternatives: {
    name: string;
    ewgScore: number;
    reason: string;
  }[];
}

interface InteractionWarning {
  ingredients: [string, string];
  severity: 'high' | 'medium' | 'low';
  description: string;
}

interface AnalysisResults {
  ingredients: IngredientResult[];
  interactions: InteractionWarning[];
}

const targetCountries = [
  { code: 'KR', label: '한국', flag: '🇰🇷' },
  { code: 'US', label: '미국', flag: '🇺🇸' },
  { code: 'EU', label: 'EU', flag: '🇪🇺' },
  { code: 'CN', label: '중국', flag: '🇨🇳' },
  { code: 'JP', label: '일본', flag: '🇯🇵' },
];

const mockResults: AnalysisResults = {
  ingredients: [
    {
      name: 'Niacinamide',
      ewgScore: 1,
      concerns: [],
      restrictions: [
        { country: '한국', status: 'allowed' },
        { country: '미국', status: 'allowed' },
        { country: 'EU', status: 'allowed' },
        { country: '중국', status: 'restricted', maxConcentration: '5%', note: '5% 이상 시 특수화장품 등록 필요' },
        { country: '일본', status: 'allowed' },
      ],
      alternatives: [],
    },
    {
      name: 'Retinol',
      ewgScore: 5,
      concerns: ['피부 자극 가능성', '광과민성 증가', '임산부 사용 주의'],
      restrictions: [
        { country: '한국', status: 'restricted', maxConcentration: '0.5%' },
        { country: '미국', status: 'allowed' },
        { country: 'EU', status: 'restricted', maxConcentration: '0.3% (face), 0.05% (body)', note: 'EC 2023 개정안 적용' },
        { country: '중국', status: 'restricted', maxConcentration: '0.5%' },
        { country: '일본', status: 'allowed' },
      ],
      alternatives: [
        { name: 'Bakuchiol', ewgScore: 1, reason: '식물 유래 레티놀 대체제, 자극 최소화' },
        { name: 'Retinyl Palmitate', ewgScore: 3, reason: '보다 순한 레티노이드 유도체' },
      ],
    },
    {
      name: 'Hyaluronic Acid',
      ewgScore: 1,
      concerns: [],
      restrictions: [
        { country: '한국', status: 'allowed' },
        { country: '미국', status: 'allowed' },
        { country: 'EU', status: 'allowed' },
        { country: '중국', status: 'allowed' },
        { country: '일본', status: 'allowed' },
      ],
      alternatives: [],
    },
    {
      name: 'Phenoxyethanol',
      ewgScore: 4,
      concerns: ['일부 사용자에게 알레르기 반응 가능'],
      restrictions: [
        { country: '한국', status: 'restricted', maxConcentration: '1.0%' },
        { country: '미국', status: 'allowed' },
        { country: 'EU', status: 'restricted', maxConcentration: '1.0%' },
        { country: '중국', status: 'restricted', maxConcentration: '1.0%' },
        { country: '일본', status: 'restricted', maxConcentration: '1.0%' },
      ],
      alternatives: [
        { name: 'Ethylhexylglycerin', ewgScore: 2, reason: '천연 유래 보존제 대체' },
      ],
    },
    {
      name: 'Hydroquinone',
      ewgScore: 8,
      concerns: ['잠재적 발암성 논란', '피부 자극 및 과민반응', '장기 사용 시 외인성 조직흑변증 위험'],
      restrictions: [
        { country: '한국', status: 'banned', note: '화장품 사용 금지 성분' },
        { country: '미국', status: 'restricted', maxConcentration: '2% OTC', note: 'OTC Drug로 분류' },
        { country: 'EU', status: 'banned', note: '화장품 사용 전면 금지' },
        { country: '중국', status: 'banned', note: '화장품 사용 금지 성분' },
        { country: '일본', status: 'restricted', maxConcentration: '2%', note: '의약부외품으로만 가능' },
      ],
      alternatives: [
        { name: 'Arbutin', ewgScore: 1, reason: '천연 미백 성분, 안전성 높음' },
        { name: 'Tranexamic Acid', ewgScore: 2, reason: '미백 기능성 인정 성분' },
        { name: 'Ascorbic Acid', ewgScore: 1, reason: '비타민C 유도체, 항산화 + 미백' },
      ],
    },
  ],
  interactions: [
    {
      ingredients: ['Retinol', 'Niacinamide'],
      severity: 'low',
      description: '과거에는 병용이 권장되지 않았으나, 최근 연구에서는 함께 사용해도 안전한 것으로 확인되었습니다. 다만 민감한 피부에서는 자극이 있을 수 있습니다.',
    },
    {
      ingredients: ['Retinol', 'Hydroquinone'],
      severity: 'high',
      description: '두 성분 모두 피부 자극이 강하며, 병용 시 심한 건조, 홍반, 박리가 발생할 수 있습니다. 동시 사용을 피하세요.',
    },
  ],
};

function getEwgColor(score: number): string {
  if (score <= 2) return 'bg-emerald-500';
  if (score <= 6) return 'bg-yellow-500';
  return 'bg-red-500';
}

function getEwgBg(score: number): string {
  if (score <= 2) return 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800/40';
  if (score <= 6) return 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800/40';
  return 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800/40';
}

function getEwgLabel(score: number): string {
  if (score <= 2) return '안전';
  if (score <= 6) return '보통';
  return '위험';
}

function getEwgBadgeVariant(score: number): 'emerald' | 'warning' | 'error' {
  if (score <= 2) return 'emerald';
  if (score <= 6) return 'warning';
  return 'error';
}

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function IngredientsPage() {
  const [ingredientInput, setIngredientInput] = useState('');
  const [ingredientList, setIngredientList] = useState<string[]>([]);
  const [pasteMode, setPasteMode] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [selectedCountries, setSelectedCountries] = useState<string[]>(['KR', 'US', 'EU']);
  const [status, setStatus] = useState<AnalysisStatus>('idle');
  const [results, setResults] = useState<AnalysisResults | null>(null);
  const [expandedIngredient, setExpandedIngredient] = useState<string | null>(null);

  const addIngredient = () => {
    const trimmed = ingredientInput.trim();
    if (trimmed && !ingredientList.includes(trimmed)) {
      setIngredientList((prev) => [...prev, trimmed]);
      setIngredientInput('');
    }
  };

  const removeIngredient = (name: string) => {
    setIngredientList((prev) => prev.filter((i) => i !== name));
  };

  const handlePaste = () => {
    const items = pasteText
      .split(/[,\n;]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    const unique = [...new Set([...ingredientList, ...items])];
    setIngredientList(unique);
    setPasteText('');
    setPasteMode(false);
  };

  const toggleCountry = (code: string) => {
    setSelectedCountries((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const handleAnalyze = () => {
    if (ingredientList.length === 0) return;
    setStatus('analyzing');
    setResults(null);
    setTimeout(() => {
      setResults(mockResults);
      setStatus('done');
      if (mockResults.ingredients.length > 0) {
        setExpandedIngredient(mockResults.ingredients[0].name);
      }
    }, 2400);
  };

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
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-rose-600 flex items-center justify-center">
            <FlaskConical className="w-5 h-5 text-white" />
          </div>
          <h1
            className="text-2xl font-bold text-cream-900 dark:text-cream-100"
            style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem' }}
          >
            성분 <GradientText variant="rose">안전성</GradientText> 분석
          </h1>
        </div>
        <p className="text-cream-600 dark:text-cream-400">
          화장품 성분의 안전성을 EWG 기준으로 분석하고 국가별 규제를 확인합니다
        </p>
      </motion.div>

      {/* Input Form */}
      <motion.div variants={item}>
        <GlassCard level="card" padding="lg">
          <div className="space-y-5">
            {/* Add ingredients */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label
                  className="text-sm font-medium text-cream-800 dark:text-cream-200 tracking-wide uppercase"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', letterSpacing: '0.06em' }}
                >
                  성분 입력
                </label>
                <button
                  type="button"
                  onClick={() => setPasteMode(!pasteMode)}
                  className="text-xs text-emerald-600 hover:text-emerald-500 font-medium transition-colors"
                >
                  {pasteMode ? '개별 입력' : '일괄 입력'}
                </button>
              </div>

              {pasteMode ? (
                <div className="space-y-2">
                  <textarea
                    value={pasteText}
                    onChange={(e) => setPasteText(e.target.value)}
                    placeholder="성분을 쉼표, 세미콜론 또는 줄바꿈으로 구분하여 입력하세요..."
                    rows={4}
                    className={cn(
                      'w-full rounded-xl px-4 py-3 text-sm resize-none',
                      'glass-subtle',
                      'text-cream-900 dark:text-cream-100',
                      'placeholder:text-cream-500',
                      'focus:outline-none focus:ring-2 focus:ring-emerald-500/30',
                      'transition-all duration-200',
                    )}
                  />
                  <GlassButton variant="secondary" size="sm" onClick={handlePaste}>
                    성분 추가
                  </GlassButton>
                </div>
              ) : (
                <div className="flex gap-2">
                  <div className="flex-1">
                    <GlassInput
                      placeholder="예: Niacinamide"
                      value={ingredientInput}
                      onChange={(e) => setIngredientInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addIngredient();
                        }
                      }}
                    />
                  </div>
                  <GlassButton
                    variant="primary"
                    onClick={addIngredient}
                    disabled={!ingredientInput.trim()}
                    icon={<Plus className="w-4 h-4" />}
                  >
                    추가
                  </GlassButton>
                </div>
              )}
            </div>

            {/* Ingredient tags */}
            {ingredientList.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {ingredientList.map((name) => (
                  <motion.span
                    key={name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm',
                      'bg-cream-200/60 dark:bg-dark-700/60',
                      'text-cream-800 dark:text-cream-200',
                      'border border-cream-300 dark:border-dark-600',
                    )}
                  >
                    <Beaker className="w-3 h-3 text-cream-500" />
                    {name}
                    <button
                      type="button"
                      onClick={() => removeIngredient(name)}
                      className="ml-0.5 hover:text-red-500 transition-colors"
                      aria-label={`${name} 제거`}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </motion.span>
                ))}
                {ingredientList.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setIngredientList([])}
                    className="text-xs text-cream-500 hover:text-red-500 transition-colors px-2"
                  >
                    모두 삭제
                  </button>
                )}
              </div>
            )}

            {/* Target countries */}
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
                      'inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 border',
                      selectedCountries.includes(c.code)
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300 dark:border-emerald-600'
                        : 'border-cream-300 dark:border-dark-600 text-cream-600 dark:text-cream-400 hover:border-cream-400',
                    )}
                  >
                    <span>{c.flag}</span>
                    <span>{c.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2 text-xs text-cream-500">
                <Info className="w-3.5 h-3.5" />
                <span>{ingredientList.length}개 성분 선택됨 (AI 크레딧 3 소모)</span>
              </div>
              <GlassButton
                variant="rose"
                size="lg"
                onClick={handleAnalyze}
                loading={status === 'analyzing'}
                disabled={ingredientList.length === 0}
                icon={status === 'analyzing' ? undefined : <Sparkles className="w-4 h-4" />}
              >
                {status === 'analyzing' ? '분석 중...' : '안전성 분석'}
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
              <Loader2 className="w-10 h-10 text-rose-500 mx-auto mb-4 animate-spin" />
              <p className="text-sm font-medium text-cream-900 dark:text-cream-100">
                성분 데이터베이스를 분석하고 있습니다...
              </p>
              <p className="text-xs text-cream-500 mt-2">
                {ingredientList.length}개 성분 x {selectedCountries.length}개 국가 교차 검증 중
              </p>
              <div className="w-48 h-1.5 rounded-full bg-cream-200 dark:bg-dark-700 mx-auto mt-4 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-rose-500 to-rose-400"
                  initial={{ width: '0%' }}
                  animate={{ width: '90%' }}
                  transition={{ duration: 2.2, ease: 'easeInOut' }}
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
            {/* EWG Summary Bar */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: '안전 (1-2)', count: results.ingredients.filter((i) => i.ewgScore <= 2).length, color: 'emerald' },
                { label: '보통 (3-6)', count: results.ingredients.filter((i) => i.ewgScore >= 3 && i.ewgScore <= 6).length, color: 'yellow' },
                { label: '위험 (7-10)', count: results.ingredients.filter((i) => i.ewgScore >= 7).length, color: 'red' },
              ].map((s) => (
                <GlassCard key={s.label} level="subtle" padding="md" className="text-center">
                  <div className={cn(
                    'w-3 h-3 rounded-full mx-auto mb-2',
                    s.color === 'emerald' && 'bg-emerald-500',
                    s.color === 'yellow' && 'bg-yellow-500',
                    s.color === 'red' && 'bg-red-500',
                  )} />
                  <p className="text-2xl font-bold text-cream-900 dark:text-cream-100">{s.count}</p>
                  <p className="text-xs text-cream-500 mt-1">{s.label}</p>
                </GlassCard>
              ))}
            </div>

            {/* Ingredient Cards */}
            <div>
              <h2
                className="text-lg font-semibold text-cream-900 dark:text-cream-100 mb-4"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                성분별 분석 결과
              </h2>
              <div className="space-y-3">
                {results.ingredients.map((ingredient) => {
                  const isExpanded = expandedIngredient === ingredient.name;
                  return (
                    <GlassCard key={ingredient.name} level="card" padding="none">
                      <button
                        type="button"
                        onClick={() => setExpandedIngredient(isExpanded ? null : ingredient.name)}
                        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-cream-200/20 dark:hover:bg-dark-700/20 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          {/* EWG Score circle */}
                          <div className={cn(
                            'w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm',
                            getEwgColor(ingredient.ewgScore),
                          )}>
                            {ingredient.ewgScore}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-cream-900 dark:text-cream-100">
                              {ingredient.name}
                            </p>
                            <p className="text-xs text-cream-500">
                              EWG {getEwgLabel(ingredient.ewgScore)}
                              {ingredient.concerns.length > 0 && ` - ${ingredient.concerns.length}건 주의`}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge variant={getEwgBadgeVariant(ingredient.ewgScore)} size="sm" dot>
                            {getEwgLabel(ingredient.ewgScore)}
                          </Badge>
                          {ingredient.restrictions.some((r) => r.status === 'banned') && (
                            <Badge variant="error" size="sm">금지 국가 있음</Badge>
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
                              {/* Concerns */}
                              {ingredient.concerns.length > 0 && (
                                <div className="pt-4 space-y-2">
                                  <p className="text-xs font-medium text-cream-500 uppercase tracking-wider">
                                    주의 사항
                                  </p>
                                  {ingredient.concerns.map((concern, idx) => (
                                    <div key={idx} className="flex items-start gap-2 p-3 rounded-lg bg-yellow-50/50 dark:bg-yellow-900/10">
                                      <AlertTriangle className="w-3.5 h-3.5 text-yellow-500 mt-0.5 shrink-0" />
                                      <p className="text-sm text-cream-700 dark:text-cream-300">{concern}</p>
                                    </div>
                                  ))}
                                </div>
                              )}

                              {/* Country restrictions */}
                              <div className="pt-2 space-y-2">
                                <p className="text-xs font-medium text-cream-500 uppercase tracking-wider">
                                  국가별 규제 현황
                                </p>
                                <div className="grid gap-2">
                                  {ingredient.restrictions
                                    .filter((r) => selectedCountries.some((sc) => {
                                      const countryMap: Record<string, string> = { KR: '한국', US: '미국', EU: 'EU', CN: '중국', JP: '일본' };
                                      return countryMap[sc] === r.country;
                                    }))
                                    .map((r, idx) => (
                                      <div
                                        key={idx}
                                        className={cn(
                                          'flex items-center justify-between p-3 rounded-lg border',
                                          r.status === 'allowed' && 'bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-200/50 dark:border-emerald-800/30',
                                          r.status === 'restricted' && 'bg-yellow-50/50 dark:bg-yellow-900/10 border-yellow-200/50 dark:border-yellow-800/30',
                                          r.status === 'banned' && 'bg-red-50/50 dark:bg-red-900/10 border-red-200/50 dark:border-red-800/30',
                                        )}
                                      >
                                        <div className="flex items-center gap-2">
                                          <span className="text-sm font-medium text-cream-900 dark:text-cream-100">{r.country}</span>
                                          {r.maxConcentration && (
                                            <span className="text-xs text-cream-500">최대 {r.maxConcentration}</span>
                                          )}
                                        </div>
                                        <div className="flex items-center gap-2">
                                          {r.note && (
                                            <span className="text-xs text-cream-500 max-w-[200px] text-right">{r.note}</span>
                                          )}
                                          <Badge
                                            variant={
                                              r.status === 'allowed' ? 'emerald'
                                                : r.status === 'restricted' ? 'warning'
                                                  : 'error'
                                            }
                                            size="sm"
                                          >
                                            {r.status === 'allowed' ? '허용' : r.status === 'restricted' ? '제한' : '금지'}
                                          </Badge>
                                        </div>
                                      </div>
                                    ))}
                                </div>
                              </div>

                              {/* Alternatives */}
                              {ingredient.alternatives.length > 0 && (
                                <div className="pt-2 space-y-2">
                                  <p className="text-xs font-medium text-cream-500 uppercase tracking-wider flex items-center gap-1.5">
                                    <RefreshCw className="w-3 h-3" />
                                    대체 성분 추천
                                  </p>
                                  {ingredient.alternatives.map((alt, idx) => (
                                    <div
                                      key={idx}
                                      className={cn('p-3 rounded-lg border', getEwgBg(alt.ewgScore))}
                                    >
                                      <div className="flex items-center gap-3">
                                        <div className={cn(
                                          'w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-xs',
                                          getEwgColor(alt.ewgScore),
                                        )}>
                                          {alt.ewgScore}
                                        </div>
                                        <div>
                                          <p className="text-sm font-semibold text-cream-900 dark:text-cream-100">
                                            {alt.name}
                                          </p>
                                          <p className="text-xs text-cream-600 dark:text-cream-400">
                                            {alt.reason}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}

                              {ingredient.concerns.length === 0 && ingredient.alternatives.length === 0 && (
                                <div className="pt-4 flex items-center gap-3 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20">
                                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                  <p className="text-sm text-emerald-700 dark:text-emerald-300">
                                    안전한 성분으로 특별한 주의 사항이 없습니다.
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
            </div>

            {/* Interaction Warnings */}
            {results.interactions.length > 0 && (
              <div>
                <h2
                  className="text-lg font-semibold text-cream-900 dark:text-cream-100 mb-4 flex items-center gap-2"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  <ArrowRightLeft className="w-5 h-5 text-rose-500" />
                  성분 상호작용 경고
                </h2>
                <div className="space-y-3">
                  {results.interactions.map((interaction, idx) => (
                    <GlassCard
                      key={idx}
                      level="card"
                      glow={interaction.severity === 'high' ? 'rose' : 'none'}
                      padding="md"
                    >
                      <div className="flex items-start gap-3">
                        <ShieldAlert className={cn(
                          'w-5 h-5 shrink-0 mt-0.5',
                          interaction.severity === 'high' ? 'text-red-500' : interaction.severity === 'medium' ? 'text-yellow-500' : 'text-blue-500',
                        )} />
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant={interaction.severity === 'high' ? 'error' : interaction.severity === 'medium' ? 'warning' : 'info'} size="sm">
                              {interaction.severity === 'high' ? '높음' : interaction.severity === 'medium' ? '보통' : '낮음'}
                            </Badge>
                            <span className="text-sm font-semibold text-cream-900 dark:text-cream-100">
                              {interaction.ingredients[0]} + {interaction.ingredients[1]}
                            </span>
                          </div>
                          <p className="text-sm text-cream-600 dark:text-cream-400">
                            {interaction.description}
                          </p>
                        </div>
                      </div>
                    </GlassCard>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-3">
              <GlassButton variant="outline" icon={<FlaskConical className="w-4 h-4" />}>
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
