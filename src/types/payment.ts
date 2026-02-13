import { ID, Timestamp, Currency } from './common';

export type PaymentStatus =
  | 'pending' | 'escrow_held' | 'escrow_released'
  | 'completed' | 'refunded' | 'disputed' | 'failed';

export type PaymentMethod = 'card' | 'bank_transfer' | 'kakao_pay' | 'naver_pay' | 'paypal';

export interface Payment extends Timestamp {
  id: ID;
  projectId: ID;
  projectTitle: string;
  milestoneId: ID;
  milestoneTitle: string;
  payerId: ID;
  payerName: string;
  payeeId: ID;
  payeeName: string;
  amount: number;
  currency: Currency;
  platformFee: number;
  netAmount: number;
  status: PaymentStatus;
  method: PaymentMethod;
  escrowReleasedAt?: string;
  refundedAt?: string;
  disputeId?: string;
  transactionId?: string;
  invoiceUrl?: string;
}

export interface PaymentSummary {
  totalEarnings: number;
  pendingPayments: number;
  escrowHeld: number;
  availableBalance: number;
  currency: Currency;
  recentTransactions: Payment[];
}

export type SubscriptionPlan = 'free' | 'starter' | 'professional' | 'enterprise';

export interface Subscription {
  id: ID;
  userId: ID;
  plan: SubscriptionPlan;
  status: 'active' | 'cancelled' | 'expired' | 'trial';
  startDate: string;
  endDate: string;
  autoRenew: boolean;
  features: string[];
  price: { amount: number; currency: Currency; interval: 'monthly' | 'yearly' };
}
