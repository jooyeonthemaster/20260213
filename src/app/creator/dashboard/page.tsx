'use client';

import { motion } from 'framer-motion';
import {
  FolderKanban, DollarSign, Target, Bot,
  ArrowUpRight, Clock, Plus, TrendingUp, Calendar,
  ChevronRight, Users, MessageSquare,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { GlassCard } from '@/components/atoms/glass-card';
import { GlassButton } from '@/components/atoms/glass-button';
import { Badge } from '@/components/atoms/badge';
import { Avatar } from '@/components/atoms/avatar';
import { GradientText } from '@/components/atoms/gradient-text';
import { ROUTES } from '@/lib/constants/routes';
import Link from 'next/link';

const stats = [
  {
    label: '진행중 프로젝트',
    value: '3',
    change: '+1 이번 달',
    icon: FolderKanban,
    color: 'emerald' as const,
    glow: 'emerald' as const,
  },
  {
    label: '총 지출',
    value: '\u20A912.5M',
    change: '+\u20A93.2M 이번 달',
    icon: DollarSign,
    color: 'gold' as const,
    glow: 'gold' as const,
  },
  {
    label: '대기 마일스톤',
    value: '5',
    change: '2개 이번 주 마감',
    icon: Target,
    color: 'rose' as const,
    glow: 'rose' as const,
  },
  {
    label: 'AI 크레딧',
    value: '847',
    change: '153 사용됨',
    icon: Bot,
    color: 'emerald' as const,
    glow: 'emerald' as const,
  },
];

const recentProjects = [
  {
    id: 'proj-001',
    title: '비건 세럼 라인 런칭',
    status: 'in_progress',
    phase: '포뮬레이션',
    completion: 45,
    team: ['김서연', '이준혁'],
    budget: { total: 15000000, spent: 6750000 },
    nextMilestone: '포뮬라 최종 확정',
    dueDate: '2026-03-01',
  },
  {
    id: 'proj-002',
    title: '클린뷰티 브랜드 리브랜딩',
    status: 'in_progress',
    phase: '디자인',
    completion: 72,
    team: ['박민지', '이준혁'],
    budget: { total: 8000000, spent: 5760000 },
    nextMilestone: '패키지 디자인 시안 검토',
    dueDate: '2026-02-20',
  },
  {
    id: 'proj-003',
    title: '미국 수출 인허가',
    status: 'review',
    phase: '규제 검토',
    completion: 88,
    team: ['정하늘'],
    budget: { total: 5000000, spent: 4400000 },
    nextMilestone: 'FDA 라벨링 최종 검수',
    dueDate: '2026-02-18',
  },
];

const upcomingMilestones = [
  { project: '미국 수출 인허가', milestone: 'FDA 라벨링 최종 검수', date: '2월 18일', urgent: true },
  { project: '클린뷰티 리브랜딩', milestone: '패키지 디자인 시안 검토', date: '2월 20일', urgent: false },
  { project: '비건 세럼 런칭', milestone: '포뮬라 최종 확정', date: '3월 1일', urgent: false },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

export default function CreatorDashboardPage() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">
      {/* Header */}
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1
            className="text-2xl font-bold text-cream-900 dark:text-cream-100"
            style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem' }}
          >
            안녕하세요, <GradientText variant="emerald">김지은</GradientText>님
          </h1>
          <p className="text-sm text-cream-600 mt-1">오늘도 브랜드의 성장을 함께합니다</p>
        </div>
        <Link href={ROUTES.CREATOR.PROJECT_NEW}>
          <GlassButton variant="primary" icon={<Plus className="w-4 h-4" />}>
            새 프로젝트
          </GlassButton>
        </Link>
      </motion.div>

      {/* Stats */}
      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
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
        {/* Recent Projects - spans 2 cols */}
        <motion.div variants={item} className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2
              className="text-lg font-semibold text-cream-900 dark:text-cream-100"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              진행중인 프로젝트
            </h2>
            <Link
              href={ROUTES.CREATOR.PROJECTS}
              className="text-sm text-emerald-600 hover:text-emerald-500 flex items-center gap-1"
            >
              전체 보기 <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentProjects.map((project) => (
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

                {/* Progress bar */}
                <div className="w-full h-1.5 rounded-full bg-cream-200 dark:bg-dark-700 mb-3">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all"
                    style={{ width: `${project.completion}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-xs text-cream-500">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {project.team.map((name) => (
                        <Avatar key={name} name={name} size="xs" />
                      ))}
                    </div>
                    <span>
                      {'\u20A9'}
                      {(project.budget.spent / 1000000).toFixed(1)}M / {'\u20A9'}
                      {(project.budget.total / 1000000).toFixed(0)}M
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{project.nextMilestone}</span>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </motion.div>

        {/* Upcoming milestones */}
        <motion.div variants={item}>
          <div className="flex items-center justify-between mb-4">
            <h2
              className="text-lg font-semibold text-cream-900 dark:text-cream-100"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              다가오는 마일스톤
            </h2>
          </div>
          <GlassCard level="card" padding="none">
            <div className="divide-y divide-[var(--border-color)]">
              {upcomingMilestones.map((ms, i) => (
                <div
                  key={i}
                  className="p-4 hover:bg-cream-200/30 dark:hover:bg-dark-700/30 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="w-3.5 h-3.5 text-cream-400" />
                    <span
                      className={cn(
                        'text-xs font-medium',
                        ms.urgent ? 'text-red-500' : 'text-cream-500',
                      )}
                    >
                      {ms.date}
                    </span>
                    {ms.urgent && (
                      <Badge variant="error" size="sm">
                        긴급
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm font-medium text-cream-900 dark:text-cream-100">
                    {ms.milestone}
                  </p>
                  <p className="text-xs text-cream-500 mt-0.5">{ms.project}</p>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Quick Actions */}
          <h2
            className="text-lg font-semibold text-cream-900 dark:text-cream-100 mt-6 mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            빠른 작업
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'AI 규제 검토', href: ROUTES.CREATOR.AI_COMPLIANCE, icon: Bot },
              { label: '전문가 찾기', href: ROUTES.CREATOR.EXPERTS, icon: Users },
              { label: '메시지', href: ROUTES.CREATOR.MESSAGES, icon: MessageSquare },
              { label: '새 프로젝트', href: ROUTES.CREATOR.PROJECT_NEW, icon: Plus },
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
        </motion.div>
      </div>
    </motion.div>
  );
}
