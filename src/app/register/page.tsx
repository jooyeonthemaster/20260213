'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clover, Mail, Lock, Eye, EyeOff, User, Building2,
  Palette, Sparkles, ArrowRight, ArrowLeft, Check
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { GlassCard } from '@/components/atoms/glass-card';
import { GlassButton } from '@/components/atoms/glass-button';
import { GlassInput } from '@/components/atoms/glass-input';
import { GradientText } from '@/components/atoms/gradient-text';
import { MeshBackground } from '@/components/atoms/mesh-background';
import { Badge } from '@/components/atoms/badge';
import { ROUTES } from '@/lib/constants/routes';

type UserRole = 'creator' | 'expert';

const roleOptions = [
  {
    role: 'creator' as UserRole,
    title: '브랜드 크리에이터',
    description: '뷰티 브랜드를 런칭하고 전문가의 도움을 받고 싶어요',
    icon: Sparkles,
    features: ['전문가 매칭', '프로젝트 관리', 'AI 도구 이용', '글로벌 수출 지원'],
    gradient: 'from-emerald-500 to-emerald-600',
  },
  {
    role: 'expert' as UserRole,
    title: '뷰티 전문가',
    description: '전문 역량을 활용해 뷰티 브랜드의 성장을 돕고 싶어요',
    icon: Palette,
    features: ['프로젝트 수주', '포트폴리오 구축', '안정적 수익', '네트워크 확장'],
    gradient: 'from-rose-500 to-rose-600',
  },
];

// Social login same as login page
const socialProviders = [
  { name: '카카오', color: 'bg-[#FEE500] text-[#191919] hover:bg-[#FDD800]', icon: '💬' },
  { name: '네이버', color: 'bg-[#03C75A] text-white hover:bg-[#02B351]', icon: 'N' },
  { name: 'Google', color: 'bg-white text-cream-700 border border-cream-300 hover:bg-cream-100', icon: 'G' },
];

export default function RegisterPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative">
      <MeshBackground withGold />

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link href={ROUTES.HOME} className="flex items-center gap-2 mb-8">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center">
            <Clover className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-cream-900 dark:text-cream-100" style={{ fontFamily: 'var(--font-display)' }}>
            CloverClub
          </span>
        </Link>
      </motion.div>

      {/* Step indicators */}
      <div className="flex items-center gap-2 mb-6">
        <div className={cn('w-8 h-1 rounded-full transition-colors', step >= 1 ? 'bg-emerald-500' : 'bg-cream-300')} />
        <div className={cn('w-8 h-1 rounded-full transition-colors', step >= 2 ? 'bg-emerald-500' : 'bg-cream-300')} />
      </div>

      <AnimatePresence mode="wait">
        {step === 1 ? (
          /* Step 1: Role Selection */
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-2xl"
          >
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-cream-900 dark:text-cream-100 mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                어떤 여정을 시작하시나요?
              </h1>
              <p className="text-cream-600 dark:text-cream-400">
                역할에 따라 맞춤 경험을 제공해 드립니다
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {roleOptions.map((option) => {
                const Icon = option.icon;
                const isSelected = selectedRole === option.role;
                return (
                  <button
                    key={option.role}
                    onClick={() => setSelectedRole(option.role)}
                    className="text-left"
                  >
                    <GlassCard
                      level={isSelected ? 'prominent' : 'card'}
                      glow={isSelected ? (option.role === 'creator' ? 'emerald' : 'rose') : 'none'}
                      className={cn(
                        'relative overflow-hidden transition-all duration-300',
                        isSelected && 'ring-2 ring-emerald-500/50'
                      )}
                      padding="lg"
                    >
                      {isSelected && (
                        <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                      <div className={cn('w-12 h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-4', option.gradient)}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h2 className="text-lg font-bold text-cream-900 dark:text-cream-100 mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
                        {option.title}
                      </h2>
                      <p className="text-sm text-cream-600 dark:text-cream-400 mb-4">{option.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {option.features.map((feature) => (
                          <Badge key={feature} variant={option.role === 'creator' ? 'emerald' : 'rose'} size="sm">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </GlassCard>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-center mt-6">
              <GlassButton
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
                iconPosition="right"
                disabled={!selectedRole}
                onClick={() => setStep(2)}
              >
                계속하기
              </GlassButton>
            </div>

            <p className="text-center text-sm text-cream-600 mt-6">
              이미 계정이 있으신가요?{' '}
              <Link href={ROUTES.AUTH.LOGIN} className="text-emerald-600 hover:text-emerald-500 font-semibold">
                로그인
              </Link>
            </p>
          </motion.div>
        ) : (
          /* Step 2: Account Details */
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-md"
          >
            <div className="glass-prominent rounded-3xl p-8">
              <div className="text-center mb-6">
                <h1 className="text-2xl font-bold text-cream-900 dark:text-cream-100 mb-2" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem' }}>
                  계정 만들기
                </h1>
                <p className="text-sm text-cream-600">
                  {selectedRole === 'creator' ? '브랜드 크리에이터' : '뷰티 전문가'}로 시작합니다
                </p>
              </div>

              {/* Social signup */}
              <div className="flex flex-col gap-2.5 mb-5">
                {socialProviders.map((provider) => (
                  <button
                    key={provider.name}
                    className={cn(
                      'h-11 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all',
                      provider.color
                    )}
                  >
                    <span className="text-lg leading-none">{provider.icon}</span>
                    {provider.name}로 가입하기
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 my-5">
                <div className="flex-1 h-px bg-cream-300 dark:bg-dark-600" />
                <span className="text-xs text-cream-500 uppercase tracking-wider">또는</span>
                <div className="flex-1 h-px bg-cream-300 dark:bg-dark-600" />
              </div>

              <form onSubmit={handleRegister} className="flex flex-col gap-3.5">
                <GlassInput
                  label="이름"
                  type="text"
                  placeholder="홍길동"
                  icon={<User className="w-4 h-4" />}
                  required
                />
                <GlassInput
                  label="이메일"
                  type="email"
                  placeholder="hello@example.com"
                  icon={<Mail className="w-4 h-4" />}
                  required
                />
                <div className="relative">
                  <GlassInput
                    label="비밀번호"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="8자 이상 입력하세요"
                    icon={<Lock className="w-4 h-4" />}
                    hint="영문, 숫자, 특수문자 포함 8자 이상"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-[38px] text-cream-400 hover:text-cream-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                <label className="flex items-start gap-2 cursor-pointer mt-1">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="w-4 h-4 rounded border-cream-300 text-emerald-600 focus:ring-emerald-500 mt-0.5"
                  />
                  <span className="text-xs text-cream-600 leading-relaxed">
                    <Link href="/terms" className="text-emerald-600 hover:underline">이용약관</Link> 및{' '}
                    <Link href="/privacy" className="text-emerald-600 hover:underline">개인정보처리방침</Link>에 동의합니다
                  </span>
                </label>

                <GlassButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full mt-2"
                  loading={isLoading}
                  disabled={!agreed}
                >
                  가입하기
                </GlassButton>
              </form>

              <button
                onClick={() => setStep(1)}
                className="flex items-center justify-center gap-1 w-full mt-4 text-sm text-cream-500 hover:text-cream-700 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                역할 다시 선택하기
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
