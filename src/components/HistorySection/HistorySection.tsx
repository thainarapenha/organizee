import type { TaskHistoryItem } from "@/domain/entities/TaskHistory"

import { HistoryTaskItem } from "@/components/HistoryTaskItem/HistoryTaskItem"

import {
  EmptyMessage,
  Section,
  SectionTitle,
  TaskList,
} from "./HistorySection.styles"

interface HistorySectionProps {
  title: string
  items: TaskHistoryItem[]
  emptyMessage: string
}

export const HistorySection = ({
  title,
  items,
  emptyMessage,
}: HistorySectionProps) => (
  <Section>
    <SectionTitle>{title}</SectionTitle>
    <TaskList>
      {items.length > 0 ? (
        items.map((item) => <HistoryTaskItem key={item.id} task={item} />)
      ) : (
        <EmptyMessage>{emptyMessage}</EmptyMessage>
      )}
    </TaskList>
  </Section>
)
