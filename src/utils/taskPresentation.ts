import type { DashboardTask, TaskItemData } from "@/types/tasks"
import { formatTaskDate } from "@/utils/date"

export const toTaskItemData = (
  task: DashboardTask,
): TaskItemData => {
  return {
    id: task.id,
    title: task.description,
    room: task.room,
    status:
      task.status === "completed"
        ? "concluido"
        : task.status === "overdue"
          ? "atrasado"
          : "pendente",
    date: formatTaskDate(task.scheduledDate),
  }
}
