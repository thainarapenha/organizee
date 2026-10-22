export const startOfDay = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const isSameDay = (first: Date, second: Date): boolean =>
  startOfDay(first).getTime() === startOfDay(second).getTime();

export const parseTaskDate = (value: string): Date =>
  new Date(value);

export const formatTaskDate = (value: string): string =>
  parseTaskDate(value).toLocaleDateString("pt-BR");