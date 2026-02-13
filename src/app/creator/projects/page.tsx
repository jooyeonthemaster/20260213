'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Plus, Search, Filter, LayoutGrid, List,
  Clock, CheckCircle2, Pause, AlertCircle,
  ChevronRight, Calendar, DollarSign, Users
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { GlassCard } from '@/components/atoms/glass-card';
import { GlassButton } from '@/components/atoms/glass-button';
import { GlassInput } from '@/components/atoms/glass-input';
import { Badge } from '@/components/atoms/badge';
import { Avatar } from '@/components/atoms/avatar';
import { ROUTES } from '@/lib/constants/routes';

type ProjectFilter = 'all' | 'in_progress' | 'review' | 'completed' | 'draft';

const filterTabs: { key: ProjectFilter; label: string; count: number }[] = [
  { key: 'all', label: '전체', count: 6 },
  { key: 'in_progress', label: '진행중', count: 3 },
  { key: 'review', label: '검토중', count: 1 },
  { key: 'completed', label: '완료', count: 1 },
  { key: 'draft', label: '초안', count: 1 },
];

const projects = [
  {
    id: 'proj-001',
    title: '비건 세럼 라인 런칭',
    description: '비건 인증 세럼 3종 개발 프로젝트. 나이아신아마이드 기반 브라이트닝 라인.',
    status: 'in_progress' as const,
    phase: '포뮬레이션',
    completion: 45,
    team: [
      { name: '김서연', role: '포뮬레이터' },
      { name: '이준혁', role: '패키지 디자이너' },
    ],
    budget: { total: 15000000, spent: 6750000 },
    startDate: '2025-12-01',
    endDate: '2026-04-30',
    milestoneCount: { total: 7, completed: 3 },
    category: '스킨케어',
  },
  {
    id: 'proj-002',
    title: '클린뷰티 브랜드 리브랜딩',
    description: '기존 브랜드 아이덴티티 리뉴얼. 패키지 디자인부터 마케팅 전략까지.',
    status: 'in_progress' as const,
    phase: '디자인',
    completion: 72,
    team: [
      { name: '박민지', role: '브랜드 전략가' },
      { name: '이준혁', role: '패키지 디자이너' },
    ],
    budget: { total: 8000000, spent: 5760000 },
    startDate: '2025-11-15',
    endDate: '2026-03-15',
    milestoneCount: { total: 5, completed: 3 },
    category: '브랜딩',
  },
  {
    id: 'proj-003',
    title: '미국 수출 인허가',
    description: '스킨케어 라인 5종 미국 FDA 수출을 위한 규제 컴플라이언스 프로젝트.',
    status: 'review' as const,
    phase: '규제 검토',
    completion: 88,
    team: [{ name: '정하늘', role: '규제 전문가' }],
    budget: { total: 5000000, spent: 4400000 },
    startDate: '2025-10-01',
    endDate: '2026-02-28',
    milestoneCount: { total: 4, completed: 3 },
    category: '규제/인허가',
  },
  {
    id: 'proj-004',
    title: '중국 시장 진출 전략',
    description: 'NMPA 등록 및 Tmall Global 입점을 위한 중국 시장 진출 전략 수립.',
    status: 'in_progress' as const,
    phase: '전략 수립',
    completion: 30,
    team: [{ name: 'David Chen', role: '시장 전략가' }],
    budget: { total: 12000000, spent: 3600000 },
    startDate: '2026-01-15',
    endDate: '2026-06-30',
    milestoneCount: { total: 6, completed: 1 },
    category: '글로벌 전략',
  },
  {
    id: 'proj-005',
    title: '여름 한정판 컬렉션',
    description: '2026 여름 한정판 선케어 & 바디미스트 컬렉션 런칭.',
    status: 'draft' as const,
    phase: '기획',
    completion: 0,
    team: [],
    budget: { total: 20000000, spent: 0 },
    startDate: '',
    endDate: '',
    milestoneCount: { total: 0, completed: 0 },
    category: '선케어',
  },
  {
    id: 'proj-006',
    title: '성분 브랜드 런칭',
    description: '세라마이드 특화 더모코스메틱 브랜드 신규 런칭 완료.',
    status: 'completed' as const,
    phase: '완료',
    completion: 100,
    team: [
      { name: '김서연', role: '포뮬레이터' },
      { name: '박민지', role: '브랜드 전략가' },
    ],
    budget: { total: 25000000, spent: 23500000 },
    startDate: '2025-03-01',
    endDate: '2025-09-30',
    milestoneCount: { total: 8, completed: 8 },
    category: '스킨케어',
  },
];

