'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  FlaskConical, Shield, FileText, Globe2, BarChart3, Lightbulb,
  Sparkles, ArrowRight, Check, ChevronRight, Lock, Clock,
  Zap, Brain, Eye, Download, Play, CheckCircle2,
  AlertTriangle, XCircle, Star, Crown, Building2, Bot,
  Languages, TrendingUp, Users, Target, Beaker,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { GlassCard } from '@/components/atoms/glass-card';
import { GlassButton } from '@/components/atoms/glass-button';
import { GradientText } from '@/components/atoms/gradient-text';
import { MeshBackground } from '@/components/atoms/mesh-background';
import { Badge } from '@/components/atoms/badge';
import { Navbar } from '@/components/organisms/navbar';
import { Footer } from '@/components/organisms/footer';
import { ROUTES } from '@/lib/constants/routes';

/* ================================================================
   ANIMATION VARIANTS
   ================================================================ */

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0,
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
    opacity: 1, scale: 1,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

/* ================================================================
   HELPERS
   ================================================================ */

function AnimatedSection({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <section ref={ref} id={id} className={cn('relative', className)}>
      <motion.div initial="hidden" animate={isInView ? 'visible' : 'hidden'} variants={staggerContainer}>
        {children}
      </motion.div>
    </section>
  );
}

function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

/* ================================================================
   MOCK DATA
   ================================================================ */

const heroStats = [
  { label: '처리 건수', value: 15000, suffix: '+', icon: Zap },
  { label: '지원 국가', value: 40, suffix: '+', icon: Globe2 },
  { label: '정확도', value: 98.5, suffix: '%', icon: Target },
  { label: '평균 처리 시간', value: 30, suffix: '초', icon: Clock },
];

/* ---------- Tool definitions ---------- */

interface ToolDef {
  id: string;
  icon: React.ElementType;
  emoji: string;
  title: string;
  subtitle: string;
  gradient: string;
  glow: 'emerald' | 'rose' | 'gold' | 'none';
  badgeVariant: 'emerald' | 'rose' | 'gold' | 'info' | 'warning';
  badgeText: string;
}

const tools: ToolDef[] = [
  { id: 'ingredients', icon: FlaskConical, emoji: '', title: '성분 안전성 분석', subtitle: 'Ingredient Safety Analysis', gradient: 'from-emerald-500 to-emerald-600', glow: 'emerald', badgeVariant: 'emerald', badgeText: '인기' },
  { id: 'compliance', icon: Shield, emoji: '', title: '글로벌 규제 적합성 검토', subtitle: 'Global Regulatory Compliance', gradient: 'from-rose-500 to-rose-600', glow: 'rose', badgeVariant: 'rose', badgeText: '핵심' },
  { id: 'documents', icon: FileText, emoji: '', title: '인허가 문서 자동 생성', subtitle: 'Regulatory Document Generation', gradient: 'from-champagne-500 to-champagne-600', glow: 'gold', badgeVariant: 'gold', badgeText: '신규' },
  { id: 'translation', icon: Languages, emoji: '', title: '라벨/마케팅 번역', subtitle: 'Label & Marketing Translation', gradient: 'from-blue-500 to-blue-600', glow: 'none', badgeVariant: 'info', badgeText: '13개 언어' },
  { id: 'market', icon: BarChart3, emoji: '', title: '시장 분석 리포트', subtitle: 'Market Analysis Report', gradient: 'from-violet-500 to-violet-600', glow: 'none', badgeVariant: 'warning', badgeText: '프리미엄' },
  { id: 'concept', icon: Lightbulb, emoji: '', title: '제품 컨셉 추천', subtitle: 'Product Concept AI', gradient: 'from-orange-500 to-orange-600', glow: 'none', badgeVariant: 'gold', badgeText: 'AI 추천' },
];

/* ---------- Ingredient mock ---------- */
const mockIngredients = [
  { name: '나이아신아마이드', nameEn: 'Niacinamide', ewg: 1, safety: '안전', limit: '제한 없음', interaction: '없음', alt: '-' },
  { name: '히알루론산', nameEn: 'Hyaluronic Acid', ewg: 1, safety: '안전', limit: '제한 없음', interaction: '없음', alt: '-' },
  { name: '레티놀', nameEn: 'Retinol', ewg: 4, safety: '주의', limit: 'EU: 0.3% (얼굴), 일본: 제한 없음', interaction: 'AHA/BHA 병용 주의', alt: '바쿠치올 (Bakuchiol)' },
  { name: '살리실산', nameEn: 'Salicylic Acid', ewg: 3, safety: '주의', limit: 'EU: 2%, 중국: 2%, FDA: 0.5-2%', interaction: '레티놀 병용 시 자극 가능', alt: '윌로우바크 추출물' },
  { name: '토코페롤', nameEn: 'Tocopherol', ewg: 1, safety: '안전', limit: '제한 없음', interaction: '비타민C와 시너지', alt: '-' },
];

/* ---------- Compliance mock ---------- */
const complianceCountries = [
  { code: 'US', flag: '🇺🇸', name: '미국', status: 'pass' as const, issues: [], mods: '-', timeline: '4-6주', cost: '$2,000~' },
  { code: 'EU', flag: '🇪🇺', name: 'EU', status: 'caution' as const, issues: ['레티놀 농도 EU 기준 초과 가능', 'CPNP 등록 필요'], mods: '레티놀 0.3% 이하로 조정', timeline: '8-12주', cost: '€3,500~' },
  { code: 'CN', flag: '🇨🇳', name: '중국', status: 'fail' as const, issues: ['동물실험 대체시험 자료 필요', 'NMPA 등록 필수', '중문 라벨 필수'], mods: 'NMPA 일반화장품 등록 + 중문라벨 제작', timeline: '6-12개월', cost: '¥50,000~' },
  { code: 'JP', flag: '🇯🇵', name: '일본', status: 'pass' as const, issues: [], mods: '-', timeline: '2-4주', cost: '¥300,000~' },
  { code: 'TH', flag: '🇹🇭', name: '태국', status: 'caution' as const, issues: ['FDA Thailand 등록 필요', '태국어 라벨 필수'], mods: '태국어 라벨 제작', timeline: '4-8주', cost: '฿30,000~' },
];

/* ---------- Document mock ---------- */
const docTypes = [
  { id: 'pif', name: 'PIF (Product Information File)', region: 'EU' },
  { id: 'cpnp', name: 'CPNP Notification', region: 'EU' },
  { id: 'fda', name: 'FDA 510(k)', region: 'US' },
  { id: 'nmpa', name: 'NMPA Application', region: 'China' },
  { id: 'safety', name: 'Safety Assessment Report', region: 'Global' },
  { id: 'gmp', name: 'GMP Report', region: 'Global' },
];

