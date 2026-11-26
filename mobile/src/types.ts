export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  progressPercentage: number;
  targetDate: string | null;
  userId: number;
  createdAt: string;
  updatedAt: string;
}
