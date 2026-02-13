'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clover, Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { GlassButton } from '@/components/atoms/glass-button';
import { GlassInput } from '@/components/atoms/glass-input';
import { MeshBackground } from '@/components/atoms/mesh-background';
import { ROUTES } from '@/lib/constants/routes';

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => { setIsLoading(false); setSent(true); }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative">
      <MeshBackground />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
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

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="w-full max-w-md"
      >
        <div className="glass-prominent rounded-3xl p-8">
          {!sent ? (
            <>
              <div className="text-center mb-8">
                <h1 className="text-2xl font-bold text-cream-900 dark:text-cream-100 mb-2" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem' }}>
                  비밀번호 찾기
                </h1>
                <p className="text-sm text-cream-600">
                  가입하신 이메일 주소를 입력하시면<br />
                  비밀번호 재설정 링크를 보내드립니다
                </p>
              </div>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <GlassInput
                  label="이메일"
                  type="email"
                  placeholder="hello@example.com"
                  icon={<Mail className="w-4 h-4" />}
                  required
                />
                <GlassButton type="submit" variant="primary" size="lg" className="w-full" loading={isLoading}>
                  재설정 링크 보내기
                </GlassButton>
              </form>
            </>
          ) : (
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-emerald-600" />
              </div>
              <h2 className="text-xl font-bold text-cream-900 dark:text-cream-100 mb-2">이메일을 확인하세요</h2>
              <p className="text-sm text-cream-600 mb-6">
                비밀번호 재설정 링크가 발송되었습니다.<br />
                이메일을 확인해 주세요.
              </p>
              <GlassButton variant="outline" size="md" onClick={() => setSent(false)}>
                다시 보내기
              </GlassButton>
            </div>
          )}

          <Link
            href={ROUTES.AUTH.LOGIN}
            className="flex items-center justify-center gap-1 w-full mt-6 text-sm text-cream-500 hover:text-cream-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            로그인으로 돌아가기
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
