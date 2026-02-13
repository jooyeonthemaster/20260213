'use client';

import { Sidebar } from '@/components/organisms/sidebar';
import {
  LayoutDashboard, FolderKanban, Users, Bot, MessageSquare,
  CreditCard, Settings,
} from 'lucide-react';
import { ROUTES } from '@/lib/constants/routes';

const creatorNavItems = [
  { label: '대시보드', href: ROUTES.CREATOR.DASHBOARD, icon: LayoutDashboard },
  { label: '프로젝트', href: ROUTES.CREATOR.PROJECTS, icon: FolderKanban, badge: '3' },
  { label: '전문가 찾기', href: ROUTES.CREATOR.EXPERTS, icon: Users },
  { label: 'AI 도구', href: ROUTES.CREATOR.AI_TOOLS, icon: Bot },
  { label: '메시지', href: ROUTES.CREATOR.MESSAGES, icon: MessageSquare, badge: '5' },
  { label: '결제', href: ROUTES.CREATOR.BILLING, icon: CreditCard },
  { label: '설정', href: ROUTES.CREATOR.SETTINGS, icon: Settings },
];

export default function CreatorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-cream-50 dark:bg-dark-900">
      <Sidebar
        items={creatorNavItems}
        role="creator"
        userName="김지은"
        userEmail="jieun@example.com"
      />
      <main className="ml-[280px] min-h-screen transition-all duration-300">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
