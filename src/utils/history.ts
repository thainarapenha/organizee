import type { TaskHistoryItem } from "@/domain/entities/TaskHistory"
import { parseTaskDate, startOfDay, startOfWeek } from "@/utils/date"

export interface HistorySectionData {
  title: string
  items: TaskHistoryItem[]
  emptyMessage: string
}

const getDateOnly = (value: string): string =>
  /^\d{4}-\d{2}-\d{2}/.exec(value)?.[0] ?? value

export const getHistoryDate = (item: TaskHistoryItem): Date =>
  startOfDay(parseTaskDate(getDateOnly(item.scheduledDate)))

export const deduplicateHistoryItems = (
  items: TaskHistoryItem[],
): TaskHistoryItem[] => {
  const seenIds = new Set<string>()

  return items.filter((item) => {
    if (seenIds.has(item.id)) {
      return false
    }

    seenIds.add(item.id)
    return true
  })
}

export const mergeHistoryItems = (
  currentItems: TaskHistoryItem[],
  newItems: TaskHistoryItem[],
): TaskHistoryItem[] => {
  return deduplicateHistoryItems([...currentItems, ...newItems])
}

export const getHistorySections = (
  items: TaskHistoryItem[],
  referenceDate: Date,
): HistorySectionData[] => {
  const today = startOfDay(referenceDate)
  const weekStart = startOfWeek(today)
  const weekEnd = new Date(weekStart)
  weekEnd.setDate(weekStart.getDate() + 6)
  const previousWeekStart = new Date(weekStart)
  previousWeekStart.setDate(weekStart.getDate() - 7)

  const todayItems: TaskHistoryItem[] = []
  const thisWeekItems: TaskHistoryItem[] = []
  const lastWeekItems: TaskHistoryItem[] = []
  const otherDateItems: TaskHistoryItem[] = []

  items.forEach((item) => {
    const scheduledDate = getHistoryDate(item)

    if (scheduledDate.getTime() === today.getTime()) {
      todayItems.push(item)
      return
    }

    if (scheduledDate >= weekStart && scheduledDate <= weekEnd) {
      thisWeekItems.push(item)
      return
    }

    if (scheduledDate >= previousWeekStart && scheduledDate < weekStart) {
      lastWeekItems.push(item)
      return
    }

    otherDateItems.push(item)
  })

  return [
    {
      title: "Hoje",
      items: todayItems,
      emptyMessage: "Nenhuma tarefa concluída hoje.",
    },
    {
      title: "Esta semana",
      items: thisWeekItems,
      emptyMessage: "Nenhuma tarefa concluída nesta semana.",
    },
    {
      title: "Última semana",
      items: lastWeekItems,
      emptyMessage: "Nenhuma tarefa concluída na última semana.",
    },
    {
      title: "Outras datas",
      items: otherDateItems,
      emptyMessage: "Nenhuma tarefa concluída em outras datas.",
    },
  ]
}
