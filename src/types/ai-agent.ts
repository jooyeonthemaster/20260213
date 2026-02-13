import { ID, Timestamp, Locale } from './common';

export type AIServiceType =
  | 'compliance_check' | 'ingredient_screening'
  | 'translation' | 'market_analysis' | 'document_generation';

export type AIRequestStatus = 'queued' | 'processing' | 'completed' | 'failed';

export interface AIAgentRequest extends Timestamp {
  id: ID;
  userId: ID;
  serviceType: AIServiceType;
  status: AIRequestStatus;
  input: Record<string, unknown>;
  processingStartedAt?: string;
  completedAt?: string;
  error?: string;
}

export interface AIAgentResponse extends Timestamp {
  id: ID;
  requestId: ID;
  serviceType: AIServiceType;
  result: Record<string, unknown>;
  confidence: number; // 0-1
  sources?: { title: string; url?: string; relevance: number }[];
  warnings?: string[];
  suggestions?: string[];
}

// Compliance Check
export interface ComplianceCheckInput {
  productName: string;
  ingredients: string[];
  targetCountries: string[];
  productCategory: string;
  claims?: string[];
}

export interface ComplianceCheckResult {
  overallStatus: 'compliant' | 'non_compliant' | 'needs_review';
  countryResults: {
    country: string;
    status: 'compliant' | 'non_compliant' | 'needs_review';
    issues: { severity: 'critical' | 'warning' | 'info'; description: string; regulation: string }[];
    recommendations: string[];
  }[];
}

// Ingredient Screening
export interface IngredientScreeningInput {
  ingredients: { name: string; concentration?: number }[];
  targetCountries: string[];
}

export interface IngredientScreeningResult {
  ingredients: {
    name: string;
    inciName: string;
    safetyRating: 'safe' | 'caution' | 'restricted' | 'banned';
    ewgScore?: number;
    restrictions: { country: string; maxConcentration?: number; notes: string }[];
    alternatives?: string[];
  }[];
  interactions: { ingredients: string[]; type: 'warning' | 'info'; description: string }[];
}

// Translation
export interface TranslationInput {
  text: string;
  sourceLanguage: Locale;
  targetLanguages: Locale[];
  context: 'product_label' | 'marketing' | 'regulatory' | 'general';
  glossary?: Record<string, string>;
}

export interface TranslationResult {
  translations: {
    language: Locale;
    text: string;
    alternatives?: string[];
    culturalNotes?: string[];
  }[];
}

// Market Analysis
export interface MarketAnalysisInput {
  productCategory: string;
  targetCountry: string;
  priceRange?: { min: number; max: number };
  targetDemographic?: string;
}

export interface MarketAnalysisResult {
  marketSize: { value: number; currency: string; year: number; growthRate: number };
  trends: { name: string; description: string; relevance: number }[];
  competitors: { name: string; marketShare?: number; priceRange: string; strengths: string[] }[];
  opportunities: string[];
  challenges: string[];
  entryStrategy: string;
  readinessScore: number; // 0-100
}
