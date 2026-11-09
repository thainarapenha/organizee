import type { Task } from "@/domain/entities/Task";

export type UpdateTaskOccurrenceStatus = "pending" | "completed";

export interface CreateTaskData {
  room: Task["room"];
  description: string;
  scheduledDate: string;
  recurrenceIntervalWeeks: 1 | 2 | 3 | 4 | null;
}

export interface TaskRepository {
  getAll(): Promise<Task[]>;
  create(data: CreateTaskData): Promise<void>;
  updateOccurrenceStatus(occurrenceId: string, status: UpdateTaskOccurrenceStatus): Promise<void>;
  delete(taskId: string): Promise<void>;
}
