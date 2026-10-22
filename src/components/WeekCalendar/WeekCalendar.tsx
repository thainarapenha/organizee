import { useEffect, useMemo, useState } from "react";

import {
  CalendarContainer,
  DayButton,
  DayLabel,
  DayNumber,
  TodayDot,
} from "./WeekCalendar.styles";

interface WeekCalendarProps {
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
}

const WEEKDAYS = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];

const startOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

const isSameDay = (first: Date, second: Date) =>
  startOfDay(first).getTime() === startOfDay(second).getTime();

const addDays = (date: Date, amount: number) => {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
};

export const WeekCalendar = ({
  selectedDate,
  onSelectDate,
}: WeekCalendarProps) => {
  const [today, setToday] = useState(() => startOfDay(new Date()));

  useEffect(() => {
    const interval = setInterval(() => {
      setToday(startOfDay(new Date()));
    }, 60_000);

    return () => clearInterval(interval);
  }, []);

  const days = useMemo(
    () => [-2, -1, 0, 1, 2].map((offset) => addDays(today, offset)),
    [today]
  );

  return (
    <CalendarContainer>
      {days.map((day) => {
        const isToday = isSameDay(day, today);
        const isSelected = isSameDay(day, selectedDate);

        return (
          <DayButton
            key={`${day.getFullYear()}-${day.getMonth()}-${day.getDate()}`}
            isSelected={isSelected}
            accessibilityRole="button"
            accessibilityLabel={
              `${WEEKDAYS[day.getDay()]}, ${day.getDate()}` +
              (isToday ? ", hoje" : "")
            }
            accessibilityState={{ selected: isSelected }}
            onPress={() => onSelectDate(day)}
          >
            <DayLabel isSelected={isSelected}>
              {isToday ? "HOJE" : WEEKDAYS[day.getDay()]}
            </DayLabel>

            <DayNumber isSelected={isSelected}>
              {day.getDate()}
            </DayNumber>

            {isToday && <TodayDot isSelected={isSelected} />}
          </DayButton>
        );
      })}
    </CalendarContainer>
  );
};