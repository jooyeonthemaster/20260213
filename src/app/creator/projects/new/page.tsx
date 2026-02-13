'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, Check, Sparkles, Target,
  Package, Globe, DollarSign, Calendar, Users,
  Palette, FlaskConical, Megaphone, Shield, Truck, Briefcase
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { GlassCard } from '@/components/atoms/glass-card';
import { GlassButton } from '@/components/atoms/glass-button';
import { GlassInput } from '@/components/atoms/glass-input';
import { Badge } from '@/components/atoms/badge';
import { GradientText } from '@/components/atoms/gradient-text';
import { ROUTES } from '@/lib/constants/routes';

const steps = [
  { number: 1, title: '프로젝트 정보', icon: Target },
  { number: 2, title: '제품 카테고리', icon: Package },
  { number: 3, title: '타겟 시장', icon: Globe },
  { number: 4, title: '예산 & 일정', icon: DollarSign },
  { number: 5, title: '필요 전문가', icon: Users },
];

const productCategories = [
  { id: 'skincare', label: '스킨케어', icon: FlaskConical, description: '세럼, 크림, 토너, 에센스 등' },
  { id: 'makeup', label: '메이크업', icon: Palette, description: '파운데이션, 립스틱, 아이섀도 등' },
  { id: 'haircare', label: '헤어케어', icon: Sparkles, description: '샴푸, 트리트먼트, 에센스 등' },
  { id: 'bodycare', label: '바디케어', icon: Package, description: '바디로션, 핸드크림, 바디워시 등' },
  { id: 'fragrance', label: '향수', icon: Sparkles, description: '오드퍼퓸, 오드뚜왈렛, 바디미스트' },
  { id: 'supplements', label: '이너뷰티', icon: FlaskConical, description: '콜라겐, 비타민, 프로바이오틱스' },
];

const targetMarkets = [
  { id: 'korea', label: '한국', flag: '🇰🇷', regulation: 'MFDS' },
  { id: 'usa', label: '미국', flag: '🇺🇸', regulation: 'FDA' },
  { id: 'eu', label: '유럽', flag: '🇪🇺', regulation: 'EU Regulation' },
  { id: 'japan', label: '일본', flag: '🇯🇵', regulation: 'PMDA' },
  { id: 'china', label: '중국', flag: '🇨🇳', regulation: 'NMPA' },
  { id: 'sea', label: '동남아', flag: '🌏', regulation: 'ASEAN' },
];

const expertTypes = [
  { id: 'formulation', label: '포뮬레이션', icon: FlaskConical, description: '제품 처방 개발' },
  { id: 'package', label: '패키지 디자인', icon: Package, description: '용기 및 박스 디자인' },
  { id: 'branding', label: '브랜딩', icon: Palette, description: '브랜드 아이덴티티 개발' },
  { id: 'marketing', label: '마케팅', icon: Megaphone, description: 'SNS, 인플루언서, 캠페인' },
  { id: 'regulatory', label: '규제/인허가', icon: Shield, description: '수출 규제 및 인증' },
  { id: 'supply', label: '생산/공급망', icon: Truck, description: 'OEM 매칭 및 생산 관리' },
  { id: 'strategy', label: '비즈니스 전략', icon: Briefcase, description: '사업계획 및 투자 유치' },
];

const budgetRanges = [
  { id: 'under5', label: '500만원 미만', range: '~₩5M' },
  { id: '5to15', label: '500만~1,500만원', range: '₩5M~15M' },
  { id: '15to30', label: '1,500만~3,000만원', range: '₩15M~30M' },
  { id: '30to50', label: '3,000만~5,000만원', range: '₩30M~50M' },
  { id: 'over50', label: '5,000만원 이상', range: '₩50M+' },
];

