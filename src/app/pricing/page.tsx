'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Sparkles, Zap, Crown, Building2, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { GlassCard } from '@/components/atoms/glass-card';
import { GlassButton } from '@/components/atoms/glass-button';
import { GradientText } from '@/components/atoms/gradient-text';
import { Badge } from '@/components/atoms/badge';
import { MeshBackground } from '@/components/atoms/mesh-background';
import { Navbar } from '@/components/organisms/navbar';
import { Footer } from '@/components/organisms/footer';
import { ROUTES } from '@/lib/constants/routes';

const plans = [
  {
    name: 'Free',
    nameKo: '무료',
    price: '₩0',
    period: '영구 무료',
    description: '브랜드 런칭을 시작하는 분들께',
    icon: Sparkles,
    gradient: 'from-cream-400 to-cream-500',
    glow: 'none' as const,
    features: [
      '전문가 프로필 열람',
      '프로젝트 1개 생성',
      'AI 도구 월 3회',
      '기본 메시지 기능',
      '커뮤니티 접근',
    ],
    cta: '무료로 시작하기',
    ctaVariant: 'outline' as const,
    popular: false,
  },
  {
    name: 'Starter',
    nameKo: '스타터',
    price: '₩49,000',
    period: '/ 월',
    description: '본격적인 브랜드 런칭을 위한 필수 플랜',
    icon: Zap,
    gradient: 'from-emerald-500 to-emerald-600',
    glow: 'emerald' as const,
    features: [
      'Free 플랜의 모든 기능',
      '프로젝트 5개 생성',
      'AI 도구 월 30회',
      '마일스톤 결제 시스템',
      '파일 공유 10GB',
      '이메일 알림',
      '기본 분석 대시보드',
    ],
    cta: '스타터 시작하기',
    ctaVariant: 'primary' as const,
    popular: true,
  },
  {
    name: 'Professional',
    nameKo: '프로',
    price: '₩149,000',
    period: '/ 월',
    description: '성장하는 브랜드를 위한 프리미엄 플랜',
    icon: Crown,
    gradient: 'from-champagne-500 to-champagne-600',
    glow: 'gold' as const,
    features: [
      'Starter 플랜의 모든 기능',
      '무제한 프로젝트',
      'AI 도구 무제한',
      '멀티 마켓 규제 검토',
      '파일 공유 100GB',
      '우선 전문가 매칭',
      '고급 분석 리포트',
      '전담 서포트',
    ],
    cta: '프로 시작하기',
    ctaVariant: 'gold' as const,
    popular: false,
  },
  {
    name: 'Enterprise',
    nameKo: '엔터프라이즈',
    price: '맞춤 견적',
    period: '',
    description: '대규모 브랜드 & 에이전시를 위한 커스텀 플랜',
    icon: Building2,
    gradient: 'from-dark-500 to-dark-700',
    glow: 'none' as const,
    features: [
      'Professional 플랜의 모든 기능',
      '팀/에이전시 계정',
      'API 접근',
      'SSO (Single Sign-On)',
      '커스텀 워크플로우',
      '전용 계정 매니저',
      'SLA 보장',
      '온보딩 교육',
    ],
    cta: '문의하기',
    ctaVariant: 'outline' as const,
    popular: false,
  },
];

const faqs = [
  {
    q: '무료 플랜으로 충분히 사용할 수 있나요?',
    a: '네, 무료 플랜으로 전문가 검색과 프로젝트 1개 관리가 가능합니다. 본격적인 프로젝트 진행 시 스타터 플랜을 추천드립니다.',
  },
  {
    q: '플랜은 언제든 변경할 수 있나요?',
    a: '네, 언제든 업그레이드 또는 다운그레이드가 가능합니다. 업그레이드 시 즉시 적용되며, 다운그레이드는 다음 결제일부터 적용됩니다.',
  },
  {
    q: '전문가 수수료는 어떻게 되나요?',
    a: '전문가 매칭 수수료는 프로젝트 금액의 10~20%이며, 전문가 등급에 따라 차등 적용됩니다. 플랫폼 구독료와는 별개입니다.',
  },
  {
    q: '연간 결제 할인이 있나요?',
    a: '네, 연간 결제 시 20% 할인이 적용됩니다. 스타터 ₩39,200/월, 프로 ₩119,200/월로 이용 가능합니다.',
  },
];

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <MeshBackground />
      <main className="flex-1 pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div variants={container} initial="hidden" animate="show">
            {/* Header */}
            <motion.div variants={item} className="text-center mb-16">
              <Badge variant="emerald" size="md" className="mb-4">요금제</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-cream-900 dark:text-cream-100 mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                브랜드의 성장에 맞는{' '}
                <GradientText variant="premium">플랜</GradientText>을 선택하세요
              </h1>
              <p className="text-lg text-cream-600 max-w-2xl mx-auto">
                무료로 시작하고, 비즈니스가 성장함에 따라 업그레이드하세요.
                모든 플랜에 14일 무료 체험이 포함됩니다.
              </p>
            </motion.div>

            {/* Plans */}
            <motion.div variants={item} className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
              {plans.map((plan) => {
                const Icon = plan.icon;
                return (
                  <GlassCard
                    key={plan.name}
                    level={plan.popular ? 'prominent' : 'card'}
                    glow={plan.glow}
                    padding="lg"
                    className={cn('relative flex flex-col', plan.popular && 'ring-2 ring-emerald-500/50 scale-[1.02]')}
                  >
                    {plan.popular && (
                      <Badge variant="emerald" size="sm" className="absolute -top-2.5 left-1/2 -translate-x-1/2">
                        가장 인기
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

                    <Link href={ROUTES.AUTH.REGISTER}>
                      <GlassButton variant={plan.ctaVariant} size="lg" className="w-full">
                        {plan.cta}
                      </GlassButton>
                    </Link>
                  </GlassCard>
                );
              })}
            </motion.div>

            {/* FAQ */}
            <motion.div variants={item} className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold text-cream-900 dark:text-cream-100 text-center mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
                자주 묻는 질문
              </h2>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <GlassCard key={faq.q} level="subtle" padding="md">
                    <h3 className="text-sm font-semibold text-cream-900 dark:text-cream-100 mb-2">{faq.q}</h3>
                    <p className="text-sm text-cream-600">{faq.a}</p>
                  </GlassCard>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
