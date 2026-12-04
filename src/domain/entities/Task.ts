import type { TaskOccurrence } from "@/domain/entities/TaskOccurrence"

export type TaskRoom =
  | "living_room"
  | "kitchen"
  | "bedroom"
  | "balcony"
  | "garage"
  | "bathroom"
  | "laundry_area"
  | "bills"
  | "other"

export type RecurrenceIntervalWeeks = 1 | 2 | 3 | 4

export interface Task {
  id: string
  apartmentId: string
  responsibleMemberId: string | null
  room: TaskRoom
  description: string
  recurrenceStartDate: string
  recurrenceIntervalWeeks: RecurrenceIntervalWeeks | null
  occurrences: TaskOccurrence[]
  createdAt: string
  updatedAt: string
}
