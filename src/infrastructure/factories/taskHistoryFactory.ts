import { GetTaskHistoryUseCase } from "@/application/use-cases/tasks/GetTaskHistoryUseCase";
import { TaskHistoryRepositoryImpl } from "@/infrastructure/repositories/TaskHistoryRepositoryImpl";

const taskHistoryRepository = new TaskHistoryRepositoryImpl();

export const getTaskHistoryUseCase = new GetTaskHistoryUseCase(
  taskHistoryRepository,
);
