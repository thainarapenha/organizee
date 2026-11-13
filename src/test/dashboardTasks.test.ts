import { strict as assert } from "node:assert";

import type { Task } from "@/domain/entities/Task";
import { getDashboardTasks } from "@/utils/dashboardTasks";

const today = "2026-11-11T12:00:00.000Z";

const createTask = (
  id: string,
  scheduledDate: string,
  status: "pending" | "completed",
  completedAt: string | null = null,
): Task => ({
  id,
  apartmentId: "apartment-id",
  responsibleMemberId: null,
  room: "kitchen",
  description: id,
  recurrenceStartDate: scheduledDate,
  recurrenceIntervalWeeks: null,
  occurrences: [{
    id: `${id}-occurrence`,
    taskId: id,
    scheduledDate,
    status,
    completedAt,
    createdAt: scheduledDate,
    updatedAt: scheduledDate,
  }],
  createdAt: scheduledDate,
  updatedAt: scheduledDate,
});

export const runDashboardTasksTests = (): void => {
  const result = getDashboardTasks([
    createTask("pending-today", "2026-11-11", "pending"),
    createTask("overdue-yesterday", "2026-11-10", "pending"),
    createTask("pending-window-end", "2026-11-14", "pending"),
    createTask(
      "completed-scheduled-this-week",
      "2026-11-13",
      "completed",
      "2026-11-11T10:00:00.000Z",
    ),
    createTask(
      "completed-scheduled-before-week",
      "2026-11-04",
      "completed",
      "2026-11-10T10:00:00.000Z",
    ),
    createTask(
      "completed-scheduled-next-week",
      "2026-11-15",
      "completed",
      "2026-11-11T10:00:00.000Z",
    ),
    createTask("completed-without-date", "2026-11-12", "completed"),
    createTask("old-overdue", "2026-11-01", "pending"),
    createTask("pending-outside-window", "2026-11-15", "pending"),
  ], new Date(today));

  assert.deepEqual(
    result.pendingTasks.map((task) => task.taskId),
    ["old-overdue", "overdue-yesterday", "pending-today", "pending-window-end"],
  );
  assert.deepEqual(
    result.doneTasks.map((task) => task.taskId),
    ["completed-scheduled-this-week", "completed-without-date"],
  );
  assert.equal(result.doneTasks[0]?.status, "completed");
  assert.equal(result.pendingTasks[0]?.status, "overdue");
  assert.equal(
    result.pendingTasks.some((task) => task.taskId === "pending-outside-window"),
    false,
  );
  assert.equal(
    result.pendingTasks.some((task) => task.status === "completed"),
    false,
  );
  assert.equal(
    result.doneTasks.some((task) => task.status === "pending"),
    false,
  );

  // The utility receives only the moving-window anchor, so changing the
  // calendar's visual selection cannot change either tab's results.
  const resultsAfterSelectingAnotherDay = getDashboardTasks(
    [
      createTask("overdue-selection-check", "2026-11-10", "pending"),
      createTask(
        "completed-selection-check",
        "2026-11-13",
        "completed",
        "2026-11-11T10:00:00.000Z",
      ),
    ],
    new Date(today),
  );

  assert.deepEqual(
    resultsAfterSelectingAnotherDay.pendingTasks.map((task) => task.taskId),
    ["overdue-selection-check"],
  );
  assert.deepEqual(
    resultsAfterSelectingAnotherDay.doneTasks.map((task) => task.taskId),
    ["completed-selection-check"],
  );

  const reopenedResult = getDashboardTasks(
    [createTask("reopened", "2026-11-10", "pending")],
    new Date(today),
  );
  assert.deepEqual(
    reopenedResult.pendingTasks.map((task) => task.taskId),
    ["reopened"],
  );
  assert.equal(reopenedResult.pendingTasks[0]?.status, "overdue");
  assert.equal(reopenedResult.doneTasks.length, 0);

  const completedResult = getDashboardTasks(
    [
      createTask(
        "reopened",
        "2026-11-10",
        "completed",
        "2026-11-11T10:00:00.000Z",
      ),
    ],
    new Date(today),
  );
  assert.equal(completedResult.pendingTasks.length, 0);
  assert.deepEqual(
    completedResult.doneTasks.map((task) => task.taskId),
    ["reopened"],
  );
};
