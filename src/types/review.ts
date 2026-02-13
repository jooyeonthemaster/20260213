import { ID, Timestamp } from './common';

export interface Review extends Timestamp {
  id: ID;
  projectId: ID;
  projectTitle: string;
  reviewerId: ID;
  reviewerName: string;
  reviewerAvatar?: string;
  revieweeId: ID;
  revieweeName: string;
  overallRating: number; // 1-5
  categoryRatings: {
    communication: number;
    quality: number;
    timeliness: number;
    expertise: number;
    value: number;
  };
  comment: string;
  isPublic: boolean;
  response?: {
    content: string;
    respondedAt: string;
  };
  helpful: number;
}
