import { GetTasksUseCase } from "@/application/use-cases/tasks/GetTasksUseCase";
import { CreateTaskUseCase } from "@/application/use-cases/tasks/CreateTaskUseCase";
import { UpdateTaskOccurrenceUseCase } from "@/application/use-cases/tasks/UpdateTaskOccurrenceUseCase";
import { DeleteTaskUseCase } from "@/application/use-cases/tasks/DeleteTaskUseCase";

import { TaskRepositoryImpl } from "@/infrastructure/repositories/TaskRepositoryImpl";

const taskRepository = new TaskRepositoryImpl();

export const getTasksUseCase = new GetTasksUseCase(
  taskRepository,
);

export const createTaskUseCase = new CreateTaskUseCase(
  taskRepository,
);

export const updateTaskOccurrenceUseCase = new UpdateTaskOccurrenceUseCase(
  taskRepository,
);

export const deleteTaskUseCase = new DeleteTaskUseCase(
  taskRepository,
);
