import type { Task } from "@/types/tasks";
import { isSameDay, parseTaskDate, startOfDay } from "@/utils/date";

interface DashboardTasksResult {
  overdueTasks: Task[];
  pendingTasks: Task[];
  doneTasks: Task[];
  visiblePendingTasks: Task[];
}

const isScheduledForDate = (task: Task, date: Date): boolean => {
  const selectedDay = startOfDay(date).getTime();
  const startDate = startOfDay(parseTaskDate(task.startDate)).getTime();
  const endDate = startOfDay(parseTaskDate(task.endDate)).getTime();

  return selectedDay >= startDate && selectedDay <= endDate;
};

export const getDashboardTasks = (
  tasks: Task[],
  selectedDate: Date,
  currentDate: Date
): DashboardTasksResult => {
  const today = startOfDay(currentDate);
  const isViewingToday = isSameDay(selectedDate, today);

  const overdueTasks = tasks.filter(
    (task) =>
      task.status === "pending" &&
      startOfDay(parseTaskDate(task.endDate)) < today
  );

  const dayTasks = tasks.filter((task) =>
    isScheduledForDate(task, selectedDate)
  );

  const pendingTasks = dayTasks.filter(
    (task) => task.status === "pending"
  );

  const doneTasks = dayTasks.filter(
    (task) => task.status === "completed"
  );

  const overdueIds = new Set(overdueTasks.map((task) => task.id));

  const visiblePendingTasks = [
    ...(isViewingToday ? overdueTasks : []),
    ...pendingTasks.filter((task) => !overdueIds.has(task.id)),
  ].sort((first, second) => {
    const firstDate = startOfDay(parseTaskDate(first.endDate)).getTime();
    const secondDate = startOfDay(parseTaskDate(second.endDate)).getTime();

    const firstIsOverdue = firstDate < today.getTime();
    const secondIsOverdue = secondDate < today.getTime();

    if (firstIsOverdue !== secondIsOverdue) {
      return firstIsOverdue ? -1 : 1;
    }

    return firstDate - secondDate;
  });

  return {
    overdueTasks,
    pendingTasks,
    doneTasks,
    visiblePendingTasks,
  };
};