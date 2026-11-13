import { api } from "@/infrastructure/api/api";

import type {
  TaskHistoryResponse,
} from "@/domain/entities/TaskHistory";
import type {
  GetTaskHistoryParams,
  TaskHistoryRepository,
} from "@/domain/repositories/TaskHistoryRepository";

const buildQueryString = (params: GetTaskHistoryParams = {}): string => {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      query.set(key, String(value));
    }
  });

  const queryString = query.toString();

  return queryString ? `?${queryString}` : "";
};

export class TaskHistoryRepositoryImpl implements TaskHistoryRepository {
  async getHistory(
    params?: GetTaskHistoryParams,
  ): Promise<TaskHistoryResponse> {
    return api.get<TaskHistoryResponse>(
      `/task-occurrences/history${buildQueryString(params)}`,
    );
  }
}
