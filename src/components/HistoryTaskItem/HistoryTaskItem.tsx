import { Ionicons } from "@expo/vector-icons";

import type { Task } from "@/data/mocks/tasks";
import { peopleOptions } from "@/data/mocks/peopleOptions";
import { parseTaskDate, startOfDay, isSameDay } from "@/utils/date";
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
  task: Task;
}

const formatDate = (value: string) =>
  parseTaskDate(value).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

const getTaskStatus = (task: Task) => {
  if (task.status === "completed") {
    return "Concluída";
  }

  const today = startOfDay(new Date());
  const endDate = startOfDay(parseTaskDate(task.endDate));

  return endDate < today ? "Atrasada" : "Pendente";
};

export const HistoryTaskItem = ({ task }: HistoryTaskItemProps) => {
  const responsibleName =
    peopleOptions.find(
      (person) => person.value === task.responsibleMemberId
    )?.label ?? "Não informado";

  const taskStatus = getTaskStatus(task);

  const startDate = parseTaskDate(task.startDate);
  const endDate = parseTaskDate(task.endDate);

  const hasDifferentEndDate = !isSameDay(startDate, endDate);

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

          <TaskDate>
            {formatDate(task.startDate)}
            {hasDifferentEndDate && ` - ${formatDate(task.endDate)}`}
          </TaskDate>
        </TaskInfo>

        <StatusContainer>
          <Status status={taskStatus}>{taskStatus}</Status>
          <Responsible>{responsibleName}</Responsible>
        </StatusContainer>
      </Content>
    </Container>
  );
};