const statusConfig = {
  in_progress: { label: '진행중', variant: 'emerald' as const, icon: Clock },
  review: { label: '검토중', variant: 'gold' as const, icon: AlertCircle },
  completed: { label: '완료', variant: 'default' as const, icon: CheckCircle2 },
  draft: { label: '초안', variant: 'default' as const, icon: Pause },
};

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } };

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.status === activeFilter);

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Header */}
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-cream-900 dark:text-cream-100" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem' }}>
            프로젝트
          </h1>
          <p className="text-sm text-cream-600 mt-1">브랜드 런칭 프로젝트를 관리하세요</p>
        </div>
        <Link href={ROUTES.CREATOR.PROJECT_NEW}>
          <GlassButton variant="primary" icon={<Plus className="w-4 h-4" />}>새 프로젝트</GlassButton>
        </Link>
      </motion.div>

      {/* Filters & Search */}
      <motion.div variants={item} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-cream-200/50 dark:bg-dark-700/50">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                activeFilter === tab.key
                  ? 'bg-white dark:bg-dark-600 text-cream-900 dark:text-cream-100 shadow-sm'
                  : 'text-cream-600 hover:text-cream-800 dark:text-cream-400'
              )}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <div className="w-64">
            <GlassInput placeholder="프로젝트 검색..." icon={<Search className="w-4 h-4" />} />
          </div>
          <div className="flex items-center gap-1 p-1 rounded-lg bg-cream-200/50 dark:bg-dark-700/50">
            <button
              onClick={() => setViewMode('grid')}
              className={cn('p-1.5 rounded-md transition-colors', viewMode === 'grid' ? 'bg-white dark:bg-dark-600 shadow-sm' : 'text-cream-400')}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={cn('p-1.5 rounded-md transition-colors', viewMode === 'list' ? 'bg-white dark:bg-dark-600 shadow-sm' : 'text-cream-400')}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Project Grid */}
      <motion.div
        variants={item}
        className={cn(
          viewMode === 'grid' ? 'grid md:grid-cols-2 xl:grid-cols-3 gap-4' : 'flex flex-col gap-3'
        )}
      >
        {filtered.map((project) => {
          const status = statusConfig[project.status];
          const StatusIcon = status.icon;
          return (
            <Link key={project.id} href={ROUTES.CREATOR.PROJECT_DETAIL(project.id)}>
              <GlassCard level="card" hoverable padding="md" className="h-full flex flex-col">
                <div className="flex items-start justify-between mb-3">
                  <Badge variant={status.variant} size="sm" dot>
                    {status.label}
                  </Badge>
                  <Badge variant="default" size="sm">{project.category}</Badge>
                </div>

                <h3 className="font-semibold text-cream-900 dark:text-cream-100 mb-1">{project.title}</h3>
                <p className="text-xs text-cream-500 mb-4 line-clamp-2 flex-1">{project.description}</p>

                {/* Progress */}
                {project.status !== 'draft' && (
                  <div className="mb-3">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-cream-500">{project.phase}</span>
                      <span className="font-medium text-cream-700 dark:text-cream-300">{project.completion}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-cream-200 dark:bg-dark-700">
                      <div
                        className={cn(
                          'h-full rounded-full transition-all',
                          project.completion === 100 ? 'bg-emerald-400' : 'bg-gradient-to-r from-emerald-500 to-emerald-400'
                        )}
                        style={{ width: `${project.completion}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Meta */}
                <div className="flex items-center justify-between text-xs text-cream-500 pt-3 border-t border-[var(--border-color)]">
                  <div className="flex items-center gap-3">
                    {project.team.length > 0 && (
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        <span>{project.team.length}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-3 h-3" />
                      <span>₩{(project.budget.total / 1000000).toFixed(0)}M</span>
                    </div>
                  </div>
                  {project.milestoneCount.total > 0 && (
                    <span>{project.milestoneCount.completed}/{project.milestoneCount.total} 마일스톤</span>
                  )}
                </div>
              </GlassCard>
            </Link>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
