import {
  DollarSign, Users, FolderKanban, UserCheck,
  TrendingUp, BarChart3,
  UserPlus, FolderCheck, CreditCard, AlertTriangle,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/* ─── Types ─── */

export interface AdminStat {
  label: string;
  value: string;
  change: string;
  icon: LucideIcon;
  color: 'emerald' | 'gold' | 'rose';
  glow: 'emerald' | 'gold' | 'rose';
}

export interface PlatformMetric {
  label: string;
  value: number;
  max: number;
  color: string;
}

export interface RevenueItem {
  label: string;
  amount: number;
  percentage: number;
}

export interface ActivityItem {
  id: string;
  type: string;
  icon: LucideIcon;
  color: string;
  title: string;
  description: string;
  time: string;
}

export interface PendingExpert {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  appliedDate: string;
  documents: number;
  score: number;
}

/* ─── Data ─── */

export const adminStats: AdminStat[] = [
  {
    label: '총 거래액 (GMV)',
    value: '₩2.8B',
    change: '+24% 전월 대비',
    icon: DollarSign,
    color: 'gold',
    glow: 'gold',
  },
  {
    label: '활성 사용자',
    value: '1,247',
    change: '+89 이번 달',
    icon: Users,
    color: 'emerald',
    glow: 'emerald',
  },
  {
    label: '진행중 프로젝트',
    value: '342',
    change: '+15% 전월 대비',
    icon: FolderKanban,
    color: 'emerald',
    glow: 'emerald',
  },
  {
    label: '전문가 승인 대기',
    value: '7',
    change: '3건 긴급 검토',
    icon: UserCheck,
    color: 'rose',
    glow: 'rose',
  },
  {
    label: '월간 매출',
    value: '₩84M',
    change: '+31% 전월 대비',
    icon: TrendingUp,
    color: 'gold',
    glow: 'gold',
  },
  {
    label: '플랫폼 수수료율',
    value: '15.2%',
    change: '목표: 15%',
    icon: BarChart3,
    color: 'emerald',
    glow: 'emerald',
  },
];

export const platformMetrics: PlatformMetric[] = [
  { label: '신규 사용자', value: 89, max: 120, color: 'emerald' },
  { label: '신규 프로젝트', value: 52, max: 80, color: 'emerald' },
  { label: '완료 프로젝트', value: 38, max: 60, color: 'gold' },
  { label: '분쟁 발생', value: 3, max: 50, color: 'rose' },
];

export const revenueBreakdown: RevenueItem[] = [
  { label: '프로젝트 수수료', amount: 58000000, percentage: 69 },
  { label: 'AI 도구 이용료', amount: 15000000, percentage: 18 },
  { label: '프리미엄 구독', amount: 8000000, percentage: 9.5 },
  { label: '기타', amount: 3000000, percentage: 3.5 },
];

export const recentActivity: ActivityItem[] = [
  {
    id: 'act-1',
    type: 'user_registered',
    icon: UserPlus,
    color: 'emerald',
    title: '신규 크리에이터 가입',
    description: '스킨랩코리아 (기업 계정)',
    time: '5분 전',
  },
  {
    id: 'act-2',
    type: 'project_completed',
    icon: FolderCheck,
    color: 'gold',
    title: '프로젝트 완료',
    description: '"CGMP 인증 컨설팅" - ₩5,200,000',
    time: '23분 전',
  },
  {
    id: 'act-3',
    type: 'payment_processed',
    icon: CreditCard,
    color: 'emerald',
    title: '결제 처리 완료',
    description: '에스크로 정산 ₩3,800,000 → 김서연',
    time: '1시간 전',
  },
  {
    id: 'act-4',
    type: 'dispute_raised',
    icon: AlertTriangle,
    color: 'rose',
    title: '분쟁 신고 접수',
    description: '"패키지 디자인" 프로젝트 - 납기 지연',
    time: '2시간 전',
  },
  {
    id: 'act-5',
    type: 'expert_applied',
    icon: UserCheck,
    color: 'emerald',
    title: '전문가 가입 신청',
    description: '정하늘 - 화장품 규제 전문가',
    time: '3시간 전',
  },
];

export const pendingExperts: PendingExpert[] = [
  {
    id: 'exp-1',
    name: '정하늘',
    specialty: '화장품 규제/인허가',
    experience: '12년',
    appliedDate: '2026-02-11',
    documents: 3,
    score: 92,
  },
  {
    id: 'exp-2',
    name: '오민석',
    specialty: '포뮬레이션 개발',
    experience: '8년',
    appliedDate: '2026-02-10',
    documents: 4,
    score: 87,
  },
  {
    id: 'exp-3',
    name: '한지원',
    specialty: '브랜드 마케팅',
    experience: '6년',
    appliedDate: '2026-02-09',
    documents: 2,
    score: 78,
  },
];
