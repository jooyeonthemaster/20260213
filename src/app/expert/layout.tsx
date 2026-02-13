'use client';

import { Sidebar } from '@/components/organisms/sidebar';
import {
  LayoutDashboard, User, FolderKanban, FileText,
  DollarSign, Star, Calendar, MessageSquare, Settings,
} from 'lucide-react';
import { ROUTES } from '@/lib/constants/routes';

const expertNavItems = [
  { label: '대시보드', href: ROUTES.EXPERT.DASHBOARD, icon: LayoutDashboard },
  { label: '프로필 관리', href: ROUTES.EXPERT.PROFILE, icon: User },
  { label: '프로젝트', href: ROUTES.EXPERT.PROJECTS, icon: FolderKanban, badge: '2' },
  { label: '제안서', href: ROUTES.EXPERT.PROPOSALS, icon: FileText },
  { label: '수익', href: ROUTES.EXPERT.EARNINGS, icon: DollarSign },
  { label: '리뷰', href: ROUTES.EXPERT.REVIEWS, icon: Star },
  { label: '일정 관리', href: ROUTES.EXPERT.AVAILABILITY, icon: Calendar },
  { label: '메시지', href: ROUTES.EXPERT.MESSAGES, icon: MessageSquare, badge: '3' },
  { label: '설정', href: ROUTES.EXPERT.SETTINGS, icon: Settings },
];

export default function ExpertLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-cream-50 dark:bg-dark-900">
      <Sidebar
        items={expertNavItems}
        role="expert"
        userName="김서연"
        userEmail="seoyeon@example.com"
      />
      <main className="ml-[280px] min-h-screen transition-all duration-300">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
