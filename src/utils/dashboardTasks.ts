import type { Task } from "@/domain/entities/Task";
import type { DashboardTask } from "@/types/tasks";
import { isSameDay, parseTaskDate, startOfDay } from "@/utils/date";

interface DashboardTasksResult {
  overdueTasks: DashboardTask[];
  pendingTasks: DashboardTask[];
  doneTasks: DashboardTask[];
  visiblePendingTasks: DashboardTask[];
}

const getTaskOccurrences = (
  tasks: Task[],
  currentDate: Date,
): DashboardTask[] => {
  const today = startOfDay(currentDate);

  return tasks
    .filter((task) => task.isActive)
    .flatMap((task) =>
      task.occurrences.map((occurrence) => {
        const scheduledDate = parseTaskDate(occurrence.scheduledDate);
        const isOverdue =
          occurrence.status === "pending" &&
          startOfDay(scheduledDate) < today;

        return {
          id: occurrence.id,
          taskId: task.id,
          description: task.description,
          room: task.room,
          scheduledDate: occurrence.scheduledDate,
          status: isOverdue ? "overdue" : occurrence.status,
          isRecurring: task.recurrenceIntervalWeeks !== null,
        };
      }),
    );
};

const isScheduledForDate = (
  task: DashboardTask,
  date: Date,
): boolean => {
  return isSameDay(
    parseTaskDate(task.scheduledDate),
    date,
  );
};

export const getDashboardTasks = (
  tasks: Task[],
  selectedDate: Date,
  currentDate: Date,
): DashboardTasksResult => {
  const today = startOfDay(currentDate);
  const isViewingToday = isSameDay(selectedDate, today);

  const occurrences = getTaskOccurrences(tasks, today);

  const overdueTasks = occurrences.filter(
    (task) => task.status === "overdue",
  );

  const dayTasks = occurrences.filter((task) =>
    isScheduledForDate(task, selectedDate),
  );

  const pendingTasks = dayTasks.filter(
    (task) => task.status === "pending",
  );

  const doneTasks = dayTasks.filter(
    (task) => task.status === "completed",
  );

  const visiblePendingTasks = [
    ...(isViewingToday ? overdueTasks : []),
    ...pendingTasks,
  ].sort((first, second) => {
    const firstDate = startOfDay(
      parseTaskDate(first.scheduledDate),
    ).getTime();

    const secondDate = startOfDay(
      parseTaskDate(second.scheduledDate),
    ).getTime();

    return firstDate - secondDate;
  });

  return {
    overdueTasks,
    pendingTasks,
    doneTasks,
    visiblePendingTasks,
  };
};