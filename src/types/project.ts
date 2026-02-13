import { ID, Timestamp, FileAttachment, Currency } from './common';
import { UserRole } from './user';

export type ProjectStatus =
  | 'draft' | 'open' | 'in_progress' | 'review'
  | 'completed' | 'cancelled' | 'on_hold';

export type ProjectPhase =
  | 'discovery' | 'formulation' | 'design' | 'regulatory'
  | 'production' | 'launch_prep' | 'launch';

export interface Project extends Timestamp {
  id: ID;
  title: string;
  description: string;
  creatorId: ID;
  creatorName: string;
  status: ProjectStatus;
  currentPhase: ProjectPhase;
  productCategory: string;
  targetMarkets: string[];
  budget: { total: number; spent: number; currency: Currency };
  timeline: { startDate: string; endDate: string; estimatedEndDate: string };
  team: ProjectTeamMember[];
  milestones: Milestone[];
  tags: string[];
  thumbnail?: string;
  isPrivate: boolean;
  completionPercentage: number;
}

export interface ProjectTeamMember {
  userId: ID;
  name: string;
  avatar?: string;
  role: UserRole;
  specialization?: string;
  joinedAt: string;
}

export type MilestoneStatus = 'pending' | 'in_progress' | 'review' | 'approved' | 'revision_requested';

export interface Milestone extends Timestamp {
  id: ID;
  projectId: ID;
  title: string;
  description: string;
  phase: ProjectPhase;
  status: MilestoneStatus;
  order: number;
  dueDate: string;
  paymentAmount: { amount: number; currency: Currency };
  deliverables: string[];
  tasks: Task[];
  approvedBy?: ID;
  approvedAt?: string;
}

export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Task extends Timestamp {
  id: ID;
  milestoneId: ID;
  projectId: ID;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeId?: ID;
  assigneeName?: string;
  assigneeAvatar?: string;
  dueDate?: string;
  attachments: FileAttachment[];
  comments: TaskComment[];
  tags: string[];
  order: number;
}

export interface TaskComment extends Timestamp {
  id: ID;
  taskId: ID;
  authorId: ID;
  authorName: string;
  authorAvatar?: string;
  content: string;
  attachments: FileAttachment[];
}
