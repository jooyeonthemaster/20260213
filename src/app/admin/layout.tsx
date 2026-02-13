'use client';

import { Sidebar } from '@/components/organisms/sidebar';
import {
  LayoutDashboard, Users, UserCheck, FolderKanban,
  DollarSign, BarChart3, FileText, Settings,
} from 'lucide-react';
import { ROUTES } from '@/lib/constants/routes';

const adminNavItems = [
  { label: '대시보드', href: ROUTES.ADMIN.DASHBOARD, icon: LayoutDashboard },
  { label: '사용자 관리', href: ROUTES.ADMIN.USERS, icon: Users },
  { label: '전문가 검증', href: ROUTES.ADMIN.EXPERTS, icon: UserCheck, badge: '7' },
  { label: '프로젝트', href: ROUTES.ADMIN.PROJECTS, icon: FolderKanban },
  { label: '결제 관리', href: ROUTES.ADMIN.PAYMENTS, icon: DollarSign },
  { label: '분석', href: ROUTES.ADMIN.ANALYTICS, icon: BarChart3 },
  { label: '콘텐츠', href: ROUTES.ADMIN.CONTENT, icon: FileText },
  { label: '설정', href: ROUTES.ADMIN.SETTINGS, icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-cream-50 dark:bg-dark-900">
      <Sidebar
        items={adminNavItems}
        role="admin"
        userName="관리자"
        userEmail="admin@cloverclub.io"
      />
      <main className="ml-[280px] min-h-screen transition-all duration-300">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
