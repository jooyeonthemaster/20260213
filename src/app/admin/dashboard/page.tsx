'use client';

import { motion } from 'framer-motion';
import {
  TrendingUp, ArrowUpRight, BarChart3, UserCheck,
  ChevronRight, CheckCircle2, XCircle,
  Shield, Activity, CreditCard, Eye, Users,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { GlassCard } from '@/components/atoms/glass-card';
import { GlassButton } from '@/components/atoms/glass-button';
import { Badge } from '@/components/atoms/badge';
import { Avatar } from '@/components/atoms/avatar';
import { GradientText } from '@/components/atoms/gradient-text';
import { ROUTES } from '@/lib/constants/routes';
import {
  adminStats, platformMetrics, revenueBreakdown,
  recentActivity, pendingExperts,
} from '@/lib/constants/mock-admin';
import Link from 'next/link';

/* ─── Animation Variants ─── */

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

/* ─── Page Component ─── */

export default function AdminDashboardPage() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">
      {/* Header */}
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1
              className="text-2xl font-bold text-cream-900 dark:text-cream-100"
              style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem' }}
            >
              <GradientText variant="gold">플랫폼 관리</GradientText>
            </h1>
            <Badge variant="gold" size="sm">
              <Shield className="w-3 h-3 mr-1" />
              Admin
            </Badge>
          </div>
          <p className="text-sm text-cream-600 mt-1">CloverClub 운영 현황을 한눈에 확인하세요</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href={ROUTES.ADMIN.EXPERTS}>
            <GlassButton variant="rose" icon={<UserCheck className="w-4 h-4" />}>
              전문가 검증 (7)
            </GlassButton>
          </Link>
          <Link href={ROUTES.ADMIN.ANALYTICS}>
            <GlassButton variant="secondary" icon={<BarChart3 className="w-4 h-4" />}>
              분석 리포트
            </GlassButton>
          </Link>
        </div>
      </motion.div>

      {/* Stats - 2 rows of 3 */}
      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {adminStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <GlassCard key={stat.label} level="card" glow={stat.glow} hoverable padding="md">
              <div className="flex items-start justify-between mb-3">
                <div
                  className={cn(
                    'w-10 h-10 rounded-xl flex items-center justify-center',
                    stat.color === 'emerald' && 'bg-emerald-100 dark:bg-emerald-900/30',
                    stat.color === 'gold' && 'bg-champagne-100 dark:bg-champagne-900/30',
                    stat.color === 'rose' && 'bg-rose-100 dark:bg-rose-900/30',
                  )}
                >
                  <Icon
                    className={cn(
                      'w-5 h-5',
                      stat.color === 'emerald' && 'text-emerald-600',
                      stat.color === 'gold' && 'text-champagne-600',
                      stat.color === 'rose' && 'text-rose-600',
                    )}
                  />
                </div>
                <ArrowUpRight className="w-4 h-4 text-cream-400" />
              </div>
              <p className="text-2xl font-bold text-cream-900 dark:text-cream-100">{stat.value}</p>
              <p className="text-xs text-cream-500 mt-1">{stat.label}</p>
              <p
                className={cn(
                  'text-xs mt-2 flex items-center gap-1',
                  stat.color === 'rose' ? 'text-rose-600' : 'text-emerald-600',
                )}
              >
                <TrendingUp className="w-3 h-3" />
                {stat.change}
              </p>
            </GlassCard>
          );
        })}
      </motion.div>

      {/* Main grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left column: Metrics + Revenue + Expert queue (2 cols) */}
        <motion.div variants={item} className="lg:col-span-2 space-y-6">
          {/* Platform Metrics */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2
                className="text-lg font-semibold text-cream-900 dark:text-cream-100"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                이번 달 지표
              </h2>
              <Link
                href={ROUTES.ADMIN.ANALYTICS}
                className="text-sm text-emerald-600 hover:text-emerald-500 flex items-center gap-1"
              >
                상세 분석 <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <GlassCard level="card" padding="lg">
              <div className="space-y-5">
                {platformMetrics.map((metric) => {
                  const percentage = (metric.value / metric.max) * 100;
                  return (
                    <div key={metric.label}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-cream-700 dark:text-cream-300">
                          {metric.label}
                        </span>
                        <span className="text-sm font-bold text-cream-900 dark:text-cream-100">
                          {metric.value}
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-cream-200 dark:bg-dark-700">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          transition={{ duration: 0.6, delay: 0.1 }}
                          className={cn(
                            'h-full rounded-full',
                            metric.color === 'emerald' && 'bg-gradient-to-r from-emerald-600 to-emerald-400',
                            metric.color === 'gold' && 'bg-gradient-to-r from-champagne-600 to-champagne-400',
                            metric.color === 'rose' && 'bg-gradient-to-r from-rose-600 to-rose-400',
                          )}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </div>

          {/* Revenue Breakdown */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2
                className="text-lg font-semibold text-cream-900 dark:text-cream-100"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                매출 구성
              </h2>
              <Link
                href={ROUTES.ADMIN.PAYMENTS}
                className="text-sm text-emerald-600 hover:text-emerald-500 flex items-center gap-1"
              >
                결제 관리 <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <GlassCard level="card" padding="lg">
              <div className="space-y-4">
                {revenueBreakdown.map((rev) => (
                  <div key={rev.label} className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm font-medium text-cream-700 dark:text-cream-300">
                          {rev.label}
                        </span>
                        <span className="text-sm text-cream-500">
                          ₩{(rev.amount / 1000000).toFixed(0)}M ({rev.percentage}%)
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-cream-200 dark:bg-dark-700">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${rev.percentage}%` }}
                          transition={{ duration: 0.5, delay: 0.1 }}
                          className="h-full rounded-full bg-gradient-to-r from-champagne-600 to-champagne-400"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Expert Verification Queue */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2
                className="text-lg font-semibold text-cream-900 dark:text-cream-100"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                전문가 승인 대기
              </h2>
              <Link
                href={ROUTES.ADMIN.EXPERTS}
                className="text-sm text-emerald-600 hover:text-emerald-500 flex items-center gap-1"
              >
                전체 보기 <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-3">
              {pendingExperts.map((expert) => (
                <GlassCard key={expert.id} level="card" padding="md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar name={expert.name} size="md" />
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-cream-900 dark:text-cream-100">
                            {expert.name}
                          </h3>
                          <Badge
                            variant={expert.score >= 90 ? 'emerald' : expert.score >= 80 ? 'gold' : 'default'}
                            size="sm"
                          >
                            적합도 {expert.score}점
                          </Badge>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-cream-500">
                          <span>{expert.specialty}</span>
                          <span>경력 {expert.experience}</span>
                          <span>서류 {expert.documents}건</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <GlassButton variant="ghost" size="sm" icon={<Eye className="w-4 h-4" />}>
                        검토
                      </GlassButton>
                      <GlassButton variant="primary" size="sm" icon={<CheckCircle2 className="w-4 h-4" />}>
                        승인
                      </GlassButton>
                      <GlassButton variant="ghost" size="sm" icon={<XCircle className="w-4 h-4 text-rose-500" />}>
                        반려
                      </GlassButton>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right column: Recent Activity + Quick Actions */}
        <motion.div variants={item} className="space-y-6">
          {/* Recent Activity Feed */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2
                className="text-lg font-semibold text-cream-900 dark:text-cream-100"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                최근 활동
              </h2>
              <Activity className="w-4 h-4 text-cream-400" />
            </div>
            <GlassCard level="card" padding="none">
              <div className="divide-y divide-[var(--border-color)]">
                {recentActivity.map((act) => {
                  const ActIcon = act.icon;
                  return (
                    <div
                      key={act.id}
                      className="p-4 hover:bg-cream-200/30 dark:hover:bg-dark-700/30 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={cn(
                            'w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5',
                            act.color === 'emerald' && 'bg-emerald-100 dark:bg-emerald-900/30',
                            act.color === 'gold' && 'bg-champagne-100 dark:bg-champagne-900/30',
                            act.color === 'rose' && 'bg-rose-100 dark:bg-rose-900/30',
                          )}
                        >
                          <ActIcon
                            className={cn(
                              'w-4 h-4',
                              act.color === 'emerald' && 'text-emerald-600',
                              act.color === 'gold' && 'text-champagne-600',
                              act.color === 'rose' && 'text-rose-600',
                            )}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-cream-900 dark:text-cream-100">
                            {act.title}
                          </p>
                          <p className="text-xs text-cream-500 mt-0.5 truncate">
                            {act.description}
                          </p>
                        </div>
                        <span className="text-[10px] text-cream-400 shrink-0 mt-1">
                          {act.time}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </div>

          {/* Quick Actions */}
          <div>
            <h2
              className="text-lg font-semibold text-cream-900 dark:text-cream-100 mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              빠른 작업
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: '사용자 관리', href: ROUTES.ADMIN.USERS, icon: Users },
                { label: '전문가 검증', href: ROUTES.ADMIN.EXPERTS, icon: UserCheck },
                { label: '분석 보기', href: ROUTES.ADMIN.ANALYTICS, icon: BarChart3 },
                { label: '결제 관리', href: ROUTES.ADMIN.PAYMENTS, icon: CreditCard },
              ].map((action) => {
                const ActionIcon = action.icon;
                return (
                  <Link key={action.label} href={action.href}>
                    <GlassCard
                      level="subtle"
                      hoverable
                      padding="sm"
                      className="flex flex-col items-center gap-2 text-center"
                    >
                      <ActionIcon className="w-5 h-5 text-emerald-600" />
                      <span className="text-xs font-medium text-cream-700 dark:text-cream-300">
                        {action.label}
                      </span>
                    </GlassCard>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* System Status */}
          <div>
            <h2
              className="text-lg font-semibold text-cream-900 dark:text-cream-100 mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              시스템 상태
            </h2>
            <GlassCard level="card" padding="md">
              <div className="space-y-3">
                {[
                  { label: 'API 서버', status: 'online', latency: '23ms' },
                  { label: '결제 게이트웨이', status: 'online', latency: '45ms' },
                  { label: 'AI 서비스', status: 'online', latency: '120ms' },
                  { label: 'CDN', status: 'online', latency: '12ms' },
                ].map((service) => (
                  <div key={service.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          'w-2 h-2 rounded-full',
                          service.status === 'online' ? 'bg-emerald-500' : 'bg-rose-500',
                        )}
                      />
                      <span className="text-sm text-cream-700 dark:text-cream-300">
                        {service.label}
                      </span>
                    </div>
                    <span className="text-xs text-cream-500">{service.latency}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
