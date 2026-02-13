'use client';

import { motion } from 'framer-motion';
import {
  ArrowUpRight, TrendingUp, Clock, ChevronRight,
  FileText, MessageSquare, Calendar, CheckCircle2, Star,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { GlassCard } from '@/components/atoms/glass-card';
import { GlassButton } from '@/components/atoms/glass-button';
import { Badge } from '@/components/atoms/badge';
import { Avatar } from '@/components/atoms/avatar';
import { GradientText } from '@/components/atoms/gradient-text';
import { ROUTES } from '@/lib/constants/routes';
import {
  expertStats, earningsData, activeProjects,
  recentReviews, proposalRequests,
} from '@/lib/constants/mock-expert';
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

/* ─── Star Renderer ─── */

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            'w-3.5 h-3.5',
            i < rating
              ? 'text-champagne-500 fill-champagne-500'
              : 'text-cream-300 dark:text-dark-600',
          )}
        />
      ))}
    </div>
  );
}

/* ─── Page Component ─── */

export default function ExpertDashboardPage() {
  const maxEarning = Math.max(...earningsData.map((d) => d.amount));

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
              안녕하세요, <GradientText variant="rose">김서연</GradientText>님
            </h1>
            <Badge variant="gold" size="sm">Elite</Badge>
          </div>
          <p className="text-sm text-cream-600 mt-1">오늘의 프로젝트 현황을 확인하세요</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href={ROUTES.EXPERT.PROPOSALS}>
            <GlassButton variant="secondary" icon={<FileText className="w-4 h-4" />}>
              제안서 관리
            </GlassButton>
          </Link>
          <Link href={ROUTES.EXPERT.AVAILABILITY}>
            <GlassButton variant="primary" icon={<Calendar className="w-4 h-4" />}>
              일정 관리
            </GlassButton>
          </Link>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {expertStats.map((stat) => {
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
              <p className="text-xs text-emerald-600 mt-2 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                {stat.change}
              </p>
            </GlassCard>
          );
        })}
      </motion.div>

      {/* Main grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left column: Earnings chart + Active projects (2 cols) */}
        <motion.div variants={item} className="lg:col-span-2 space-y-6">
          {/* Earnings Chart */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2
                className="text-lg font-semibold text-cream-900 dark:text-cream-100"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                월별 수익
              </h2>
              <Link
                href={ROUTES.EXPERT.EARNINGS}
                className="text-sm text-emerald-600 hover:text-emerald-500 flex items-center gap-1"
              >
                상세 보기 <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <GlassCard level="card" padding="lg">
              <div className="flex items-end gap-3 h-40">
                {earningsData.map((d) => {
                  const height = (d.amount / maxEarning) * 100;
                  return (
                    <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-[10px] text-cream-500 font-medium">
                        {(d.amount / 1000000).toFixed(1)}M
                      </span>
                      <div className="w-full flex justify-center">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${height}%` }}
                          transition={{ duration: 0.6, delay: 0.1 }}
                          className={cn(
                            'w-8 rounded-t-lg',
                            d.month === '2월'
                              ? 'bg-gradient-to-t from-emerald-600 to-emerald-400'
                              : 'bg-cream-300/60 dark:bg-dark-600/60',
                          )}
                          style={{ minHeight: 8 }}
                        />
                      </div>
                      <span className="text-xs text-cream-500">{d.month}</span>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </div>

          {/* Active Projects */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2
                className="text-lg font-semibold text-cream-900 dark:text-cream-100"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                진행중인 프로젝트
              </h2>
              <Link
                href={ROUTES.EXPERT.PROJECTS}
                className="text-sm text-emerald-600 hover:text-emerald-500 flex items-center gap-1"
              >
                전체 보기 <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-3">
              {activeProjects.map((project) => (
                <GlassCard key={project.id} level="card" hoverable padding="md">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold text-cream-900 dark:text-cream-100">
                        {project.title}
                      </h3>
                      <Badge
                        variant={project.status === 'review' ? 'gold' : 'emerald'}
                        size="sm"
                        dot
                      >
                        {project.phase}
                      </Badge>
                    </div>
                    <span className="text-sm font-semibold text-emerald-600">
                      {project.completion}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-cream-200 dark:bg-dark-700 mb-3">
                    <div
                      className={cn(
                        'h-full rounded-full transition-all',
                        project.status === 'review'
                          ? 'bg-gradient-to-r from-champagne-500 to-champagne-400'
                          : 'bg-gradient-to-r from-emerald-500 to-emerald-400',
                      )}
                      style={{ width: `${project.completion}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-cream-500">
                    <div className="flex items-center gap-3">
                      <Avatar name={project.client} size="xs" />
                      <span>{project.client}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span>₩{(project.budget / 1000000).toFixed(1)}M</span>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{project.nextDeadline}</span>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right column: Reviews + Proposal Requests */}
        <motion.div variants={item} className="space-y-6">
          {/* Recent Reviews */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2
                className="text-lg font-semibold text-cream-900 dark:text-cream-100"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                최근 리뷰
              </h2>
              <Link
                href={ROUTES.EXPERT.REVIEWS}
                className="text-sm text-emerald-600 hover:text-emerald-500 flex items-center gap-1"
              >
                전체 보기 <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <GlassCard level="card" padding="none">
              <div className="divide-y divide-[var(--border-color)]">
                {recentReviews.map((review) => (
                  <div
                    key={review.id}
                    className="p-4 hover:bg-cream-200/30 dark:hover:bg-dark-700/30 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Avatar name={review.client} size="xs" />
                        <span className="text-sm font-medium text-cream-900 dark:text-cream-100">
                          {review.client}
                        </span>
                      </div>
                      <StarRating rating={review.rating} />
                    </div>
                    <p className="text-xs text-cream-600 dark:text-cream-400 line-clamp-2">
                      {review.comment}
                    </p>
                    <p className="text-[10px] text-cream-400 mt-2">{review.project}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* New Proposal Requests */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2
                className="text-lg font-semibold text-cream-900 dark:text-cream-100"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                새 프로젝트 요청
              </h2>
              <Badge variant="rose" size="sm">
                {proposalRequests.filter((r) => r.isNew).length} 신규
              </Badge>
            </div>
            <div className="space-y-3">
              {proposalRequests.map((req) => (
                <GlassCard key={req.id} level="card" hoverable padding="md">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-sm font-semibold text-cream-900 dark:text-cream-100">
                      {req.title}
                    </h3>
                    {req.isNew && <Badge variant="rose" size="sm">NEW</Badge>}
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="default" size="sm">{req.category}</Badge>
                    <span className="text-xs text-cream-500">{req.client}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-cream-500">
                    <span>{req.budget}</span>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{req.deadline}</span>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>

            {/* Quick Actions */}
            <h2
              className="text-lg font-semibold text-cream-900 dark:text-cream-100 mt-6 mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              빠른 작업
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: '제안서 작성', href: ROUTES.EXPERT.PROPOSALS, icon: FileText },
                { label: '메시지', href: ROUTES.EXPERT.MESSAGES, icon: MessageSquare },
                { label: '일정 관리', href: ROUTES.EXPERT.AVAILABILITY, icon: Calendar },
                { label: '프로필 편집', href: ROUTES.EXPERT.PROFILE, icon: CheckCircle2 },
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
        </motion.div>
      </div>
    </motion.div>
  );
}
