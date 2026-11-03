import type { CreateTaskData, TaskRepository } from "@/domain/repositories/TaskRepository";

export class CreateTaskUseCase {
  constructor(
    private readonly taskRepository: TaskRepository,
  ) { }

  async execute(data: CreateTaskData): Promise<void> {
    return this.taskRepository.create(data);
  }
}