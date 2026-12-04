import type { TaskHistoryItem } from "@/domain/entities/TaskHistory"
import { formatDate as formatDateOnly } from "@/utils/formatDate"
import { roomLabels } from "@/constants/rooms"

import {
  Container,
  SideBar,
  InfoContainer,
  Room,
  Title,
  Date,
  DetailsContainer,
  Status,
  Responsible,
} from "./HistoryTaskItem.styles"

const formatScheduledDate = (value: string | null) =>
  value
    ? formatDateOnly(/^\d{4}-\d{2}-\d{2}/.exec(value)?.[0] ?? value)
    : "Data não informada"

interface HistoryTaskItemProps {
  task: TaskHistoryItem
}

export const HistoryTaskItem = ({ task }: HistoryTaskItemProps) => {
  const responsibleName = task.responsible.name ?? "Não informado"

  return (
    <Container>
      <SideBar />

      <InfoContainer>
        <Room>{roomLabels[task.room]}</Room>
        <Title>{task.description}</Title>
        <Date>{formatScheduledDate(task.scheduledDate)}</Date>
      </InfoContainer>

      <DetailsContainer>
        <Status>Concluída</Status>
        <Responsible>{responsibleName}</Responsible>
      </DetailsContainer>
    </Container>
  )
}
