import type { TaskRepository, UpdateTaskOccurrenceStatus } from "@/domain/repositories/TaskRepository";

export class UpdateTaskOccurrenceUseCase {
  constructor(
    private readonly taskRepository: TaskRepository,
  ) { }

  async execute(
    occurrenceId: string,
    status: UpdateTaskOccurrenceStatus,
  ): Promise<void> {
    return this.taskRepository.updateOccurrenceStatus(
      occurrenceId,
      status,
    );
  }
}