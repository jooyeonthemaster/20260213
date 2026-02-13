'use client';

import { motion } from 'framer-motion';
import { Clover, Target, Shield, Globe, Users, Sparkles, Heart } from 'lucide-react';
import { GlassCard } from '@/components/atoms/glass-card';
import { GradientText } from '@/components/atoms/gradient-text';
import { Badge } from '@/components/atoms/badge';
import { MeshBackground } from '@/components/atoms/mesh-background';
import { Navbar } from '@/components/organisms/navbar';
import { Footer } from '@/components/organisms/footer';

const values = [
  {
    icon: Shield,
    title: '신뢰와 투명성',
    description: '엄격한 검증 시스템과 투명한 가격 정책으로 뷰티 외주 시장의 불투명성을 해소합니다.',
  },
  {
    icon: Target,
    title: '전문성',
    description: '각 분야 최고의 전문가들이 모여 브랜드 런칭의 모든 과정을 함께합니다.',
  },
  {
    icon: Globe,
    title: '글로벌 확장',
    description: 'AI 기술로 수출 행정 장벽을 제거하고, K-뷰티의 글로벌 질적 성장을 이끕니다.',
  },
  {
    icon: Heart,
    title: '창업자 중심',
    description: '뷰티 창업자의 런칭 장벽을 완화하고, 꿈을 현실로 만드는 데 집중합니다.',
  },
];

const milestones = [
  { year: '2024', event: 'CloverClub 서비스 기획 시작', detail: 'K-뷰티 외주 시장의 문제점 분석 및 솔루션 설계' },
  { year: '2025', event: '베타 서비스 런칭', detail: '첫 100명의 전문가 검증 및 50개 프로젝트 성공' },
  { year: '2025', event: 'AI 에이전트 서비스 도입', detail: '규제 컴플라이언스, 성분 분석, 번역 AI 도구 출시' },
  { year: '2026', event: '글로벌 확장', detail: '일본, 중국, 동남아 시장 대응 서비스 확대' },
];

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <MeshBackground />
      <main className="flex-1 pt-32 pb-20">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div variants={container} initial="hidden" animate="show">
            {/* Hero */}
            <motion.div variants={item} className="text-center mb-20">
              <div className="w-16 h-16 rounded-2xl bg-emerald-600 flex items-center justify-center mx-auto mb-6">
                <Clover className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-cream-900 dark:text-cream-100 mb-6" style={{ fontFamily: 'var(--font-display)' }}>
                K-뷰티의{' '}
                <GradientText variant="premium">새로운 생태계</GradientText>를<br />
                만들어갑니다
              </h1>
              <p className="text-lg text-cream-600 max-w-2xl mx-auto leading-relaxed">
                클로버클럽은 K-뷰티 수출 102억 달러 시대, 1인 셀러와 인디 브랜드가
                최고의 전문가와 함께 글로벌 시장에 도전할 수 있도록 돕는
                올인원 엑셀러레이팅 플랫폼입니다.
              </p>
            </motion.div>

            {/* Problem & Solution */}
            <motion.div variants={item} className="grid md:grid-cols-2 gap-6 mb-20">
              <GlassCard level="card" padding="lg" glow="rose">
                <Badge variant="rose" size="md" className="mb-4">문제</Badge>
                <h2 className="text-xl font-bold text-cream-900 dark:text-cream-100 mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                  폐쇄적인 뷰티 외주 시장
                </h2>
                <ul className="space-y-3 text-sm text-cream-600">
                  <li className="flex gap-2">• 정보 비대칭을 악용한 재하청 및 상업적 상술 만연</li>
                  <li className="flex gap-2">• 검증되지 않은 전문가로 인한 품질 저하 리스크</li>
                  <li className="flex gap-2">• 복잡한 글로벌 규제로 인한 수출 장벽</li>
                  <li className="flex gap-2">• 체계적이지 않은 프로젝트 관리로 런칭 지연</li>
                </ul>
              </GlassCard>
              <GlassCard level="card" padding="lg" glow="emerald">
                <Badge variant="emerald" size="md" className="mb-4">솔루션</Badge>
                <h2 className="text-xl font-bold text-cream-900 dark:text-cream-100 mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                  클로버클럽의 답
                </h2>
                <ul className="space-y-3 text-sm text-cream-600">
                  <li className="flex gap-2">• 엄격한 검증 시스템을 통과한 드림팀 전문가 풀</li>
                  <li className="flex gap-2">• 표준화된 워크플로우와 마일스톤 기반 프로젝트 관리</li>
                  <li className="flex gap-2">• AI 에이전트가 각국 규제, 성분 검토, 번역을 자동화</li>
                  <li className="flex gap-2">• 에스크로 결제로 안전한 거래 보장</li>
                </ul>
              </GlassCard>
            </motion.div>

            {/* Values */}
            <motion.div variants={item} className="mb-20">
              <h2 className="text-2xl font-bold text-cream-900 dark:text-cream-100 text-center mb-10" style={{ fontFamily: 'var(--font-heading)' }}>
                우리의 가치
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {values.map((value) => {
                  const Icon = value.icon;
                  return (
                    <GlassCard key={value.title} level="subtle" padding="md" hoverable className="text-center">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-6 h-6 text-emerald-600" />
                      </div>
                      <h3 className="text-base font-semibold text-cream-900 dark:text-cream-100 mb-2">{value.title}</h3>
                      <p className="text-sm text-cream-600 leading-relaxed">{value.description}</p>
                    </GlassCard>
                  );
                })}
              </div>
            </motion.div>

            {/* Timeline */}
            <motion.div variants={item} className="mb-20">
              <h2 className="text-2xl font-bold text-cream-900 dark:text-cream-100 text-center mb-10" style={{ fontFamily: 'var(--font-heading)' }}>
                우리의 여정
              </h2>
              <div className="space-y-0 relative">
                <div className="absolute left-[19px] top-2 bottom-2 w-px bg-cream-300 dark:bg-dark-600" />
                {milestones.map((ms, i) => (
                  <div key={i} className="flex gap-5 pb-8 relative">
                    <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center shrink-0 z-10 text-white text-xs font-bold">
                      {ms.year.slice(2)}
                    </div>
                    <GlassCard level="subtle" padding="md" className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="emerald" size="sm">{ms.year}</Badge>
                        <h3 className="font-semibold text-cream-900 dark:text-cream-100">{ms.event}</h3>
                      </div>
                      <p className="text-sm text-cream-600">{ms.detail}</p>
                    </GlassCard>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div variants={item}>
              <GlassCard level="prominent" glow="emerald" padding="xl">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                  {[
                    { value: '500+', label: '검증된 전문가' },
                    { value: '1,200+', label: '성공 프로젝트' },
                    { value: '40+', label: '수출 대상국' },
                    { value: '98%', label: '고객 만족도' },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <p className="text-3xl font-bold text-cream-900 dark:text-cream-100">{stat.value}</p>
                      <p className="text-sm text-cream-600 mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
