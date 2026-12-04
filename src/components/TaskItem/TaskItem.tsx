import React, { useState } from "react"
import { Ionicons } from "@expo/vector-icons"
import { Swipeable } from "react-native-gesture-handler"

import type { TaskItemData } from "@/types/tasks"
import { roomLabels } from "@/constants/rooms"
import theme from "@/theme/lightTheme"

import {
  Container,
  SideBar,
  InfoContainer,
  Room,
  Title,
  StatusContainer,
  Status,
  Date,
  Checkbox,
  ActionsContainer,
  ActionButton,
  ActionText,
} from "./TaskItem.styles"

const STATUS_LABELS = {
  pendente: "Pendente",
  atrasado: "Atrasada",
  concluido: "Concluída",
} as const

interface TaskItemProps {
  task: TaskItemData
  onToggle?: () => void
  onEdit?: () => void
  onDelete?: () => void
  readOnly?: boolean
  isUpdating?: boolean
}

export const TaskItem = ({
  task,
  onToggle,
  onEdit,
  onDelete,
  readOnly = false,
  isUpdating = false,
}: TaskItemProps) => {
  const isReadOnly = readOnly || task.status === "concluido"
  const hasActions = !isReadOnly && Boolean(onEdit || onDelete)

  const [localCompleted, setLocalCompleted] = useState(
    task.status === "concluido"
  )

  const completed = onToggle
    ? task.status === "concluido"
    : localCompleted

  const handleToggle = () => {
    if (isUpdating || (!onToggle && isReadOnly)) {
      return
    }

    if (onToggle) {
      onToggle()
      return
    }

    setLocalCompleted((current) => !current)
  }

  const currentStatus = completed
    ? "concluido"
    : task.status === "concluido"
      ? "pendente"
      : task.status

  const roomLabel = roomLabels[task.room]
  const statusLabel = STATUS_LABELS[currentStatus]

  const renderRightActions = () => (
    <ActionsContainer>
      {onEdit && !isReadOnly && (
        <ActionButton variant="edit" onPress={onEdit}>
          <Ionicons
            name="create-outline"
            size={22}
            color={theme.colors.white}
          />
          <ActionText>Editar</ActionText>
        </ActionButton>
      )}

      {onDelete && !isReadOnly && (
        <ActionButton variant="delete" onPress={onDelete}>
          <Ionicons
            name="trash-outline"
            size={22}
            color={theme.colors.white}
          />
          <ActionText>Excluir</ActionText>
        </ActionButton>
      )}
    </ActionsContainer>
  )

  return (
    <Swipeable
      renderRightActions={hasActions ? renderRightActions : undefined}
      overshootRight={false}
      friction={2}
      rightThreshold={40}
    >
      <Container>
        <SideBar status={currentStatus} />

        <InfoContainer>
          <Room>{roomLabel}</Room>

          <Title completed={completed}>{task.title}</Title>

          <StatusContainer>
            <Status status={currentStatus}>{statusLabel}</Status>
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
  )
}
