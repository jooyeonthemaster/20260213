'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Shield, FlaskConical, Languages, Sparkles,
  ArrowRight, Bot, FileText, TrendingUp,
} from 'lucide-react';
import { GlassCard } from '@/components/atoms/glass-card';
import { GradientText } from '@/components/atoms/gradient-text';
import { Badge } from '@/components/atoms/badge';
import { ROUTES } from '@/lib/constants/routes';

const aiTools = [
  {
    title: '규제 컴플라이언스 체커',
    description: '제품의 성분, 라벨링, 클레임이 대상 국가의 규제를 충족하는지 AI가 자동으로 검토합니다.',
    icon: Shield,
    href: ROUTES.CREATOR.AI_COMPLIANCE,
    gradient: 'from-emerald-500 to-emerald-600',
    glow: 'emerald' as const,
    features: ['FDA / EU / NMPA 규제', '실시간 규제 업데이트', '리스크 평가 리포트'],
    badge: '인기',
  },
  {
    title: '성분 안전성 분석',
    description: '화장품 성분의 안전성을 분석하고, 국가별 사용 제한/금지 여부를 확인합니다.',
    icon: FlaskConical,
    href: ROUTES.CREATOR.AI_INGREDIENTS,
    gradient: 'from-rose-500 to-rose-600',
    glow: 'rose' as const,
    features: ['EWG 안전 등급', '성분 상호작용 분석', '대체 성분 추천'],
    badge: null,
  },
  {
    title: '다국어 번역 & 현지화',
    description: '제품 라벨, 마케팅 문구를 대상 시장에 맞게 전문적으로 번역합니다.',
    icon: Languages,
    href: ROUTES.CREATOR.AI_TRANSLATION,
    gradient: 'from-champagne-500 to-champagne-600',
    glow: 'gold' as const,
    features: ['뷰티 전문 용어 번역', '문화적 뉘앙스 반영', '13개 언어 지원'],
    badge: '신규',
  },
];

const recentResults = [
  { tool: '규제 검토', product: '비건 세럼 3종', result: '적합', date: '2일 전', status: 'compliant' },
  { tool: '성분 분석', product: '나이아신아마이드 10%', result: '주의 1건', date: '3일 전', status: 'caution' },
  { tool: '번역', product: '제품 설명서 (EN)', result: '완료', date: '5일 전', status: 'completed' },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function AIToolsPage() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">
      {/* Header */}
      <motion.div variants={item}>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-champagne-500 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <h1
            className="text-2xl font-bold text-cream-900 dark:text-cream-100"
            style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem' }}
          >
            AI <GradientText variant="premium">에이전트</GradientText> 도구
          </h1>
        </div>
        <p className="text-cream-600 dark:text-cream-400">
          AI가 글로벌 수출의 복잡한 과정을 자동화합니다
        </p>
      </motion.div>

      {/* AI Tool Cards */}
      <motion.div variants={item} className="grid md:grid-cols-3 gap-5">
        {aiTools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link key={tool.title} href={tool.href}>
              <GlassCard
                level="card"
                glow={tool.glow}
                hoverable
                padding="lg"
                className="h-full flex flex-col relative overflow-hidden group"
              >
                {tool.badge && (
                  <Badge
                    variant={tool.badge === '인기' ? 'emerald' : 'gold'}
                    size="sm"
                    className="absolute top-4 right-4"
                  >
                    {tool.badge}
                  </Badge>
                )}
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${tool.gradient} flex items-center justify-center mb-5`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h2
                  className="text-lg font-bold text-cream-900 dark:text-cream-100 mb-2"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {tool.title}
                </h2>
                <p className="text-sm text-cream-600 dark:text-cream-400 mb-4 flex-1">
                  {tool.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {tool.features.map((f) => (
                    <Badge key={f} variant="default" size="sm">
                      {f}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium group-hover:gap-3 transition-all">
                  <span>시작하기</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </GlassCard>
            </Link>
          );
        })}
      </motion.div>

      {/* Recent Results */}
      <motion.div variants={item}>
        <h2
          className="text-lg font-semibold text-cream-900 dark:text-cream-100 mb-4"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          최근 분석 결과
        </h2>
        <GlassCard level="card" padding="none">
          <div className="divide-y divide-[var(--border-color)]">
            {recentResults.map((r, i) => (
              <div
                key={i}
                className="flex items-center justify-between px-5 py-4 hover:bg-cream-200/30 dark:hover:bg-dark-700/30 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-cream-200 dark:bg-dark-700 flex items-center justify-center">
                    <FileText className="w-4 h-4 text-cream-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-cream-900 dark:text-cream-100">
                      {r.product}
                    </p>
                    <p className="text-xs text-cream-500">{r.tool}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge
                    variant={
                      r.status === 'compliant'
                        ? 'emerald'
                        : r.status === 'caution'
                          ? 'warning'
                          : 'default'
                    }
                    size="sm"
                    dot
                  >
                    {r.result}
                  </Badge>
                  <span className="text-xs text-cream-500">{r.date}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Usage stats */}
      <motion.div variants={item} className="grid grid-cols-3 gap-4">
        {[
          { label: '이번 달 분석', value: '12', icon: TrendingUp },
          { label: '남은 크레딧', value: '847', icon: Sparkles },
          { label: '절감 시간', value: '~48h', icon: Bot },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <GlassCard key={s.label} level="subtle" padding="md" className="text-center">
              <Icon className="w-5 h-5 text-emerald-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-cream-900 dark:text-cream-100">
                {s.value}
              </p>
              <p className="text-xs text-cream-500 mt-1">{s.label}</p>
            </GlassCard>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
