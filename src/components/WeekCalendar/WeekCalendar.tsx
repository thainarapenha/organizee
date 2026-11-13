import { useEffect, useMemo, useState } from "react";

import { getWeekDays, isSameDay, startOfDay } from "@/utils/date";

import {
  CalendarContainer,
  DayButton,
  DayLabel,
  DayNumber,
  TodayDot,
} from "./WeekCalendar.styles";

const WEEKDAYS = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];

export const WeekCalendar = () => {
  const [today, setToday] = useState(() => startOfDay(new Date()));

  useEffect(() => {
    const interval = setInterval(() => {
      setToday(startOfDay(new Date()));
    }, 60_000);

    return () => clearInterval(interval);
  }, []);

  const days = useMemo(
    () => getWeekDays(today),
    [today]
  );

  return (
    <CalendarContainer>
      {days.map((day) => {
        const isToday = isSameDay(day, today);

        return (
          <DayButton
            key={`${day.getFullYear()}-${day.getMonth()}-${day.getDate()}`}
            isSelected={isToday}
            accessibilityLabel={
              `${WEEKDAYS[day.getDay()]}, ${day.getDate()}` +
              (isToday ? ", hoje" : "")
            }
          >
            <DayLabel isSelected={isToday}>
              {isToday ? "HOJE" : WEEKDAYS[day.getDay()]}
            </DayLabel>

            <DayNumber isSelected={isToday}>
              {day.getDate()}
            </DayNumber>

            {isToday && <TodayDot isSelected={isToday} />}
          </DayButton>
        );
      })}
    </CalendarContainer>
  );
};
