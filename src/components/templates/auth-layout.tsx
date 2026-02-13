import { MeshBackground } from '@/components/atoms/mesh-background';
import Link from 'next/link';
import { Clover } from 'lucide-react';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative">
      <MeshBackground withGold />

      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 mb-8">
        <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center">
          <Clover className="w-6 h-6 text-white" />
        </div>
        <span
          className="text-2xl font-bold text-cream-900 dark:text-cream-100"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          CloverClub
        </span>
      </Link>

      {/* Card */}
      <div className="w-full max-w-md">
        <div className="glass-prominent rounded-3xl p-8">
          <div className="text-center mb-8">
            <h1
              className="text-2xl font-bold text-cream-900 dark:text-cream-100 mb-2"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {title}
            </h1>
            {subtitle && (
              <p className="text-sm text-cream-600 dark:text-cream-400">
                {subtitle}
              </p>
            )}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
