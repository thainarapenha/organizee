import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { Swipeable } from "react-native-gesture-handler";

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
  ActionsContainer,
  ActionButton,
  ActionText,
} from "./TaskItem.styles";

interface TaskItemProps {
  task: TaskItemData;
  onToggle?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  readOnly?: boolean;
  isUpdating?: boolean;
}

export const TaskItem = ({
  task,
  onToggle,
  onEdit,
  onDelete,
  readOnly = false,
  isUpdating = false,
}: TaskItemProps) => {
  const isReadOnly = readOnly || task.status === "concluido";
  const hasActions = !isReadOnly && Boolean(onEdit || onDelete);
  const [localCompleted, setLocalCompleted] = useState(
    task.status === "concluido"
  );

  const completed = onToggle
    ? task.status === "concluido"
    : localCompleted;

  const handleToggle = () => {
    if (isUpdating) {
      return;
    }

    if (!onToggle && isReadOnly) {
      return;
    }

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

  const renderRightActions = () => (
    <ActionsContainer>
      {onEdit && !isReadOnly && (
        <ActionButton
          variant="edit"
          onPress={onEdit}
        >
          <Ionicons
            name="create-outline"
            size={22}
            color={theme.colors.white}
          />
          <ActionText>Editar</ActionText>
        </ActionButton>
      )}

      {onDelete && !isReadOnly && (
        <ActionButton
          variant="delete"
          onPress={onDelete}
        >
          <Ionicons
            name="trash-outline"
            size={22}
            color={theme.colors.white}
          />
          <ActionText>Excluir</ActionText>
        </ActionButton>
      )}
    </ActionsContainer>
  );

  return (
    <Swipeable
      renderRightActions={hasActions
        ? renderRightActions
        : undefined}
      overshootRight={false}
      friction={2}
      rightThreshold={40}
    >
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
            <Status status={currentStatus}>
              {currentStatus}
            </Status>
            <Date>{task.date}</Date>
          </StatusContainer>
        </InfoContainer>

        <Checkbox
          selected={completed}
          onPress={handleToggle}
          disabled={isUpdating || (!onToggle && isReadOnly)}
        >
          {completed && (
            <Ionicons
              name="checkmark"
              size={16}
              color={theme.colors.black}
            />
          )}
        </Checkbox>
      </Container>
    </Swipeable>
  );
};
