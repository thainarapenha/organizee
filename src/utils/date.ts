export const startOfDay = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const startOfWeek = (date: Date): Date => {
  const result = startOfDay(date);
  result.setDate(result.getDate() - result.getDay());
  return result;
};

export const getWeekDays = (date: Date): Date[] => {
  const weekStart = startOfWeek(date);

  return Array.from({ length: 7 }, (_, offset) => {
    const day = new Date(weekStart);
    day.setDate(day.getDate() + offset);
    return day;
  });
};

export const isSameDay = (first: Date, second: Date): boolean =>
  startOfDay(first).getTime() === startOfDay(second).getTime();

export const parseTaskDate = (value: string): Date => {
  const dateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (dateOnlyMatch) {
    const [, year, month, day] = dateOnlyMatch;

    return new Date(
      Number(year),
      Number(month) - 1,
      Number(day),
    );
  }

  return new Date(value);
};

export const formatTaskDate = (value: string): string =>
  parseTaskDate(value).toLocaleDateString("pt-BR");
