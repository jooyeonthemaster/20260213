'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search, BookOpen, Users, CreditCard, Bot, Shield, MessageCircle,
  ChevronDown, ChevronRight, ExternalLink, Mail, Phone, Clock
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

const categories = [
  { icon: BookOpen, title: '시작하기', description: '회원가입, 프로필 설정, 첫 프로젝트', count: 12 },
  { icon: Users, title: '전문가 매칭', description: '전문가 검색, 평가, 계약', count: 8 },
  { icon: CreditCard, title: '결제 & 환불', description: '에스크로, 마일스톤 결제, 환불', count: 15 },
  { icon: Bot, title: 'AI 도구', description: '규제 검토, 성분 분석, 번역', count: 10 },
  { icon: Shield, title: '보안 & 개인정보', description: '계정 보안, 데이터 보호', count: 6 },
  { icon: MessageCircle, title: '커뮤니케이션', description: '메시지, 알림, 파일 공유', count: 7 },
];

const popularQuestions = [
  {
    category: '시작하기',
    q: '전문가 검증은 어떤 과정을 거치나요?',
    a: '클로버클럽의 전문가 검증은 3단계로 진행됩니다. 1) 신원 확인 (정부 발급 ID 인증), 2) 전문성 검증 (자격증, 포트폴리오, 경력 확인), 3) 면접 심사 (전문 심사위원의 역량 평가). Premium 등급의 전문가는 모든 단계를 통과한 최상위 전문가입니다.',
  },
  {
    category: '결제',
    q: '에스크로 결제는 어떻게 작동하나요?',
    a: '마일스톤별로 금액이 에스크로(임치) 계정에 보관됩니다. 전문가가 결과물을 제출하고 크리에이터가 승인하면 자동으로 전문가에게 지급됩니다. 14일 내 응답이 없으면 자동 승인됩니다. 분쟁 발생 시 중재 프로세스가 진행됩니다.',
  },
  {
    category: 'AI 도구',
    q: 'AI 규제 검토 결과는 얼마나 정확한가요?',
    a: 'AI 규제 검토 결과에는 신뢰도 점수(Confidence Score)가 함께 제공됩니다. 일반적으로 90% 이상의 정확도를 보이지만, 최종 의사결정은 반드시 규제 전문가의 확인을 거치시기 바랍니다. 각 결과에는 참조 규정 출처가 함께 제공됩니다.',
  },
  {
    category: '전문가',
    q: '전문가에게 불만이 있을 경우 어떻게 하나요?',
    a: '먼저 전문가와 직접 소통을 시도해 주세요. 해결되지 않으면 프로젝트 내 "분쟁 신청" 버튼을 통해 중재를 요청할 수 있습니다. 클로버클럽 운영팀이 7일 이내에 양측 의견을 검토하고 공정한 결정을 내립니다.',
  },
  {
    category: '결제',
    q: '환불 정책은 어떻게 되나요?',
    a: '미시작 마일스톤은 전액 환불이 가능합니다. 진행중인 마일스톤은 작업 진행 정도에 따라 부분 환불이 결정됩니다. 플랫폼 구독료는 결제일로부터 7일 이내 환불 가능합니다.',
  },
];

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemAnim = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function HelpPage() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <MeshBackground />
      <main className="flex-1 pt-32 pb-20">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div variants={container} initial="hidden" animate="show">
            {/* Header */}
            <motion.div variants={itemAnim} className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-cream-900 dark:text-cream-100 mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                어떻게 <GradientText variant="emerald">도와드릴까요</GradientText>?
              </h1>
              <p className="text-lg text-cream-600 mb-8">궁금한 점을 검색하거나 카테고리별로 찾아보세요</p>
              <div className="max-w-xl mx-auto">
                <GlassInput
                  placeholder="질문을 검색하세요..."
                  icon={<Search className="w-5 h-5" />}
                  className="h-14 text-base"
                />
              </div>
            </motion.div>

            {/* Categories */}
            <motion.div variants={itemAnim} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <GlassCard key={cat.title} level="card" hoverable padding="md" className="cursor-pointer group">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-cream-900 dark:text-cream-100">{cat.title}</h3>
                          <ChevronRight className="w-4 h-4 text-cream-400 group-hover:text-emerald-500 transition-colors" />
                        </div>
                        <p className="text-xs text-cream-500 mt-0.5">{cat.description}</p>
                        <Badge variant="default" size="sm" className="mt-2">{cat.count}개 가이드</Badge>
                      </div>
                    </div>
                  </GlassCard>
                );
              })}
            </motion.div>

            {/* FAQ */}
            <motion.div variants={itemAnim} className="mb-16">
              <h2 className="text-2xl font-bold text-cream-900 dark:text-cream-100 text-center mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
                자주 묻는 질문
              </h2>
              <div className="space-y-3">
                {popularQuestions.map((faq, i) => (
                  <GlassCard key={i} level="subtle" padding="none">
                    <button
                      onClick={() => setOpenQuestion(openQuestion === i ? null : i)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left"
                    >
                      <div className="flex items-center gap-3">
                        <Badge variant="emerald" size="sm">{faq.category}</Badge>
                        <span className="text-sm font-medium text-cream-900 dark:text-cream-100">{faq.q}</span>
                      </div>
                      <ChevronDown className={cn(
                        'w-4 h-4 text-cream-400 transition-transform shrink-0 ml-2',
                        openQuestion === i && 'rotate-180'
                      )} />
                    </button>
                    {openQuestion === i && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="px-5 pb-4"
                      >
                        <p className="text-sm text-cream-600 leading-relaxed pl-[calc(theme(spacing.3)+theme(spacing.16))]">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </GlassCard>
                ))}
              </div>
            </motion.div>

            {/* Contact */}
            <motion.div variants={itemAnim}>
              <GlassCard level="prominent" glow="emerald" padding="xl">
                <div className="text-center mb-8">
                  <h2 className="text-xl font-bold text-cream-900 dark:text-cream-100 mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                    더 도움이 필요하신가요?
                  </h2>
                  <p className="text-sm text-cream-600">전문 상담팀이 도와드리겠습니다</p>
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    { icon: MessageCircle, title: '실시간 채팅', desc: '평일 09:00~18:00', action: '채팅 시작하기' },
                    { icon: Mail, title: '이메일', desc: 'support@cloverclub.io', action: '이메일 보내기' },
                    { icon: Phone, title: '전화', desc: '02-1234-5678', action: '전화하기' },
                  ].map((contact) => {
                    const Icon = contact.icon;
                    return (
                      <GlassCard key={contact.title} level="subtle" padding="md" hoverable className="text-center cursor-pointer">
                        <Icon className="w-6 h-6 text-emerald-600 mx-auto mb-3" />
                        <h3 className="font-semibold text-cream-900 dark:text-cream-100 text-sm">{contact.title}</h3>
                        <p className="text-xs text-cream-500 mt-1 mb-3">{contact.desc}</p>
                        <span className="text-xs text-emerald-600 font-medium">{contact.action}</span>
                      </GlassCard>
                    );
                  })}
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
