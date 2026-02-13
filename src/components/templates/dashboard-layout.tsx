'use client';

import { ReactNode } from 'react';
import { Sidebar } from '@/components/organisms/sidebar';
import type { SidebarItem } from '@/components/organisms/sidebar';

// Re-export for convenience
export type { SidebarItem };

interface DashboardLayoutProps {
  children: ReactNode;
  sidebarItems: SidebarItem[];
  role: 'creator' | 'expert' | 'admin';
  userName?: string;
  userEmail?: string;
}

export function DashboardLayout({
  children,
  sidebarItems,
  role,
  userName,
  userEmail,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-cream-50 dark:bg-dark-900">
      <Sidebar
        items={sidebarItems}
        role={role}
        userName={userName}
        userEmail={userEmail}
      />
      <main className="ml-[280px] min-h-screen transition-all duration-300">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
