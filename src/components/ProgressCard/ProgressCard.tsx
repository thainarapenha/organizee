import { Circle, Svg } from "react-native-svg";

import type { Task } from "@/data/mocks/tasks";
import theme from "@/theme/lightTheme";

import {
  Container,
  Header,
  HeaderTitle,
  HeaderContainer,
  ProgressSubtitle,
  ProgressContainer,
  ProgressValue,
} from "./ProgressCard.styles";

interface ProgressCardProps {
  tasks: Task[];
}

export const ProgressCard = ({ tasks }: ProgressCardProps) => {
  const pendingTasks = tasks.filter(
    (task) => task.status !== "concluido"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "concluido"
  ).length;

  const totalTasks = tasks.length;

  const progress =
    totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0;

  const size = 76;
  const strokeWidth = 7;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const strokeDashoffset =
    circumference - (progress / 100) * circumference;

  return (
    <Container>
      <Header>
        <HeaderContainer>
          <HeaderTitle>Resumo da semana</HeaderTitle>

          <ProgressSubtitle>
            {completedTasks} de {totalTasks} tarefas concluídas
          </ProgressSubtitle>
        </HeaderContainer>


        <ProgressContainer>
          <Svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
          >
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={theme.colors.white}
              strokeWidth={strokeWidth}
              fill="none"
            />

            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={theme.colors.info}
              strokeWidth={strokeWidth}
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              rotation="-90"
              origin={`${size / 2}, ${size / 2}`}
            />
          </Svg>

          <ProgressValue>{progress}%</ProgressValue>
        </ProgressContainer>
      </Header>
    </Container>
  );
};