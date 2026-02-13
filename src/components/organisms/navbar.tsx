'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Clover, Menu, X, Globe, ChevronDown, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { GlassButton } from '@/components/atoms/glass-button';
import { ROUTES } from '@/lib/constants/routes';

const navLinks = [
  { label: '전문가 찾기', href: ROUTES.EXPERTS },
  { label: '프로젝트', href: ROUTES.PROJECTS },
  { label: '글로벌 인허가', href: ROUTES.REGULATORY },
  { label: 'AI 도구', href: ROUTES.AI_TOOLS },
  { label: '매거진', href: ROUTES.MAGAZINE },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <nav
        className={cn(
          'mx-auto max-w-7xl rounded-2xl transition-all duration-500',
          'glass-elevated',
          isScrolled && 'shadow-lg'
        )}
      >
        <div className="flex items-center justify-between h-16 px-6">
          {/* Logo */}
          <Link href={ROUTES.HOME} className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center group-hover:bg-emerald-500 transition-colors">
              <Clover className="w-5 h-5 text-white" />
            </div>
            <span
              className="text-xl font-bold text-cream-900 dark:text-cream-100"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              CloverClub
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-cream-700 dark:text-cream-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors rounded-lg hover:bg-cream-200/50 dark:hover:bg-dark-700/50"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-cream-600 hover:text-cream-900 dark:text-cream-400 dark:hover:text-cream-100 transition-colors rounded-lg hover:bg-cream-200/50 dark:hover:bg-dark-700/50">
              <Globe className="w-4 h-4" />
              <span>KO</span>
              <ChevronDown className="w-3 h-3" />
            </button>
            <Link href={ROUTES.AUTH.LOGIN}>
              <GlassButton variant="ghost" size="sm">
                로그인
              </GlassButton>
            </Link>
            <Link href={ROUTES.AUTH.REGISTER}>
              <GlassButton
                variant="primary"
                size="sm"
                icon={<Sparkles className="w-4 h-4" />}
              >
                시작하기
              </GlassButton>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-cream-700 dark:text-cream-300 hover:bg-cream-200/50 dark:hover:bg-dark-700/50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden border-t border-[var(--glass-border)]"
            >
              <div className="px-4 py-4 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-4 py-3 text-sm font-medium text-cream-700 dark:text-cream-300 hover:text-emerald-600 rounded-xl hover:bg-cream-200/50 dark:hover:bg-dark-700/50"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-[var(--glass-border)]">
                  <Link href={ROUTES.AUTH.LOGIN}>
                    <GlassButton variant="outline" size="md" className="w-full">
                      로그인
                    </GlassButton>
                  </Link>
                  <Link href={ROUTES.AUTH.REGISTER}>
                    <GlassButton
                      variant="primary"
                      size="md"
                      className="w-full"
                      icon={<Sparkles className="w-4 h-4" />}
                    >
                      시작하기
                    </GlassButton>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
