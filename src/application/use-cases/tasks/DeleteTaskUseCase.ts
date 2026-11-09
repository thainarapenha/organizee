import type { TaskRepository } from "@/domain/repositories/TaskRepository";

export class DeleteTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) { }

  async execute(taskId: string): Promise<void> {
    await this.taskRepository.delete(taskId);
  }
}
