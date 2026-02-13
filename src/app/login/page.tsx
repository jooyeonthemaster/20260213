'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clover, Mail, Lock, Eye, EyeOff, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { GlassButton } from '@/components/atoms/glass-button';
import { GlassInput } from '@/components/atoms/glass-input';
import { MeshBackground } from '@/components/atoms/mesh-background';
import { ROUTES } from '@/lib/constants/routes';

// Social login buttons with Korean providers
const socialProviders = [
  { name: '카카오', color: 'bg-[#FEE500] text-[#191919] hover:bg-[#FDD800]', icon: '💬' },
  { name: '네이버', color: 'bg-[#03C75A] text-white hover:bg-[#02B351]', icon: 'N' },
  { name: 'Google', color: 'bg-white text-cream-700 border border-cream-300 hover:bg-cream-100', icon: 'G' },
];

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock login - simulate delay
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

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="w-full max-w-md"
      >
        <div className="glass-prominent rounded-3xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-cream-900 dark:text-cream-100 mb-2" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem' }}>
              다시 오셨네요!
            </h1>
            <p className="text-sm text-cream-600 dark:text-cream-400">
              계정에 로그인하여 프로젝트를 계속하세요
            </p>
          </div>

          {/* Social Login */}
          <div className="flex flex-col gap-2.5 mb-6">
            {socialProviders.map((provider) => (
              <button
                key={provider.name}
                className={cn(
                  'h-11 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all duration-200',
                  provider.color
                )}
              >
                <span className="text-lg leading-none">{provider.icon}</span>
                {provider.name}로 계속하기
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-cream-300 dark:bg-dark-600" />
            <span className="text-xs text-cream-500 uppercase tracking-wider">또는</span>
            <div className="flex-1 h-px bg-cream-300 dark:bg-dark-600" />
          </div>

          {/* Email Login Form */}
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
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
                placeholder="비밀번호를 입력하세요"
                icon={<Lock className="w-4 h-4" />}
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

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-cream-300 text-emerald-600 focus:ring-emerald-500" />
                <span className="text-xs text-cream-600">로그인 상태 유지</span>
              </label>
              <Link href={ROUTES.AUTH.FORGOT_PASSWORD} className="text-xs text-emerald-600 hover:text-emerald-500 font-medium">
                비밀번호 찾기
              </Link>
            </div>

            <GlassButton type="submit" variant="primary" size="lg" className="w-full mt-2" loading={isLoading}>
              로그인
            </GlassButton>
          </form>

          {/* Register link */}
          <p className="text-center text-sm text-cream-600 mt-6">
            아직 계정이 없으신가요?{' '}
            <Link href={ROUTES.AUTH.REGISTER} className="text-emerald-600 hover:text-emerald-500 font-semibold">
              무료로 시작하기
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
