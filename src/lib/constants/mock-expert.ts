import {
  DollarSign, FolderKanban, Star, Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/* ─── Types ─── */

export interface ExpertStat {
  label: string;
  value: string;
  change: string;
  icon: LucideIcon;
  color: 'emerald' | 'gold' | 'rose';
  glow: 'emerald' | 'gold' | 'rose';
}

export interface EarningsDataPoint {
  month: string;
  amount: number;
}

export interface ActiveProject {
  id: string;
  title: string;
  client: string;
  status: 'in_progress' | 'review';
  phase: string;
  completion: number;
  nextDeadline: string;
  budget: number;
}

export interface ExpertReview {
  id: string;
  client: string;
  project: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ProposalRequest {
  id: string;
  title: string;
  client: string;
  category: string;
  budget: string;
  deadline: string;
  isNew: boolean;
}

/* ─── Data ─── */

export const expertStats: ExpertStat[] = [
  {
    label: '이번 달 수익',
    value: '₩4,200,000',
    change: '+18% 지난달 대비',
    icon: DollarSign,
    color: 'gold',
    glow: 'gold',
  },
  {
    label: '진행중 프로젝트',
    value: '5',
    change: '+2 이번 달',
    icon: FolderKanban,
    color: 'emerald',
    glow: 'emerald',
  },
  {
    label: '평균 평점',
    value: '4.9',
    change: '총 47건 리뷰',
    icon: Star,
    color: 'gold',
    glow: 'gold',
  },
  {
    label: '응답률',
    value: '98%',
    change: '평균 2시간 내 응답',
    icon: Zap,
    color: 'emerald',
    glow: 'emerald',
  },
];

export const earningsData: EarningsDataPoint[] = [
  { month: '9월', amount: 2800000 },
  { month: '10월', amount: 3100000 },
  { month: '11월', amount: 3500000 },
  { month: '12월', amount: 3900000 },
  { month: '1월', amount: 3600000 },
  { month: '2월', amount: 4200000 },
];

export const activeProjects: ActiveProject[] = [
  {
    id: 'proj-a1',
    title: '비건 선크림 포뮬레이션',
    client: '그린코스메틱',
    status: 'in_progress',
    phase: '포뮬라 개발',
    completion: 60,
    nextDeadline: '2026-02-25',
    budget: 3500000,
  },
  {
    id: 'proj-a2',
    title: 'FDA 수출 규제 컨설팅',
    client: '뷰티랩코리아',
    status: 'review',
    phase: '문서 검토',
    completion: 85,
    nextDeadline: '2026-02-18',
    budget: 2800000,
  },
  {
    id: 'proj-a3',
    title: '클린뷰티 성분 분석',
    client: '네이처블렌드',
    status: 'in_progress',
    phase: '성분 테스트',
    completion: 35,
    nextDeadline: '2026-03-10',
    budget: 1500000,
  },
];

export const recentReviews: ExpertReview[] = [
  {
    id: 'rev-1',
    client: '이지은',
    project: 'CGMP 인증 컨설팅',
    rating: 5,
    comment: '전문적이고 체계적인 컨설팅 덕분에 인증을 빠르게 취득할 수 있었습니다. 강력 추천합니다.',
    date: '2026-02-10',
  },
  {
    id: 'rev-2',
    client: '박지훈',
    project: '유럽 수출 규제 검토',
    rating: 5,
    comment: '규제 관련 지식이 탁월하시고, 커뮤니케이션도 매우 원활했습니다.',
    date: '2026-02-05',
  },
  {
    id: 'rev-3',
    client: '최수진',
    project: '천연 에센스 포뮬레이션',
    rating: 4,
    comment: '품질 높은 포뮬라를 개발해주셨습니다. 일정 조율에 조금 아쉬움이 있었지만 결과물은 훌륭합니다.',
    date: '2026-01-28',
  },
];

export const proposalRequests: ProposalRequest[] = [
  {
    id: 'req-1',
    title: '레티놀 세럼 안정화 연구',
    client: '스킨사이언스',
    category: '포뮬레이션',
    budget: '₩3,000,000 ~ ₩5,000,000',
    deadline: '2026-02-28',
    isNew: true,
  },
  {
    id: 'req-2',
    title: '중국 NMPA 등록 지원',
    client: '코스모브랜드',
    category: '규제 인허가',
    budget: '₩2,000,000 ~ ₩3,500,000',
    deadline: '2026-03-15',
    isNew: true,
  },
  {
    id: 'req-3',
    title: '비건 인증 컨설팅',
    client: '플랜트뷰티',
    category: '인증',
    budget: '₩1,500,000 ~ ₩2,500,000',
    deadline: '2026-03-05',
    isNew: false,
  },
];
