import type { TaskRoom } from "@/domain/entities/Task";

export interface TaskHistoryResponsible {
  memberId: string | null;
  userId: string | null;
  name: string | null;
}

export interface TaskHistoryItem {
  id: string;
  taskId: string | null;
  description: string;
  room: TaskRoom;
  responsible: TaskHistoryResponsible;
  apartmentId: string;
  scheduledDate: string;
  completedAt: string | null;
}

export interface TaskHistoryPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface TaskHistoryResponse {
  items: TaskHistoryItem[];
  pagination: TaskHistoryPagination;
}
