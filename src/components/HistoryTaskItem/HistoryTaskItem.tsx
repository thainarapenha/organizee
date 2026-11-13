import { Ionicons } from "@expo/vector-icons";

import type { TaskHistoryItem } from "@/domain/entities/TaskHistory";
import { formatDate as formatDateOnly } from "@/utils/formatDate";
import { ROOM_ICONS } from "@/utils/taskPresentation";
import theme from "@/theme/lightTheme";

import {
  Container,
  IconContainer,
  Content,
  TaskInfo,
  Title,
  Date as TaskDate,
  StatusContainer,
  Status,
  Responsible,
} from "./HistoryTaskItem.styles";

interface HistoryTaskItemProps {
  task: TaskHistoryItem;
}

const formatScheduledDate = (value: string | null) =>
  value
    ? formatDateOnly(/^\d{4}-\d{2}-\d{2}/.exec(value)?.[0] ?? value)
    : "Data não informada";

export const HistoryTaskItem = ({ task }: HistoryTaskItemProps) => {
  const responsibleName = task.responsible.name ?? "Não informado";

  return (
    <Container>
      <IconContainer>
        <Ionicons
          name={ROOM_ICONS[task.room]}
          size={22}
          color={theme.colors.black}
        />
      </IconContainer>

      <Content>
        <TaskInfo>
          <Title>{task.description}</Title>

          <TaskDate>{formatScheduledDate(task.scheduledDate)}</TaskDate>
        </TaskInfo>

        <StatusContainer>
          <Status status="concluido">Concluída</Status>
          <Responsible>{responsibleName}</Responsible>
        </StatusContainer>
      </Content>
    </Container>
  );
};
