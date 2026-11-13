export type TaskOccurrenceStatus =
  | "pending"
  | "completed"
  | "overdue";

export interface TaskOccurrence {
  id: string;
  taskId: string;
  scheduledDate: string;
  status: TaskOccurrenceStatus;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
}