const docSections = [
  '1. 제품 기본 정보 (Product Identification)',
  '2. 전성분 목록 (Full Ingredient List - INCI)',
  '3. 물리화학적 특성 (Physicochemical Specifications)',
  '4. 미생물학적 품질 (Microbiological Quality)',
  '5. 안정성 시험 결과 (Stability Test Results)',
  '6. 안전성 평가 (Safety Assessment)',
  '7. 제조공정 개요 (Manufacturing Process)',
  '8. 규제 적합성 요약 (Regulatory Compliance Summary)',
];

/* ---------- Translation mock ---------- */
const translationLanguages = [
  { code: 'en', flag: '🇺🇸', name: 'English' },
  { code: 'ja', flag: '🇯🇵', name: '日本語' },
  { code: 'zh', flag: '🇨🇳', name: '中文' },
  { code: 'fr', flag: '🇫🇷', name: 'Français' },
  { code: 'es', flag: '🇪🇸', name: 'Español' },
  { code: 'ar', flag: '🇸🇦', name: 'العربية' },
];

const sampleKorean = '순수 자연 유래 성분으로 제조한 프리미엄 하이드레이팅 세럼입니다. 나이아신아마이드와 히알루론산이 피부 깊숙이 수분을 공급하고, 맑고 건강한 피부결로 가꿔줍니다. 민감성 피부도 안심하고 사용할 수 있습니다.';

const translationResults: Record<string, { literal: string; marketing: string; label: string; note: string }> = {
  en: { literal: 'A premium hydrating serum made from pure natural-origin ingredients. Niacinamide and hyaluronic acid deliver deep moisture to the skin, creating a clear and healthy complexion. Safe for sensitive skin.', marketing: 'Unlock Your Glow -- Pure botanical hydration powered by Niacinamide + Hyaluronic Acid. Clinically gentle, visibly transformative.', label: 'Premium Hydrating Serum with Niacinamide & Hyaluronic Acid. Aqua, Niacinamide, Sodium Hyaluronate...', note: 'FDA requires ingredient listing in descending order by predominance.' },
  ja: { literal: '純粋な天然由来成分で作ったプレミアムハイドレーティングセラムです。ナイアシンアミドとヒアルロン酸が肌の奥深くに水分を届けます。', marketing: '自然の恵みで、透明感あふれる素肌へ。ナイアシンアミド×ヒアルロン酸配合の高保湿美容液。', label: 'プレミアム ハイドレーティング セラム [医薬部外品]', note: '日本では「美白」表現に薬機法の制限があります。「透明感」推奨。' },
  zh: { literal: '使用纯天然成分制造的高级保湿精华液。烟酰胺和透明质酸为肌肤深层补水。', marketing: '天然纯净，水润焕肤。烟酰胺+玻尿酸双重保湿精华，敏感肌适用。', label: '高级保湿精华液 烟酰胺 透明质酸钠', note: '中国市场需NMPA备案，产品名称需符合《化妆品命名规定》。' },
  fr: { literal: 'Un sérum hydratant premium formulé avec des ingrédients naturels purs.', marketing: 'Révélez votre éclat naturel. Sérum haute hydratation au Niacinamide & Acide Hyaluronique.', label: 'Sérum Hydratant Premium - Niacinamide & Acide Hyaluronique', note: 'Conforme au Règlement CE 1223/2009. Étiquetage en français obligatoire.' },
  es: { literal: 'Un sérum hidratante premium elaborado con ingredientes de origen natural puro.', marketing: 'Tu piel merece lo mejor. Sérum de hidratación profunda con Niacinamida + Ácido Hialurónico.', label: 'Sérum Hidratante Premium con Niacinamida', note: 'Regulaciones INVIMA (Colombia) o ANVISA (Brasil) pueden aplicar según mercado.' },
  ar: { literal: 'سيروم ترطيب فاخر مصنوع من مكونات طبيعية نقية.', marketing: 'اكتشفي إشراقة بشرتك الطبيعية. سيروم مرطب بالنياسيناميد وحمض الهيالورونيك.', label: 'سيروم ترطيب فاخر - نياسيناميد وحمض الهيالورونيك', note: 'تتطلب دول الخليج شهادة حلال وتسجيل لدى هيئة الغذاء والدواء.' },
};

/* ---------- Market analysis mock ---------- */
const marketData: Record<string, { size: string; growth: string; competitors: string[]; preferences: string[]; priceRange: string; channels: string[]; strategy: string; bars: { label: string; value: number; color: string }[] }> = {
  us: {
    size: '$18.2B', growth: '+8.3% YoY', competitors: ['The Ordinary', 'CeraVe', 'Drunk Elephant', 'Tatcha'], preferences: ['클린뷰티', '비건', '성분 투명성', '미니멀 패키징'], priceRange: '$15-45 (매스), $50-120 (프리미엄)', channels: ['Amazon', 'Sephora', 'Ulta Beauty', 'DTC Website'], strategy: 'Amazon + Sephora 동시 런칭, TikTok 인플루언서 마케팅 병행',
    bars: [{ label: '스킨케어', value: 85, color: 'bg-emerald-500' }, { label: '메이크업', value: 62, color: 'bg-rose-500' }, { label: '헤어케어', value: 45, color: 'bg-champagne-500' }, { label: '바디케어', value: 38, color: 'bg-blue-500' }],
  },
  jp: {
    size: '¥2.7T', growth: '+4.1% YoY', competitors: ['SK-II', 'Shiseido', 'Hada Labo', 'COSRX'], preferences: ['고기능성', '텍스처 중시', '자외선 차단', '에이징 케어'], priceRange: '¥1,500-3,000 (매스), ¥5,000-15,000 (프리미엄)', channels: ['@cosme', 'Amazon JP', 'Matsumoto Kiyoshi', 'Qoo10'], strategy: '@cosme 랭킹 진입 목표, 일본 뷰티 유튜버 협업',
    bars: [{ label: '스킨케어', value: 90, color: 'bg-emerald-500' }, { label: '선케어', value: 78, color: 'bg-champagne-500' }, { label: '메이크업', value: 55, color: 'bg-rose-500' }, { label: '클렌징', value: 50, color: 'bg-blue-500' }],
  },
  eu: {
    size: '€28.4B', growth: '+5.7% YoY', competitors: ['La Roche-Posay', 'The Ordinary', 'CeraVe', 'Bioderma'], preferences: ['더마코스메틱', '지속가능성', '리필 시스템', 'EU 클린뷰티'], priceRange: '€12-35 (매스), €40-100 (프리미엄)', channels: ['Douglas', 'Sephora EU', 'Notino', 'Pharmacies'], strategy: 'CPNP 등록 후 Douglas/Sephora EU 입점, 지속가능성 메시지 강조',
    bars: [{ label: '스킨케어', value: 80, color: 'bg-emerald-500' }, { label: '더마', value: 72, color: 'bg-blue-500' }, { label: '내추럴', value: 65, color: 'bg-champagne-500' }, { label: '프리미엄', value: 48, color: 'bg-rose-500' }],
  },
};

