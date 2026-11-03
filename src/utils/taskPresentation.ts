import { Ionicons } from "@expo/vector-icons";

import type { TaskRoom } from "@/domain/entities/Task";
import type { DashboardTask, TaskItemData } from "@/types/tasks";
import { formatTaskDate } from "@/utils/date";

export const ROOM_ICONS: Record<
  TaskRoom,
  keyof typeof Ionicons.glyphMap
> = {
  living_room: "home-outline",
  kitchen: "restaurant-outline",
  bedroom: "bed-outline",
  bathroom: "water-outline",
};

export const toTaskItemData = (
  task: DashboardTask,
): TaskItemData => {
  return {
    id: task.id,
    title: task.description,
    status:
      task.status === "completed"
        ? "concluido"
        : task.status === "overdue"
          ? "atrasado"
          : "pendente",
    date: formatTaskDate(task.scheduledDate),
    icon: ROOM_ICONS[task.room],
  };
};