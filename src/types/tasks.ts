export type TaskStatus = "pending" | "completed";

export type TaskRoom =
  | "living_room"
  | "kitchen"
  | "bedroom"
  | "bathroom";

export type TaskRecurrence = "single" | "weekly";

export interface Task {
  id: string;
  apartmentId: string;
  responsibleMemberId: string;
  createdByMemberId: string;
  room: TaskRoom;
  description: string;
  startDate: string;
  endDate: string;
  recurrence: TaskRecurrence;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}

export type TaskItemStatus = "pendente" | "atrasado" | "concluido";

export interface TaskItemData {
  id: string;
  title: string;
  status: TaskItemStatus;
  date: string;
  icon: string;
}