/* ---------- Concept mock ---------- */
const conceptResults = [
  { name: 'Dew Drop Glow Serum', nameKo: '이슬빛 글로우 세럼', ingredients: '나이아신아마이드 5% + 쌀뜨물 발효 추출물 + 프로폴리스', packaging: '재활용 유리 드로퍼 / 미니멀 화이트+골드 디자인', price: '$28-35', usp: '한국 전통 미용법(쌀뜨물)의 현대적 재해석. K-Beauty Heritage + Clean Science.' },
  { name: 'Cica Barrier Shield', nameKo: '시카 배리어 쉴드 크림', ingredients: 'CICA(병풀추출물) + 세라마이드 NP + 판테놀 + 마데카소사이드', packaging: '에어리스 펌프 / 민트그린 + 클린 화이트', price: '$32-42', usp: '민감 피부 전문. 피부 장벽 강화에 집중한 더마 포지셔닝.' },
  { name: 'Jeju Volcanic Clay Mask', nameKo: '제주 화산재 클레이 마스크', ingredients: '제주 화산재 + 카올린 + 그린티 추출물 + AHA 2%', packaging: '유리 자(jar) 용기 / 블랙 매트 + 주황 포인트', price: '$22-28', usp: '제주도 자연 원료 스토리텔링. 인스타그래머블한 텍스처.' },
];

/* ---------- Pipeline steps ---------- */
const pipelineSteps = [
  { icon: FileText, title: '데이터 입력', desc: '제품 정보, 성분, 대상 시장 등 기본 데이터를 입력합니다.' },
  { icon: Brain, title: 'AI 분석', desc: '자체 학습 모델이 각국 규제 DB와 대조하여 분석합니다.' },
  { icon: Eye, title: '전문가 검증', desc: '분석 결과를 해당 분야 전문가가 최종 검증합니다.' },
  { icon: BarChart3, title: '결과 리포트', desc: '검증된 결과를 구조화된 리포트로 제공합니다.' },
];

/* ---------- Pricing ---------- */
const pricingPlans = [
  { name: 'Free', nameKo: '무료', price: '₩0', period: '영구 무료', features: ['월 3회 AI 분석', '기본 성분 안전성 검사', '1개국 규제 검토', '커뮤니티 접근'], icon: Sparkles, gradient: 'from-cream-400 to-cream-500', variant: 'outline' as const },
  { name: 'Pro', nameKo: '프로', price: '₩290,000', period: '/ 월', features: ['무제한 AI 분석', '인허가 문서 자동 생성', '전체 국가 규제 검토', '시장 분석 리포트', '우선 전문가 검증', '다국어 번역 무제한', 'API 연동'], icon: Crown, gradient: 'from-emerald-500 to-emerald-600', variant: 'primary' as const },
  { name: 'Enterprise', nameKo: '엔터프라이즈', price: '별도 문의', period: '', features: ['Pro 플랜의 모든 기능', 'API 연동 및 커스터마이징', '전담 AI 모델 튜닝', '전담 어카운트 매니저', 'SLA 99.9% 보장', '온보딩 교육', '맞춤 워크플로우'], icon: Building2, gradient: 'from-champagne-500 to-champagne-600', variant: 'gold' as const },
];

/* ================================================================
   TOOL DEMO PANELS
   ================================================================ */

