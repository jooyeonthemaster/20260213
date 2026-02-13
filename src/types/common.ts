export type ID = string;

export interface Timestamp {
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: { code: string; message: string; details?: Record<string, string[]> };
  meta?: { page?: number; total?: number; took?: number };
}

export interface FileAttachment {
  id: ID;
  name: string;
  url: string;
  type: string;
  size: number;
  uploadedBy: ID;
  uploadedAt: string;
}

export type Locale = 'ko' | 'en' | 'ja' | 'zh';

export type Currency = 'KRW' | 'USD' | 'JPY' | 'CNY' | 'EUR';
