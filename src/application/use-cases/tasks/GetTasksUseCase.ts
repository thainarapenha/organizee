import type { Task } from "@/domain/entities/Task";
import type { TaskRepository } from "@/domain/repositories/TaskRepository";

export class GetTasksUseCase {
  constructor(
    private readonly taskRepository: TaskRepository,
  ) { }

  async execute(): Promise<Task[]> {
    return this.taskRepository.getAll();
  }
}