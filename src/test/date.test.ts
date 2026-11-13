import { strict as assert } from "node:assert";

import { getWeekDays, startOfWeek } from "@/utils/date";

export const runDateTests = (): void => {
  const currentDate = new Date("2026-11-11T12:00:00.000Z");
  const weekStart = startOfWeek(currentDate);
  const weekDays = getWeekDays(currentDate);

  assert.equal(weekStart.getDay(), 0);
  assert.equal(weekDays.length, 7);
  assert.equal(weekDays[0]?.getDay(), 0);
  assert.equal(weekDays[0]?.getDate(), 8);
  assert.equal(weekDays[6]?.getDay(), 6);
  assert.equal(weekDays[6]?.getDate(), 14);
  assert.equal(
    weekDays[3]?.getTime(),
    new Date("2026-11-11T00:00:00").getTime(),
  );
};
