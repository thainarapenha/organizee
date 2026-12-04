import type {
  Task,
  TaskRoom,
  RecurrenceIntervalWeeks,
} from "@/domain/entities/Task"

import type {
  TaskOccurrence,
  TaskOccurrenceStatus,
} from "@/domain/entities/TaskOccurrence"

export type {
  Task,
  TaskRoom,
  RecurrenceIntervalWeeks,
}

export type {
  TaskOccurrence,
  TaskOccurrenceStatus,
}

export type TaskItemStatus = "pendente" | "atrasado" | "concluido"

export interface DashboardTask {
  id: string
  taskId: string
  description: string
  room: import("@/domain/entities/Task").TaskRoom
  scheduledDate: string
  completedAt: string | null
  status: "pending" | "completed" | "overdue"
  isRecurring: boolean
}

export interface TaskItemData {
  id: string
  title: string
  room: TaskRoom
  status: TaskItemStatus
  date: string
}