export default function NewProjectPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [projectName, setProjectName] = useState('');
  const [projectDesc, setProjectDesc] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedMarkets, setSelectedMarkets] = useState<string[]>([]);
  const [selectedBudget, setSelectedBudget] = useState<string | null>(null);
  const [selectedExperts, setSelectedExperts] = useState<string[]>([]);

  const toggleMarket = (id: string) => {
    setSelectedMarkets((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const toggleExpert = (id: string) => {
    setSelectedExperts((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1: return projectName.length > 0;
      case 2: return selectedCategory !== null;
      case 3: return selectedMarkets.length > 0;
      case 4: return selectedBudget !== null;
      case 5: return selectedExperts.length > 0;
      default: return false;
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href={ROUTES.CREATOR.PROJECTS}>
          <GlassButton variant="ghost" size="sm" icon={<ArrowLeft className="w-4 h-4" />}>
            돌아가기
          </GlassButton>
        </Link>
        <h1 className="text-xl font-bold text-cream-900 dark:text-cream-100" style={{ fontFamily: 'var(--font-heading)' }}>
          새 프로젝트 만들기
        </h1>
      </div>

      {/* Step indicators */}
      <div className="flex items-center gap-2">
        {steps.map((step, i) => {
          const Icon = step.icon;
          const isActive = currentStep === step.number;
          const isCompleted = currentStep > step.number;
          return (
            <div key={step.number} className="flex items-center gap-2 flex-1">
              <div className={cn(
                'w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all',
                isCompleted ? 'bg-emerald-500 text-white' :
                isActive ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30' :
                'bg-cream-200 dark:bg-dark-700 text-cream-400'
              )}>
                {isCompleted ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
              </div>
              {i < steps.length - 1 && (
                <div className={cn(
                  'flex-1 h-0.5 rounded-full',
                  isCompleted ? 'bg-emerald-400' : 'bg-cream-200 dark:bg-dark-700'
                )} />
              )}
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between px-1">
        {steps.map((step) => (
          <span key={step.number} className={cn(
            'text-[10px] font-medium',
            currentStep >= step.number ? 'text-emerald-600' : 'text-cream-400'
          )}>
            {step.title}
          </span>
        ))}
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
        >
          <GlassCard level="prominent" padding="lg">
            {currentStep === 1 && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-cream-900 dark:text-cream-100" style={{ fontFamily: 'var(--font-heading)' }}>
                  프로젝트 기본 정보
                </h2>
                <GlassInput
                  label="프로젝트 이름"
                  placeholder="예: 비건 세럼 라인 런칭"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                />
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-cream-800 dark:text-cream-200 uppercase tracking-wider">프로젝트 설명</label>
                  <textarea
                    className="w-full h-28 rounded-xl px-4 py-3 text-sm glass-subtle text-cream-900 dark:text-cream-100 placeholder:text-cream-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 resize-none"
                    placeholder="프로젝트의 목표, 원하는 결과물, 특별한 요구사항을 자유롭게 적어주세요"
                    value={projectDesc}
                    onChange={(e) => setProjectDesc(e.target.value)}
                  />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-cream-900 dark:text-cream-100" style={{ fontFamily: 'var(--font-heading)' }}>
                  제품 카테고리 선택
                </h2>
                <p className="text-sm text-cream-600">어떤 제품을 개발하시나요?</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {productCategories.map((cat) => {
                    const Icon = cat.icon;
                    const isSelected = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={cn(
                          'p-4 rounded-xl text-left transition-all border',
                          isSelected
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                            : 'border-[var(--glass-border)] hover:border-cream-300 dark:hover:border-dark-500'
                        )}
                      >
                        <Icon className={cn('w-5 h-5 mb-2', isSelected ? 'text-emerald-600' : 'text-cream-400')} />
                        <p className="text-sm font-medium text-cream-900 dark:text-cream-100">{cat.label}</p>
                        <p className="text-[10px] text-cream-500 mt-0.5">{cat.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-cream-900 dark:text-cream-100" style={{ fontFamily: 'var(--font-heading)' }}>
                  타겟 시장 선택
                </h2>
                <p className="text-sm text-cream-600">판매 대상 국가를 선택하세요 (복수 선택 가능)</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {targetMarkets.map((market) => {
                    const isSelected = selectedMarkets.includes(market.id);
                    return (
                      <button
                        key={market.id}
                        onClick={() => toggleMarket(market.id)}
                        className={cn(
                          'p-4 rounded-xl text-left transition-all border flex items-start gap-3',
                          isSelected
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                            : 'border-[var(--glass-border)] hover:border-cream-300'
                        )}
                      >
                        <span className="text-2xl">{market.flag}</span>
                        <div>
                          <p className="text-sm font-medium text-cream-900 dark:text-cream-100">{market.label}</p>
                          <p className="text-[10px] text-cream-500">{market.regulation}</p>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-emerald-500 ml-auto" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-cream-900 dark:text-cream-100" style={{ fontFamily: 'var(--font-heading)' }}>
                  예산 & 일정
                </h2>
                <div>
                  <p className="text-sm text-cream-600 mb-3">예상 총 예산</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {budgetRanges.map((budget) => (
                      <button
                        key={budget.id}
                        onClick={() => setSelectedBudget(budget.id)}
                        className={cn(
                          'p-3 rounded-xl text-left transition-all border flex items-center justify-between',
                          selectedBudget === budget.id
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                            : 'border-[var(--glass-border)] hover:border-cream-300'
                        )}
                      >
                        <span className="text-sm text-cream-900 dark:text-cream-100">{budget.label}</span>
                        <span className="text-xs text-cream-500">{budget.range}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <GlassInput label="시작 희망일" type="date" icon={<Calendar className="w-4 h-4" />} />
                  <GlassInput label="완료 희망일" type="date" icon={<Calendar className="w-4 h-4" />} />
                </div>
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-cream-900 dark:text-cream-100" style={{ fontFamily: 'var(--font-heading)' }}>
                  필요한 전문가
                </h2>
                <p className="text-sm text-cream-600">어떤 분야의 전문가가 필요하신가요? (복수 선택 가능)</p>
                <div className="grid grid-cols-2 gap-3">
                  {expertTypes.map((expert) => {
                    const Icon = expert.icon;
                    const isSelected = selectedExperts.includes(expert.id);
                    return (
                      <button
                        key={expert.id}
                        onClick={() => toggleExpert(expert.id)}
                        className={cn(
                          'p-4 rounded-xl text-left transition-all border flex items-start gap-3',
                          isSelected
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                            : 'border-[var(--glass-border)] hover:border-cream-300'
                        )}
                      >
                        <Icon className={cn('w-5 h-5 shrink-0 mt-0.5', isSelected ? 'text-emerald-600' : 'text-cream-400')} />
                        <div>
                          <p className="text-sm font-medium text-cream-900 dark:text-cream-100">{expert.label}</p>
                          <p className="text-[10px] text-cream-500">{expert.description}</p>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-emerald-500 ml-auto shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </GlassCard>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <GlassButton
          variant="ghost"
          icon={<ArrowLeft className="w-4 h-4" />}
          onClick={() => setCurrentStep((s) => Math.max(1, s - 1) as 1 | 2)}
          disabled={currentStep === 1}
        >
          이전
        </GlassButton>

        {currentStep < 5 ? (
          <GlassButton
            variant="primary"
            icon={<ArrowRight className="w-4 h-4" />}
            iconPosition="right"
            onClick={() => setCurrentStep((s) => Math.min(5, s + 1) as 1 | 2)}
            disabled={!canProceed()}
          >
            다음
          </GlassButton>
        ) : (
          <GlassButton
            variant="primary"
            icon={<Sparkles className="w-4 h-4" />}
            disabled={!canProceed()}
          >
            프로젝트 생성
          </GlassButton>
        )}
      </div>
    </div>
  );
}