function IngredientDemo() {
  const [input, setInput] = useState('나이아신아마이드, 히알루론산, 레티놀, 살리실산, 토코페롤');
  const [analyzed, setAnalyzed] = useState(false);
  const [loading, setLoading] = useState(false);

  function runAnalysis() {
    setLoading(true);
    setTimeout(() => { setLoading(false); setAnalyzed(true); }, 1500);
  }

  function ewgColor(score: number) {
    if (score <= 2) return 'bg-emerald-500 text-white';
    if (score <= 6) return 'bg-yellow-500 text-white';
    return 'bg-red-500 text-white';
  }

  function safetyBadge(s: string): 'emerald' | 'warning' | 'error' {
    if (s === '안전') return 'emerald';
    if (s === '주의') return 'warning';
    return 'error';
  }

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-cream-800 dark:text-cream-200 mb-2" style={{ fontFamily: 'var(--font-body)' }}>
          성분 목록 입력
        </label>
        <textarea
          value={input}
          onChange={(e) => { setInput(e.target.value); setAnalyzed(false); }}
          rows={3}
          className="w-full rounded-xl px-4 py-3 text-sm glass-subtle text-cream-900 dark:text-cream-100 placeholder:text-cream-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all resize-none"
          placeholder="분석할 성분을 쉼표로 구분하여 입력하세요..."
        />
      </div>
      <GlassButton variant="primary" size="lg" onClick={runAnalysis} loading={loading} icon={<FlaskConical className="w-4 h-4" />} className="w-full sm:w-auto">
        {loading ? 'AI 분석 중...' : '성분 분석 실행'}
      </GlassButton>

      <AnimatePresence>
        {analyzed && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <span className="text-sm font-semibold text-emerald-600">분석 완료 - {mockIngredients.length}개 성분</span>
            </div>

            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-cream-300/50 dark:border-dark-600/50">
                    <th className="text-left py-3 px-3 text-cream-600 font-medium">성분명</th>
                    <th className="text-center py-3 px-3 text-cream-600 font-medium">EWG</th>
                    <th className="text-center py-3 px-3 text-cream-600 font-medium">안전성</th>
                    <th className="text-left py-3 px-3 text-cream-600 font-medium">국가별 사용 제한</th>
                    <th className="text-left py-3 px-3 text-cream-600 font-medium">상호작용</th>
                    <th className="text-left py-3 px-3 text-cream-600 font-medium">대체 성분</th>
                  </tr>
                </thead>
                <tbody>
                  {mockIngredients.map((ing) => (
                    <tr key={ing.name} className="border-b border-cream-200/30 dark:border-dark-700/30">
                      <td className="py-3 px-3">
                        <div className="font-medium text-cream-900 dark:text-cream-100">{ing.name}</div>
                        <div className="text-xs text-cream-500">{ing.nameEn}</div>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span className={cn('inline-flex w-8 h-8 items-center justify-center rounded-full text-xs font-bold', ewgColor(ing.ewg))}>{ing.ewg}</span>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <Badge variant={safetyBadge(ing.safety)} size="sm" dot>{ing.safety}</Badge>
                      </td>
                      <td className="py-3 px-3 text-cream-700 dark:text-cream-300 text-xs">{ing.limit}</td>
                      <td className="py-3 px-3 text-cream-700 dark:text-cream-300 text-xs">{ing.interaction}</td>
                      <td className="py-3 px-3 text-cream-700 dark:text-cream-300 text-xs">{ing.alt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="md:hidden space-y-3">
              {mockIngredients.map((ing) => (
                <GlassCard key={ing.name} level="subtle" padding="sm">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="font-medium text-cream-900 dark:text-cream-100 text-sm">{ing.name}</span>
                      <span className="text-xs text-cream-500 ml-1">({ing.nameEn})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={cn('inline-flex w-7 h-7 items-center justify-center rounded-full text-xs font-bold', ewgColor(ing.ewg))}>{ing.ewg}</span>
                      <Badge variant={safetyBadge(ing.safety)} size="sm">{ing.safety}</Badge>
                    </div>
                  </div>
                  {ing.limit !== '제한 없음' && <p className="text-xs text-cream-600 dark:text-cream-400">제한: {ing.limit}</p>}
                  {ing.interaction !== '없음' && <p className="text-xs text-yellow-600">상호작용: {ing.interaction}</p>}
                  {ing.alt !== '-' && <p className="text-xs text-emerald-600">대체: {ing.alt}</p>}
                </GlassCard>
              ))}
            </div>

            <GlassCard level="subtle" padding="sm" className="border-l-4 border-yellow-500">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" />
                <p className="text-xs text-cream-700 dark:text-cream-300">
                  <strong>주의:</strong> 레티놀과 살리실산의 병용은 피부 자극을 유발할 수 있습니다. EU 수출 시 레티놀 농도 0.3% 이하로 조정을 권장합니다.
                </p>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ComplianceDemo() {
  const [selected, setSelected] = useState<string[]>(['US', 'EU', 'JP']);
  const [analyzed, setAnalyzed] = useState(false);
  const [loading, setLoading] = useState(false);

  function toggle(code: string) {
    setSelected((prev) => prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]);
    setAnalyzed(false);
  }

  function runCheck() { setLoading(true); setTimeout(() => { setLoading(false); setAnalyzed(true); }, 1800); }

  const statusConfig = { pass: { icon: CheckCircle2, badge: 'emerald' as const, text: '적합' }, caution: { icon: AlertTriangle, badge: 'warning' as const, text: '주의' }, fail: { icon: XCircle, badge: 'error' as const, text: '부적합' } };

  const filtered = complianceCountries.filter((c) => selected.includes(c.code));

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-cream-800 dark:text-cream-200 mb-3" style={{ fontFamily: 'var(--font-body)' }}>대상 국가 선택</label>
        <div className="flex flex-wrap gap-2">
          {complianceCountries.map((c) => (
            <button key={c.code} onClick={() => toggle(c.code)} className={cn('flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all border', selected.includes(c.code) ? 'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' : 'border-cream-300 dark:border-dark-600 text-cream-600 dark:text-cream-400 hover:border-cream-400')}>
              <span className="text-lg">{c.flag}</span>
              <span>{c.name}</span>
            </button>
          ))}
        </div>
      </div>
      <GlassButton variant="primary" size="lg" onClick={runCheck} loading={loading} icon={<Shield className="w-4 h-4" />} disabled={selected.length === 0} className="w-full sm:w-auto">
        {loading ? '규제 검토 중...' : '규제 적합성 검토'}
      </GlassButton>

      <AnimatePresence>
        {analyzed && filtered.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
            {filtered.map((c) => {
              const cfg = statusConfig[c.status];
              const Icon = cfg.icon;
              return (
                <GlassCard key={c.code} level="subtle" padding="md">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{c.flag}</span>
                      <span className="font-semibold text-cream-900 dark:text-cream-100">{c.name}</span>
                    </div>
                    <Badge variant={cfg.badge} size="md" dot>
                      <Icon className="w-3.5 h-3.5 mr-1" />{cfg.text}
                    </Badge>
                  </div>
                  {c.issues.length > 0 && (
                    <ul className="space-y-1 mb-3">
                      {c.issues.map((issue) => (
                        <li key={issue} className="flex items-start gap-2 text-xs text-cream-700 dark:text-cream-300">
                          <AlertTriangle className="w-3.5 h-3.5 text-yellow-500 shrink-0 mt-0.5" />{issue}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="grid grid-cols-3 gap-3 text-xs">
                    <div><span className="text-cream-500 block">필요 조치</span><span className="text-cream-800 dark:text-cream-200 font-medium">{c.mods}</span></div>
                    <div><span className="text-cream-500 block">예상 기간</span><span className="text-cream-800 dark:text-cream-200 font-medium">{c.timeline}</span></div>
                    <div><span className="text-cream-500 block">예상 비용</span><span className="text-cream-800 dark:text-cream-200 font-medium">{c.cost}</span></div>
                  </div>
                </GlassCard>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DocumentDemo() {
  const [selectedDoc, setSelectedDoc] = useState('pif');
  const [generated, setGenerated] = useState(false);
  const [loading, setLoading] = useState(false);

  function generate() { setLoading(true); setTimeout(() => { setLoading(false); setGenerated(true); }, 2000); }

  const chosen = docTypes.find((d) => d.id === selectedDoc)!;

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-cream-800 dark:text-cream-200 mb-3" style={{ fontFamily: 'var(--font-body)' }}>문서 유형 선택</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {docTypes.map((d) => (
            <button key={d.id} onClick={() => { setSelectedDoc(d.id); setGenerated(false); }} className={cn('flex flex-col items-start px-3 py-2.5 rounded-xl text-left text-sm transition-all border', selectedDoc === d.id ? 'border-champagne-500 bg-champagne-500/10 text-champagne-700 dark:text-champagne-300' : 'border-cream-300 dark:border-dark-600 text-cream-600 dark:text-cream-400 hover:border-cream-400')}>
              <span className="font-medium text-xs">{d.name}</span>
              <Badge variant="default" size="sm" className="mt-1">{d.region}</Badge>
            </button>
          ))}
        </div>
      </div>

      <GlassCard level="subtle" padding="md">
        <h4 className="text-sm font-semibold text-cream-900 dark:text-cream-100 mb-2">제품 정보 (샘플)</h4>
        <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs text-cream-600 dark:text-cream-400">
          <div><span className="text-cream-500">제품명:</span> Premium Hydrating Serum</div>
          <div><span className="text-cream-500">카테고리:</span> 스킨케어 / 세럼</div>
          <div><span className="text-cream-500">제조사:</span> CloverBeauty Co., Ltd.</div>
          <div><span className="text-cream-500">용량:</span> 30ml</div>
        </div>
      </GlassCard>

      <GlassButton variant="gold" size="lg" onClick={generate} loading={loading} icon={<FileText className="w-4 h-4" />} className="w-full sm:w-auto">
        {loading ? '문서 생성 중...' : `${chosen.name} 생성`}
      </GlassButton>

      <AnimatePresence>
        {generated && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
            <GlassCard level="card" padding="md" glow="gold">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="font-semibold text-cream-900 dark:text-cream-100 text-sm">{chosen.name}</h4>
                  <p className="text-xs text-cream-500">Generated for Premium Hydrating Serum</p>
                </div>
                <GlassButton variant="outline" size="sm" icon={<Download className="w-3.5 h-3.5" />}>다운로드</GlassButton>
              </div>
              <div className="space-y-2">
                {docSections.map((sec, i) => (
                  <div key={i} className="flex items-center gap-3 py-2 border-b border-cream-200/30 dark:border-dark-700/30 last:border-0">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="text-sm text-cream-700 dark:text-cream-300">{sec}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-cream-500">
                <Lock className="w-3.5 h-3.5" />
                <span>문서는 암호화되어 안전하게 보관됩니다</span>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TranslationDemo() {
  const [targetLang, setTargetLang] = useState('en');
  const [translated, setTranslated] = useState(false);
  const [loading, setLoading] = useState(false);

  function runTranslate() { setLoading(true); setTimeout(() => { setLoading(false); setTranslated(true); }, 1600); }

  const result = translationResults[targetLang];

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-cream-800 dark:text-cream-200 mb-2" style={{ fontFamily: 'var(--font-body)' }}>원문 (한국어)</label>
        <GlassCard level="subtle" padding="sm">
          <p className="text-sm text-cream-800 dark:text-cream-200 leading-relaxed">{sampleKorean}</p>
        </GlassCard>
      </div>
      <div>
        <label className="block text-sm font-medium text-cream-800 dark:text-cream-200 mb-3" style={{ fontFamily: 'var(--font-body)' }}>번역 대상 언어</label>
        <div className="flex flex-wrap gap-2">
          {translationLanguages.map((lang) => (
            <button key={lang.code} onClick={() => { setTargetLang(lang.code); setTranslated(false); }} className={cn('flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all border', targetLang === lang.code ? 'border-blue-500 bg-blue-500/10 text-blue-700 dark:text-blue-300' : 'border-cream-300 dark:border-dark-600 text-cream-600 dark:text-cream-400 hover:border-cream-400')}>
              <span className="text-lg">{lang.flag}</span><span>{lang.name}</span>
            </button>
          ))}
        </div>
      </div>
      <GlassButton variant="primary" size="lg" onClick={runTranslate} loading={loading} icon={<Languages className="w-4 h-4" />} className="w-full sm:w-auto">
        {loading ? '번역 중...' : '번역 실행'}
      </GlassButton>

      <AnimatePresence>
        {translated && result && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
            {[
              { label: '직역', text: result.literal, color: 'border-cream-300 dark:border-dark-600' },
              { label: '현지화 마케팅 카피', text: result.marketing, color: 'border-emerald-500' },
              { label: '규제 적합 라벨 텍스트', text: result.label, color: 'border-blue-500' },
            ].map((item) => (
              <GlassCard key={item.label} level="subtle" padding="sm" className={cn('border-l-4', item.color)}>
                <Badge variant="default" size="sm" className="mb-2">{item.label}</Badge>
                <p className="text-sm text-cream-800 dark:text-cream-200 leading-relaxed">{item.text}</p>
              </GlassCard>
            ))}
            <GlassCard level="subtle" padding="sm" className="border-l-4 border-yellow-500">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold text-cream-800 dark:text-cream-200">문화적 적응 노트</span>
                  <p className="text-xs text-cream-600 dark:text-cream-400 mt-1">{result.note}</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MarketDemo() {
  const [region, setRegion] = useState('us');
  const [analyzed, setAnalyzed] = useState(false);
  const [loading, setLoading] = useState(false);

  function runAnalysis() { setLoading(true); setTimeout(() => { setLoading(false); setAnalyzed(true); }, 2000); }

  const regions = [
    { code: 'us', flag: '🇺🇸', name: '미국' },
    { code: 'jp', flag: '🇯🇵', name: '일본' },
    { code: 'eu', flag: '🇪🇺', name: 'EU' },
  ];

  const data = marketData[region];

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-cream-800 dark:text-cream-200 mb-3" style={{ fontFamily: 'var(--font-body)' }}>분석 대상 시장</label>
        <div className="flex flex-wrap gap-2">
          {regions.map((r) => (
            <button key={r.code} onClick={() => { setRegion(r.code); setAnalyzed(false); }} className={cn('flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all border', region === r.code ? 'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' : 'border-cream-300 dark:border-dark-600 text-cream-600 dark:text-cream-400 hover:border-cream-400')}>
              <span className="text-lg">{r.flag}</span><span>{r.name}</span>
            </button>
          ))}
        </div>
      </div>
      <GlassButton variant="primary" size="lg" onClick={runAnalysis} loading={loading} icon={<BarChart3 className="w-4 h-4" />} className="w-full sm:w-auto">
        {loading ? '시장 분석 중...' : '시장 분석 실행'}
      </GlassButton>

      <AnimatePresence>
        {analyzed && data && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <GlassCard level="subtle" padding="sm" className="text-center">
                <p className="text-xs text-cream-500">시장 규모</p>
                <p className="text-xl font-bold text-cream-900 dark:text-cream-100">{data.size}</p>
              </GlassCard>
              <GlassCard level="subtle" padding="sm" className="text-center">
                <p className="text-xs text-cream-500">성장률</p>
                <p className="text-xl font-bold text-emerald-600">{data.growth}</p>
              </GlassCard>
            </div>

            {/* Bar chart */}
            <GlassCard level="subtle" padding="md">
              <h4 className="text-sm font-semibold text-cream-900 dark:text-cream-100 mb-4">카테고리별 시장 점유율</h4>
              <div className="space-y-3">
                {data.bars.map((bar) => (
                  <div key={bar.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-cream-700 dark:text-cream-300">{bar.label}</span>
                      <span className="text-cream-500">{bar.value}%</span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-cream-200 dark:bg-dark-700 overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${bar.value}%` }} transition={{ duration: 1, ease: 'easeOut' }} className={cn('h-full rounded-full', bar.color)} />
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <GlassCard level="subtle" padding="sm">
                <h4 className="text-xs font-semibold text-cream-900 dark:text-cream-100 mb-2">주요 경쟁사</h4>
                <div className="flex flex-wrap gap-1">{data.competitors.map((c) => <Badge key={c} variant="default" size="sm">{c}</Badge>)}</div>
              </GlassCard>
              <GlassCard level="subtle" padding="sm">
                <h4 className="text-xs font-semibold text-cream-900 dark:text-cream-100 mb-2">소비자 선호</h4>
                <div className="flex flex-wrap gap-1">{data.preferences.map((p) => <Badge key={p} variant="emerald" size="sm">{p}</Badge>)}</div>
              </GlassCard>
              <GlassCard level="subtle" padding="sm">
                <h4 className="text-xs font-semibold text-cream-900 dark:text-cream-100 mb-2">가격대</h4>
                <p className="text-xs text-cream-700 dark:text-cream-300">{data.priceRange}</p>
              </GlassCard>
              <GlassCard level="subtle" padding="sm">
                <h4 className="text-xs font-semibold text-cream-900 dark:text-cream-100 mb-2">유통 채널</h4>
                <div className="flex flex-wrap gap-1">{data.channels.map((ch) => <Badge key={ch} variant="info" size="sm">{ch}</Badge>)}</div>
              </GlassCard>
            </div>

            <GlassCard level="subtle" padding="sm" className="border-l-4 border-emerald-500">
              <div className="flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold text-cream-800 dark:text-cream-200">진입 전략 추천</span>
                  <p className="text-xs text-cream-600 dark:text-cream-400 mt-1">{data.strategy}</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ConceptDemo() {
  const [generated, setGenerated] = useState(false);
  const [loading, setLoading] = useState(false);

  function generate() { setLoading(true); setTimeout(() => { setLoading(false); setGenerated(true); }, 2200); }

  const markets = ['미국', '일본', 'EU'];
  const segments = ['MZ세대', '민감 피부', '안티에이징'];
  const [selMarket, setSelMarket] = useState('미국');
  const [selSeg, setSelSeg] = useState('MZ세대');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-cream-800 dark:text-cream-200 mb-2" style={{ fontFamily: 'var(--font-body)' }}>타겟 시장</label>
          <div className="flex flex-wrap gap-2">
            {markets.map((m) => (
              <button key={m} onClick={() => { setSelMarket(m); setGenerated(false); }} className={cn('px-3 py-2 rounded-xl text-sm font-medium transition-all border', selMarket === m ? 'border-orange-500 bg-orange-500/10 text-orange-700 dark:text-orange-300' : 'border-cream-300 dark:border-dark-600 text-cream-600 dark:text-cream-400 hover:border-cream-400')}>{m}</button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-cream-800 dark:text-cream-200 mb-2" style={{ fontFamily: 'var(--font-body)' }}>소비자 세그먼트</label>
          <div className="flex flex-wrap gap-2">
            {segments.map((s) => (
              <button key={s} onClick={() => { setSelSeg(s); setGenerated(false); }} className={cn('px-3 py-2 rounded-xl text-sm font-medium transition-all border', selSeg === s ? 'border-orange-500 bg-orange-500/10 text-orange-700 dark:text-orange-300' : 'border-cream-300 dark:border-dark-600 text-cream-600 dark:text-cream-400 hover:border-cream-400')}>{s}</button>
            ))}
          </div>
        </div>
      </div>
      <GlassButton variant="gold" size="lg" onClick={generate} loading={loading} icon={<Lightbulb className="w-4 h-4" />} className="w-full sm:w-auto">
        {loading ? 'AI 추천 생성 중...' : '제품 컨셉 추천 받기'}
      </GlassButton>

      <AnimatePresence>
        {generated && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-5 h-5 text-champagne-500" />
              <span className="text-sm font-semibold text-champagne-600">AI 추천 제품 컨셉 3종</span>
            </div>
            {conceptResults.map((c, i) => (
              <GlassCard key={i} level="subtle" padding="md" hoverable>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-cream-900 dark:text-cream-100 text-sm">{c.name}</h4>
                    <p className="text-xs text-cream-500">{c.nameKo}</p>
                  </div>
                  <Badge variant="gold" size="sm">{c.price}</Badge>
                </div>
                <div className="space-y-2 text-xs">
                  <div><span className="text-cream-500 font-medium">핵심 성분:</span> <span className="text-cream-700 dark:text-cream-300">{c.ingredients}</span></div>
                  <div><span className="text-cream-500 font-medium">패키징:</span> <span className="text-cream-700 dark:text-cream-300">{c.packaging}</span></div>
                  <div className="mt-2 pt-2 border-t border-cream-200/30 dark:border-dark-700/30">
                    <span className="text-cream-500 font-medium">USP:</span> <span className="text-emerald-700 dark:text-emerald-300 font-medium">{c.usp}</span>
                  </div>
                </div>
              </GlassCard>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const toolDemos: Record<string, React.ReactNode> = {
  ingredients: <IngredientDemo />,
  compliance: <ComplianceDemo />,
  documents: <DocumentDemo />,
  translation: <TranslationDemo />,
  market: <MarketDemo />,
  concept: <ConceptDemo />,
};

/* ================================================================
   MAIN PAGE COMPONENT
   ================================================================ */

export default function AIToolsPage() {
  const [activeTool, setActiveTool] = useState('ingredients');

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <MeshBackground withGold />
      <Navbar />

      <main>
        {/* ── HERO ── */}
        <section className="relative flex min-h-[85dvh] items-center justify-center px-6 pt-28 pb-20">
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -top-32 left-1/4 h-[480px] w-[480px] rounded-full bg-emerald-500/[0.07] blur-[100px] animate-pulse" />
            <div className="absolute top-1/3 -right-24 h-[400px] w-[400px] rounded-full bg-rose-400/[0.06] blur-[100px] animate-pulse [animation-delay:1s]" />
            <div className="absolute -bottom-20 left-1/3 h-[360px] w-[360px] rounded-full bg-champagne-400/[0.05] blur-[100px] animate-pulse [animation-delay:2s]" />
          </div>

          {/* Floating sparkle particles */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full bg-champagne-400/60"
                style={{ left: `${10 + (i * 7.3) % 80}%`, top: `${15 + (i * 11.7) % 60}%` }}
                animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3], scale: [0.8, 1.2, 0.8] }}
                transition={{ duration: 3 + (i % 3), repeat: Infinity, delay: i * 0.4, ease: 'easeInOut' }}
              />
            ))}
          </div>

          <div className="relative z-10 mx-auto max-w-4xl text-center">
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}>
              <Badge variant="gold" size="lg" dot className="mb-8">
                AI-Powered K-Beauty Agent
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeUp} initial="hidden" animate="visible" custom={1}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.15] tracking-tight text-cream-900 dark:text-cream-50"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <GradientText variant="premium" as="span">AI 뷰티 에이전트</GradientText>
            </motion.h1>

            <motion.p
              variants={fadeUp} initial="hidden" animate="visible" custom={2}
              className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-cream-600 dark:text-cream-400"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              인공지능이 K-뷰티 브랜드의 글로벌 성공을 돕습니다.
              <br className="hidden sm:block" />
              성분 분석부터 규제 검토, 문서 생성, 시장 분석까지 -- 한 곳에서.
            </motion.p>

            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={3} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <GlassButton variant="primary" size="xl" icon={<Play className="w-5 h-5" />} className="min-w-[200px] shadow-xl shadow-emerald-600/25" onClick={() => document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' })}>
                도구 체험하기
              </GlassButton>
              <Link href={ROUTES.AUTH.REGISTER}>
                <GlassButton variant="outline" size="xl" icon={<ArrowRight className="w-5 h-5" />} iconPosition="right" className="min-w-[200px]">
                  무료로 시작하기
                </GlassButton>
              </Link>
            </motion.div>

            {/* Hero stats */}
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={4} className="mt-16">
              <GlassCard level="elevated" padding="lg" className="inline-block w-full max-w-3xl">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
                  {heroStats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                      <div key={stat.label} className="text-center">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-2">
                          <Icon className="w-5 h-5 text-emerald-500" />
                        </div>
                        <span className="block text-2xl sm:text-3xl font-bold text-cream-900 dark:text-cream-50" style={{ fontFamily: 'var(--font-display)' }}>
                          <CountUp target={stat.value} suffix={stat.suffix} />
                        </span>
                        <span className="text-xs text-cream-500">{stat.label}</span>
                      </div>
                    );
                  })}
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </section>

        {/* ── AI TOOLS SECTION ── */}
        <AnimatedSection id="tools" className="px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl">
            <motion.div variants={fadeUp} custom={0} className="text-center mb-16">
              <Badge variant="emerald" size="md" className="mb-4">AI Tools</Badge>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cream-900 dark:text-cream-50" style={{ fontFamily: 'var(--font-display)' }}>
                6가지{' '}<GradientText variant="emerald" as="span">AI 도구</GradientText>
              </h2>
              <p className="mt-4 text-base sm:text-lg text-cream-600 dark:text-cream-400 max-w-xl mx-auto" style={{ fontFamily: 'var(--font-body)' }}>
                각 도구를 선택하고 인터랙티브 데모를 체험해보세요
              </p>
            </motion.div>

            {/* Tool selector tabs */}
            <motion.div variants={fadeUp} custom={1} className="mb-8">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {tools.map((tool) => {
                  const Icon = tool.icon;
                  const isActive = activeTool === tool.id;
                  return (
                    <button
                      key={tool.id}
                      onClick={() => setActiveTool(tool.id)}
                      className={cn(
                        'relative flex flex-col items-center text-center px-3 py-4 rounded-2xl transition-all duration-300 border',
                        isActive
                          ? 'border-emerald-500/50 bg-emerald-500/10 shadow-lg shadow-emerald-500/10'
                          : 'border-cream-200/50 dark:border-dark-600/50 hover:border-cream-300 dark:hover:border-dark-500 hover:bg-cream-100/50 dark:hover:bg-dark-800/50'
                      )}
                    >
                      {isActive && (
                        <motion.div layoutId="active-tool-indicator" className="absolute inset-0 rounded-2xl border-2 border-emerald-500/60" transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }} />
                      )}
                      <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center mb-2 bg-gradient-to-br', tool.gradient)}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <span className={cn('text-xs font-semibold', isActive ? 'text-emerald-700 dark:text-emerald-300' : 'text-cream-700 dark:text-cream-300')}>{tool.title}</span>
                      <Badge variant={tool.badgeVariant} size="sm" className="mt-1.5">{tool.badgeText}</Badge>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Active tool demo panel */}
            <motion.div variants={fadeUp} custom={2}>
              <GlassCard level="elevated" glow={tools.find((t) => t.id === activeTool)?.glow || 'none'} padding="lg">
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-1">
                    {(() => { const t = tools.find((t) => t.id === activeTool)!; const Icon = t.icon; return <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br', t.gradient)}><Icon className="w-4 h-4 text-white" /></div>; })()}
                    <h3 className="text-xl font-bold text-cream-900 dark:text-cream-50" style={{ fontFamily: 'var(--font-display)' }}>
                      {tools.find((t) => t.id === activeTool)?.title}
                    </h3>
                  </div>
                  <p className="text-sm text-cream-500 ml-11">{tools.find((t) => t.id === activeTool)?.subtitle}</p>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div key={activeTool} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
                    {toolDemos[activeTool]}
                  </motion.div>
                </AnimatePresence>
              </GlassCard>
            </motion.div>
          </div>
        </AnimatedSection>

        {/* ── HOW AI WORKS ── */}
        <AnimatedSection id="pipeline" className="px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl">
            <motion.div variants={fadeUp} custom={0} className="text-center mb-16">
              <Badge variant="gold" size="md" className="mb-4">How It Works</Badge>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cream-900 dark:text-cream-50" style={{ fontFamily: 'var(--font-display)' }}>
                AI는 이렇게{' '}<GradientText variant="gold" as="span">작동합니다</GradientText>
              </h2>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {pipelineSteps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <motion.div key={step.title} variants={fadeUp} custom={i + 1}>
                    <GlassCard level="card" hoverable padding="lg" className="h-full flex flex-col items-center text-center relative">
                      {i < pipelineSteps.length - 1 && (
                        <div className="hidden lg:block absolute top-12 -right-4 w-8 h-px bg-gradient-to-r from-cream-300 to-transparent dark:from-dark-600" aria-hidden="true" />
                      )}
                      <div className="w-16 h-16 rounded-full bg-champagne-500/10 flex items-center justify-center mb-5 relative">
                        <span className="text-xl font-bold text-champagne-600" style={{ fontFamily: 'var(--font-display)' }}>0{i + 1}</span>
                        <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-champagne-500/10 flex items-center justify-center">
                          <Icon className="w-3.5 h-3.5 text-champagne-500" />
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-cream-900 dark:text-cream-50 mb-2" style={{ fontFamily: 'var(--font-display)' }}>{step.title}</h3>
                      <p className="text-sm leading-relaxed text-cream-600 dark:text-cream-400" style={{ fontFamily: 'var(--font-body)' }}>{step.desc}</p>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </AnimatedSection>

        {/* ── AI ACCURACY & TRUST ── */}
        <AnimatedSection id="trust" className="px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl">
            <motion.div variants={fadeUp} custom={0} className="text-center mb-16">
              <Badge variant="emerald" size="md" className="mb-4">Trust & Accuracy</Badge>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cream-900 dark:text-cream-50" style={{ fontFamily: 'var(--font-display)' }}>
                신뢰할 수 있는{' '}<GradientText variant="emerald" as="span">AI 분석</GradientText>
              </h2>
              <p className="mt-4 text-base text-cream-600 dark:text-cream-400 max-w-2xl mx-auto" style={{ fontFamily: 'var(--font-body)' }}>
                AI 분석 결과는 전문가 검토를 거칩니다. 정확성과 보안을 최우선으로 합니다.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                { title: '모델 정확도', value: '98.5%', desc: '10만 건 이상의 화장품 규제 데이터로 학습된 AI 모델', icon: Target, glow: 'emerald' as const },
                { title: '전문가 검증률', value: '100%', desc: '모든 AI 리포트는 해당 분야 전문가의 최종 검증을 거칩니다', icon: Users, glow: 'rose' as const },
                { title: '데이터 보안', value: 'ISO 27001', desc: 'AES-256 암호화, GDPR 준수, 국내 개인정보보호법 준수', icon: Lock, glow: 'gold' as const },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div key={item.title} variants={scaleIn} custom={i + 1}>
                    <GlassCard level="elevated" glow={item.glow} hoverable padding="lg" className="h-full text-center">
                      <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-5">
                        <Icon className="w-7 h-7 text-emerald-500" />
                      </div>
                      <span className="block text-3xl font-bold text-cream-900 dark:text-cream-50 mb-2" style={{ fontFamily: 'var(--font-display)' }}>{item.value}</span>
                      <h3 className="text-base font-semibold text-cream-800 dark:text-cream-200 mb-2">{item.title}</h3>
                      <p className="text-sm text-cream-600 dark:text-cream-400">{item.desc}</p>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>

            {/* Case studies */}
            <motion.div variants={fadeUp} custom={4}>
              <GlassCard level="card" padding="lg">
                <h3 className="text-lg font-bold text-cream-900 dark:text-cream-100 mb-6" style={{ fontFamily: 'var(--font-display)' }}>성공 사례</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { brand: 'GlowLab Korea', result: 'EU 5개국 동시 인증 4주 만에 완료', saved: '처리 시간 73% 단축', badge: 'emerald' as const },
                    { brand: 'Jeju Nature Co.', result: 'FDA + NMPA 규제 검토 1회에 통과', saved: '비용 60% 절감', badge: 'rose' as const },
                    { brand: 'K-Derm Labs', result: 'PIF 문서 자동 생성으로 6개월 단축', saved: '문서 작업 85% 자동화', badge: 'gold' as const },
                  ].map((cs) => (
                    <GlassCard key={cs.brand} level="subtle" padding="md">
                      <Badge variant={cs.badge} size="sm" className="mb-2">{cs.brand}</Badge>
                      <p className="text-sm font-medium text-cream-900 dark:text-cream-100 mb-1">{cs.result}</p>
                      <p className="text-xs text-emerald-600 font-medium">{cs.saved}</p>
                    </GlassCard>
                  ))}
                </div>
              </GlassCard>
            </motion.div>

            {/* Security badges */}
            <motion.div variants={fadeUp} custom={5} className="mt-8 flex flex-wrap items-center justify-center gap-4">
              {['AES-256 암호화', 'GDPR 준수', 'ISO 27001', 'SOC 2 Type II', 'KISA 인증'].map((badge) => (
                <div key={badge} className="flex items-center gap-2 px-4 py-2 rounded-full glass-subtle">
                  <Shield className="w-4 h-4 text-emerald-500" />
                  <span className="text-xs font-medium text-cream-700 dark:text-cream-300">{badge}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </AnimatedSection>

        {/* ── PRICING ── */}
        <AnimatedSection id="pricing" className="px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-6xl">
            <motion.div variants={fadeUp} custom={0} className="text-center mb-16">
              <Badge variant="gold" size="md" className="mb-4">Pricing</Badge>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cream-900 dark:text-cream-50" style={{ fontFamily: 'var(--font-display)' }}>
                AI 도구{' '}<GradientText variant="gold" as="span">요금제</GradientText>
              </h2>
              <p className="mt-4 text-base text-cream-600 dark:text-cream-400 max-w-xl mx-auto" style={{ fontFamily: 'var(--font-body)' }}>
                무료로 시작하고, 필요에 따라 업그레이드하세요
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pricingPlans.map((plan, i) => {
                const Icon = plan.icon;
                const isPro = plan.name === 'Pro';
                return (
                  <motion.div key={plan.name} variants={scaleIn} custom={i + 1}>
                    <GlassCard
                      level={isPro ? 'prominent' : 'card'}
                      glow={isPro ? 'emerald' : 'none'}
                      padding="lg"
                      className={cn('h-full flex flex-col relative', isPro && 'ring-2 ring-emerald-500/50 scale-[1.02]')}
                    >
                      {isPro && (
                        <Badge variant="emerald" size="sm" className="absolute -top-2.5 left-1/2 -translate-x-1/2">추천</Badge>
                      )}
                      <div className={cn('w-12 h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-4', plan.gradient)}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-sm font-medium text-cream-500 uppercase tracking-wider">{plan.name}</h3>
                      <div className="mt-2 mb-1">
                        <span className="text-3xl font-bold text-cream-900 dark:text-cream-100">{plan.price}</span>
                        {plan.period && <span className="text-sm text-cream-500 ml-1">{plan.period}</span>}
                      </div>
                      <ul className="space-y-2.5 mb-8 mt-4 flex-1">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2 text-sm">
                            <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span className="text-cream-700 dark:text-cream-300">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Link href={ROUTES.AUTH.REGISTER}>
                        <GlassButton variant={plan.variant} size="lg" className="w-full">
                          {plan.name === 'Enterprise' ? '문의하기' : '시작하기'}
                        </GlassButton>
                      </Link>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </AnimatedSection>

        {/* ── CTA ── */}
        <AnimatedSection id="cta" className="px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-4xl">
            <motion.div variants={fadeUp} custom={0}>
              <GlassCard level="prominent" glow="emerald" padding="xl" className="text-center relative overflow-hidden">
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                  <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-emerald-500/[0.08] blur-[80px]" />
                  <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-champagne-500/[0.06] blur-[80px]" />
                </div>
                <div className="relative z-10 py-6 sm:py-10">
                  <motion.div variants={fadeUp} custom={1}>
                    <Badge variant="emerald" size="lg" dot className="mb-6">Get Started Free</Badge>
                  </motion.div>
                  <motion.h2 variants={fadeUp} custom={2} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-cream-900 dark:text-cream-50 mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                    AI와 함께{' '}<GradientText variant="emerald" as="span">글로벌 K-뷰티</GradientText>를
                    <br className="hidden sm:block" />시작하세요
                  </motion.h2>
                  <motion.p variants={fadeUp} custom={3} className="text-base sm:text-lg text-cream-600 dark:text-cream-400 mb-8 max-w-lg mx-auto" style={{ fontFamily: 'var(--font-body)' }}>
                    월 3회 무료 분석으로 AI의 능력을 직접 확인하세요.
                    <br className="hidden sm:block" />
                    지금 가입하면 첫 달 Pro 플랜을 50% 할인된 가격에 이용할 수 있습니다.
                  </motion.p>
                  <motion.div variants={fadeUp} custom={4} className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href={ROUTES.AUTH.REGISTER}>
                      <GlassButton variant="primary" size="xl" icon={<Sparkles className="w-5 h-5" />} className="shadow-xl shadow-emerald-600/25 min-w-[240px]">
                        무료로 시작하기
                      </GlassButton>
                    </Link>
                    <GlassButton variant="outline" size="xl" icon={<Bot className="w-5 h-5" />} onClick={() => document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' })} className="min-w-[240px]">
                      도구 다시 체험하기
                    </GlassButton>
                  </motion.div>
                  <motion.p variants={fadeIn} custom={5} className="mt-5 text-xs text-cream-500" style={{ fontFamily: 'var(--font-body)' }}>
                    카드 등록 없이 시작 &middot; 언제든 취소 가능 &middot; 데이터 안전 보장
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
