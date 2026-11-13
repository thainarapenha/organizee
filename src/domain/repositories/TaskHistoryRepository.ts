import type { TaskHistoryResponse } from "@/domain/entities/TaskHistory";
import type { TaskRoom } from "@/domain/entities/Task";

export interface GetTaskHistoryParams {
  from?: string;
  to?: string;
  responsibleMemberId?: string;
  room?: TaskRoom;
  taskId?: string;
  page?: number;
  limit?: number;
}

export interface TaskHistoryRepository {
  getHistory(params?: GetTaskHistoryParams): Promise<TaskHistoryResponse>;
}
