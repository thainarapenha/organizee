import type {
  TaskHistoryResponse,
} from "@/domain/entities/TaskHistory";
import type {
  GetTaskHistoryParams,
  TaskHistoryRepository,
} from "@/domain/repositories/TaskHistoryRepository";

export class GetTaskHistoryUseCase {
  constructor(
    private readonly taskHistoryRepository: TaskHistoryRepository,
  ) { }

  async execute(
    params?: GetTaskHistoryParams,
  ): Promise<TaskHistoryResponse> {
    return this.taskHistoryRepository.getHistory(params);
  }
}
