import { api } from "@/infrastructure/api/api";

import type { Task } from "@/domain/entities/Task";
import type { TaskRepository, UpdateTaskOccurrenceStatus } from "@/domain/repositories/TaskRepository";
import type { CreateTaskData } from "@/domain/repositories/TaskRepository";

export class TaskRepositoryImpl implements TaskRepository {
  async getAll(): Promise<Task[]> {
    return api.get<Task[]>("/tasks");
  }

  async create(data: CreateTaskData): Promise<void> {
    await api.post("/tasks", data);
  }

  async updateOccurrenceStatus(
    occurrenceId: string,
    status: UpdateTaskOccurrenceStatus,
  ): Promise<void> {
    await api.patch<void>(
      `/task-occurrences/${occurrenceId}`,
      { status },
    );
  }

  async delete(taskId: string): Promise<void> {
    await api.delete<void>(`/tasks/${taskId}`);
  }
}
