import { create } from 'zustand';
import { ExpertSpecialization, ExpertAvailability, ExpertTier } from '@/types/user';
import { Currency } from '@/types/common';

interface FilterState {
  search: string;
  specializations: ExpertSpecialization[];
  availability: ExpertAvailability[];
  tiers: ExpertTier[];
  priceRange: { min: number; max: number };
  currency: Currency;
  rating: number;
  languages: string[];
  sortBy: 'relevance' | 'rating' | 'price_low' | 'price_high' | 'reviews' | 'response_time';

  setSearch: (search: string) => void;
  toggleSpecialization: (spec: ExpertSpecialization) => void;
  toggleAvailability: (avail: ExpertAvailability) => void;
  toggleTier: (tier: ExpertTier) => void;
  setPriceRange: (range: { min: number; max: number }) => void;
  setRating: (rating: number) => void;
  setSortBy: (sort: FilterState['sortBy']) => void;
  resetFilters: () => void;
}

const defaultFilters = {
  search: '',
  specializations: [] as ExpertSpecialization[],
  availability: [] as ExpertAvailability[],
  tiers: [] as ExpertTier[],
  priceRange: { min: 0, max: 10000000 },
  currency: 'KRW' as Currency,
  rating: 0,
  languages: [] as string[],
  sortBy: 'relevance' as const,
};

export const useFilterStore = create<FilterState>((set) => ({
  ...defaultFilters,

  setSearch: (search) => set({ search }),
  toggleSpecialization: (spec) => set((state) => ({
    specializations: state.specializations.includes(spec)
      ? state.specializations.filter((s) => s !== spec)
      : [...state.specializations, spec],
  })),
  toggleAvailability: (avail) => set((state) => ({
    availability: state.availability.includes(avail)
      ? state.availability.filter((a) => a !== avail)
      : [...state.availability, avail],
  })),
  toggleTier: (tier) => set((state) => ({
    tiers: state.tiers.includes(tier)
      ? state.tiers.filter((t) => t !== tier)
      : [...state.tiers, tier],
  })),
  setPriceRange: (priceRange) => set({ priceRange }),
  setRating: (rating) => set({ rating }),
  setSortBy: (sortBy) => set({ sortBy }),
  resetFilters: () => set(defaultFilters),
}));
