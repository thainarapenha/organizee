import { Ionicons } from "@expo/vector-icons";
import type { Task, TaskItemData } from "@/types/tasks";
import { formatTaskDate, parseTaskDate, startOfDay } from "@/utils/date";

export const ROOM_ICONS: Record<Task["room"], keyof typeof Ionicons.glyphMap> = {
  living_room: "home-outline",
  kitchen: "restaurant-outline",
  bedroom: "bed-outline",
  bathroom: "water-outline",
};
export const toTaskItemData = (task: Task, currentDate: Date): TaskItemData => {
  const isOverdue =
    task.status === "pending" &&
    startOfDay(parseTaskDate(task.endDate)) <
    startOfDay(currentDate);

  return {
    id: task.id,
    title: task.description,
    status:
      task.status === "completed"
        ? "concluido"
        : isOverdue
          ? "atrasado"
          : "pendente",
    date: formatTaskDate(task.startDate),
    icon: ROOM_ICONS[task.room],
  };
};