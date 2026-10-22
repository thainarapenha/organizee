import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";

import type { TaskItemData } from "@/types/tasks";
import theme from "@/theme/lightTheme";

import {
  Container,
  IconContainer,
  InfoContainer,
  Title,
  StatusContainer,
  Status,
  Date,
  Checkbox,
} from "./TaskItem.styles";

interface TaskItemProps {
  task: TaskItemData;
  onToggle?: () => void;
}

export const TaskItem = ({ task, onToggle }: TaskItemProps) => {
  const [localCompleted, setLocalCompleted] = useState(
    task.status === "concluido"
  );

  const completed = onToggle
    ? task.status === "concluido"
    : localCompleted;

  const handleToggle = () => {
    if (onToggle) {
      onToggle();
      return;
    }

    setLocalCompleted((current) => !current);
  };

  const currentStatus = completed
    ? "concluido"
    : task.status === "concluido"
      ? "pendente"
      : task.status;

  return (
    <Container>
      <IconContainer>
        <Ionicons
          name={task.icon as keyof typeof Ionicons.glyphMap}
          size={22}
        />
      </IconContainer>

      <InfoContainer>
        <Title completed={completed}>{task.title}</Title>

        <StatusContainer>
          <Status status={currentStatus}>{currentStatus}</Status>
          <Date>{task.date}</Date>
        </StatusContainer>
      </InfoContainer>

      <Checkbox selected={completed} onPress={handleToggle}>
        {completed && (
          <Ionicons
            name="checkmark"
            size={16}
            color={theme.colors.black}
          />
        )}
      </Checkbox>
    </Container>
  );
};