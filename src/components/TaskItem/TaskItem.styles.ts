import styled from "styled-components/native";

import type { TaskItemStatus } from "@/types/tasks";

interface TitleProps {
  completed: boolean;
}

interface StatusProps {
  status: TaskItemStatus;
}

interface CheckboxProps {
  selected: boolean;
}

interface ActionButtonProps {
  variant: "edit" | "delete";
}

export const Container = styled.View`
  width: 100%;
  min-height: 72px;

  flex-direction: row;
  align-items: center;

  margin-vertical: 4px;
  padding: 12px;

  border-radius: 12px;

  background-color: ${({ theme }) => theme.colors.white};
`;

export const IconContainer = styled.View`
  width: 42px;
  height: 42px;

  align-items: center;
  justify-content: center;

  margin-right: 12px;

  border-radius: 21px;

  background-color: ${({ theme }) => theme.colors.primary};
`;

export const InfoContainer = styled.View`
  flex: 1;
`;

export const Title = styled.Text<TitleProps>`
  color: ${({ theme }) => theme.colors.black};

  font-size: ${({ theme }) => theme.font_size.md}px;
  font-family: ${({ theme }) => theme.font_family.semibold};

  text-decoration-line: ${({ completed }) =>
    completed ? "line-through" : "none"};
`;

export const StatusContainer = styled.View`
  flex-direction: row;
  align-items: center;

  margin-top: 4px;
`;

export const Status = styled.Text<StatusProps>`
  color: ${({ theme, status }) => {
    if (status === "concluido") {
      return theme.colors.success;
    }

    if (status === "atrasado") {
      return theme.colors.danger;
    }

    return theme.colors.warning;
  }};

  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.medium};
`;

export const Date = styled.Text`
  margin-left: 8px;

  color: ${({ theme }) => theme.colors.black};

  font-size: ${({ theme }) => theme.font_size.sm}px;
  font-family: ${({ theme }) => theme.font_family.regular};
`;

export const Checkbox = styled.TouchableOpacity<CheckboxProps>`
  width: 24px;
  height: 24px;

  align-items: center;
  justify-content: center;

  margin-left: 8px;

  border-width: 2px;
  border-radius: 6px;

  border-color: ${({ theme, selected }) =>
    selected ? theme.colors.info : theme.colors.black};

  background-color: ${({ theme, selected }) =>
    selected ? theme.colors.info : theme.colors.white};
`;

export const ActionsContainer = styled.View`
  flex-direction: row;
  align-items: center;

  margin-vertical: 4px;
  margin-left: 8px;
`;

export const ActionButton = styled.TouchableOpacity<ActionButtonProps>`
  width: 68px;
  height: 72px;

  align-items: center;
  justify-content: center;

  background-color: ${({ theme, variant }) =>
    variant === "edit"
      ? theme.colors.info
      : theme.colors.danger};

  ${({ variant }) =>
    variant === "edit" ? "border-top-left-radius: 12px; border-bottom-left-radius: 12px;" : ""}
`;

export const ActionText = styled.Text`
  margin-top: 3px;

  color: ${({ theme }) => theme.colors.white};

  font-size: ${({ theme }) => theme.font_size.md}px;
  font-family: ${({ theme }) => theme.font_family.medium};
`;