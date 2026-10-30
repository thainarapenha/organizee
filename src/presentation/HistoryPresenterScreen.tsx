import { useMemo, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import { HeaderComponent } from "@/components/Header/Header";
import { HistoryTaskItem } from "@/components/HistoryTaskItem/HistoryTaskItem";
import { tasksMock } from "@/data/mocks/tasks";

import {
  Container,
  Content,
  TitleContainer,
  Subtitle,
  FilterButton,
  List,
  Section,
  SectionTitle,
  TaskList,
  HeaderContainer,
  EmptyMessage,
} from "./HistoryPresenterScreen.styles";

import { HistoryFilterModalPresenterScreen } from "./HistoryFilterModalPresenterScreen";
import { BottomMenu } from "@/components/BottomMenu/BottomMenu";
import theme from "@/theme/lightTheme";

export const HistoryPresenterScreen = () => {
  const navigation = useNavigation();

  const [filterVisible, setFilterVisible] = useState(false);

  const [filterPeriod, setFilterPeriod] = useState({
    startDate: "",
    endDate: "",
  });

  const [filterResponsible, setFilterResponsible] = useState("");

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const lastWeekStart = new Date(today);
  lastWeekStart.setDate(today.getDate() - 7);

  const isSameDay = (date: string | Date, reference: Date) => {
    const parsedDate = new Date(date);
    parsedDate.setHours(0, 0, 0, 0);

    return parsedDate.getTime() === reference.getTime();
  };

  const historyTasks = useMemo(() => {
    // Aplicar o ID do membro autenticado
    return tasksMock;
  }, []);

  const todayTasks = historyTasks.filter((task) =>
    isSameDay(task.startDate, today)
  );

  const lastWeekTasks = historyTasks.filter((task) => {
    const startDate = new Date(task.startDate);
    startDate.setHours(0, 0, 0, 0);

    return startDate >= lastWeekStart && startDate < today;
  });

  return (
    <Container>
      <HeaderComponent
        title="Histórico"
        onPress={() => navigation.goBack()}
      />

      <HeaderContainer>
        <TitleContainer>
          <Subtitle>Veja o que já foi feito no apê.</Subtitle>

          <FilterButton onPress={() => setFilterVisible(true)}>
            <Ionicons
              name="options-outline"
              size={22}
              color={theme.colors.black}
            />
          </FilterButton>
        </TitleContainer>
      </HeaderContainer>

      <Content>
        <List showsVerticalScrollIndicator={false}>
          <Section>
            <SectionTitle>Hoje</SectionTitle>

            <TaskList>
              {todayTasks.length > 0 ? (
                todayTasks.map((task) => (
                  <HistoryTaskItem key={task.id} task={task} />
                ))
              ) : (
                <EmptyMessage>
                  Nenhuma tarefa programada para hoje.
                </EmptyMessage>
              )}
            </TaskList>
          </Section>

          <Section>
            <SectionTitle>Última semana</SectionTitle>

            <TaskList>
              {lastWeekTasks.map((task) => (
                <HistoryTaskItem key={task.id} task={task} />
              ))}
            </TaskList>
          </Section>
        </List>
      </Content>

      <BottomMenu
        activeItem="historico"
        onNavigate={(screen) => {
          switch (screen) {
            case "inicio":
              navigation.navigate("Dashboard");
              break;
            case "historico":
              break;
            case "notificacoes":
              navigation.navigate("Notifications");
              break;
            case "perfil":
              navigation.navigate("Profile");
              break;
          }
        }}
        onAddPress={() => navigation.navigate("CreateTask")}
      />

      <HistoryFilterModalPresenterScreen
        visible={filterVisible}
        period={filterPeriod}
        responsible={filterResponsible}
        onPeriodChange={setFilterPeriod}
        onResponsibleChange={setFilterResponsible}
        onApply={() => setFilterVisible(false)}
        onClear={() => {
          setFilterPeriod({ startDate: "", endDate: "" });
          setFilterResponsible("");
        }}
        onClose={() => setFilterVisible(false)}
      />
    </Container>
  );
};