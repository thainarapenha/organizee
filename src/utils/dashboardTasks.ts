import type { Task } from "@/domain/entities/Task";
import type { DashboardTask } from "@/types/tasks";
import { parseTaskDate, startOfDay, startOfWeek } from "@/utils/date";

interface DashboardTasksResult {
  pendingTasks: DashboardTask[];
  doneTasks: DashboardTask[];
}

const getTaskOccurrences = (
  tasks: Task[],
  today: Date,
): DashboardTask[] => {
  return tasks
    .flatMap((task) =>
      task.occurrences.map((occurrence) => {
        const isOverdue =
          occurrence.status === "pending" &&
          startOfDay(parseTaskDate(occurrence.scheduledDate)) < today;

        return {
          id: occurrence.id,
          taskId: task.id,
          description: task.description,
          room: task.room,
          scheduledDate: occurrence.scheduledDate,
          completedAt: occurrence.completedAt,
          // `overdue` is a presentation status only. The API continues to
          // persist this occurrence as `pending`.
          status: isOverdue ? "overdue" : occurrence.status,
          isRecurring: task.recurrenceIntervalWeeks !== null,
        };
      }),
    );
};

const isWithinWindow = (
  value: string,
  windowStart: Date,
  windowEnd: Date,
): boolean => {
  const date = startOfDay(parseTaskDate(value));

  return date >= windowStart && date <= windowEnd;
};

const sortByDate = (
  first: DashboardTask,
  second: DashboardTask,
): number => {
  return (
    startOfDay(parseTaskDate(first.scheduledDate)).getTime() -
    startOfDay(parseTaskDate(second.scheduledDate)).getTime()
  );
};

const sortPendingTasks = (today: Date) => (
  first: DashboardTask,
  second: DashboardTask,
): number => {
  const firstDate = startOfDay(parseTaskDate(first.scheduledDate));
  const secondDate = startOfDay(parseTaskDate(second.scheduledDate));
  const firstIsOverdue = firstDate < today;
  const secondIsOverdue = secondDate < today;

  if (firstIsOverdue !== secondIsOverdue) {
    return firstIsOverdue ? -1 : 1;
  }

  return sortByDate(first, second);
};

export const getDashboardTasks = (
  tasks: Task[],
  currentDate: Date,
): DashboardTasksResult => {
  const weekStart = startOfWeek(currentDate);
  const today = startOfDay(currentDate);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 6);

  const occurrences = getTaskOccurrences(tasks, today);

  const pendingTasks = occurrences.filter(
    (task) =>
      task.status !== "completed" &&
      (startOfDay(parseTaskDate(task.scheduledDate)) < today ||
        isWithinWindow(task.scheduledDate, weekStart, weekEnd)),
  );

  const doneTasks = occurrences.filter(
    (task) =>
      task.status === "completed" &&
      isWithinWindow(task.scheduledDate, weekStart, weekEnd),
  );

  pendingTasks.sort(sortPendingTasks(today));
  doneTasks.sort(sortByDate);

  return {
    pendingTasks,
    doneTasks,
  };
};
