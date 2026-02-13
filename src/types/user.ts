import { ID, Timestamp, FileAttachment, Locale, Currency } from './common';

export type UserRole = 'creator' | 'expert' | 'admin';
export type AdminSubRole = 'super' | 'operations' | 'finance' | 'content' | 'support';
export type VerificationStatus = 'unverified' | 'basic' | 'professional' | 'premium';
export type AccountStatus = 'active' | 'suspended' | 'deactivated' | 'deleted';

export interface User extends Timestamp {
  id: ID;
  email: string;
  name: string;
  displayName: string;
  avatar?: string;
  role: UserRole;
  secondaryRole?: UserRole;
  adminSubRole?: AdminSubRole;
  phone?: string;
  location?: string;
  bio?: string;
  language: Locale;
  currency: Currency;
  timezone: string;
  emailVerified: boolean;
  phoneVerified: boolean;
  twoFactorEnabled: boolean;
  accountStatus: AccountStatus;
  lastLoginAt?: string;
  onboardingCompleted: boolean;
  socialLinks?: {
    website?: string;
    instagram?: string;
    linkedin?: string;
  };
}

export interface CreatorProfile {
  userId: ID;
  brandName?: string;
  brandStory?: string;
  brandStage: 'idea' | 'concept' | 'formula_ready' | 'production_ready' | 'scaling';
  productCategories: ProductCategory[];
  targetMarkets: TargetMarket[];
  budgetRange?: { min: number; max: number; currency: Currency };
  projectCount: number;
  reviewsFromExperts: number;
  averageRating: number;
}

export interface ExpertProfile extends Timestamp {
  userId: ID;
  headline: string;
  specializations: ExpertSpecialization[];
  subcategories: string[];
  yearsOfExperience: number;
  notableClients?: string[];
  portfolio: PortfolioItem[];
  certifications: Certification[];
  serviceTiers: ServiceTier[];
  customQuoteEnabled: boolean;
  availability: ExpertAvailability;
  averageResponseTime: number; // in hours
  languages: { language: Locale; proficiency: 'native' | 'fluent' | 'intermediate' | 'basic' }[];
  workingHours?: { start: string; end: string; timezone: string };
  stats: ExpertStats;
  verificationStatus: VerificationStatus;
  tier: ExpertTier;
  badges: ExpertBadge[];
  featured: boolean;
  hourlyRate?: { amount: number; currency: Currency };
}

export type ExpertSpecialization =
  | 'formulation' | 'package_design' | 'branding' | 'marketing'
  | 'regulatory' | 'supply_chain' | 'business_strategy';

export type ProductCategory =
  | 'skincare' | 'makeup' | 'haircare' | 'bodycare'
  | 'fragrance' | 'supplements' | 'tools_devices';

export type TargetMarket =
  | 'korea' | 'north_america' | 'eu' | 'japan'
  | 'china' | 'southeast_asia' | 'middle_east';

export type ExpertAvailability = 'available' | 'busy' | 'on_vacation' | 'not_taking';

export type ExpertTier = 'new' | 'rising' | 'pro' | 'master' | 'elite';

export interface PortfolioItem {
  id: ID;
  title: string;
  description: string;
  images: FileAttachment[];
  category: ExpertSpecialization;
  tags: string[];
  clientName?: string;
  year?: number;
}

export interface Certification {
  id: ID;
  name: string;
  issuer: string;
  issuedAt: string;
  expiresAt?: string;
  verified: boolean;
  document?: FileAttachment;
}

export interface ServiceTier {
  id: ID;
  name: 'basic' | 'standard' | 'premium';
  title: string;
  description: string;
  price: { amount: number; currency: Currency };
  deliveryDays: number;
  revisions: number;
  features: string[];
}

export interface ExpertStats {
  projectsCompleted: number;
  repeatClientRate: number;
  onTimeDeliveryRate: number;
  averageRating: number;
  totalReviews: number;
  totalEarnings: number;
}

export interface ExpertBadge {
  type: 'top_rated' | 'fast_responder' | 'verified_pro' | 'rising_star' | 'best_seller';
  awardedAt: string;
}
