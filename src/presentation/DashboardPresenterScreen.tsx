import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import { tasksMock } from "@/data/mocks/tasks";
import type { Task } from "@/types/tasks";
import { getDashboardTasks } from "@/utils/dashboardTasks";
import { isSameDay, startOfDay } from "@/utils/date";
import { toTaskItemData } from "@/utils/taskPresentation";

import { TaskItem } from "@/components/TaskItem/TaskItem";
import { WeekCalendar } from "@/components/WeekCalendar/WeekCalendar";
import { BottomMenu } from "@/components/BottomMenu/BottomMenu";

import {
  Container,
  ScrollContainer,
  MonthButton,
  MonthText,
  Tabs,
  TabButton,
  TabText,
  TabCount,
  SectionHeader,
  SectionLabel,
  EmptyText,
} from "./DashboardPresenterScreen.styles";

type TabKey = "pending" | "done";

export const DashboardPresenterScreen = () => {
  const navigation = useNavigation<any>();

  const [selectedDate, setSelectedDate] = useState(() =>
    startOfDay(new Date())
  );
  const [tab, setTab] = useState<TabKey>("pending");
  const [tasks, setTasks] = useState<Task[]>(tasksMock);
  const [recentlyCompletedTaskIds, setRecentlyCompletedTaskIds] = useState<string[]>([]);

  const today = startOfDay(new Date());
  const isViewingToday = isSameDay(selectedDate, today);

  const { visiblePendingTasks, doneTasks } = getDashboardTasks(
    tasks,
    selectedDate,
    today
  );

  const recentlyCompletedTasks = isViewingToday
    ? tasks.filter(
      (task) =>
        task.status === "completed" &&
        recentlyCompletedTaskIds.includes(task.id) &&
        !doneTasks.some((doneTask) => doneTask.id === task.id)
    )
    : [];

  const visibleDoneTasks = [...doneTasks, ...recentlyCompletedTasks];

  const displayedTasks =
    tab === "pending" ? visiblePendingTasks : visibleDoneTasks;

  const pendingCount = visiblePendingTasks.length;
  const doneCount = visibleDoneTasks.length;

  const handleToggle = (id: string) => {
    const task = tasks.find((item) => item.id === id);

    if (!task) return;

    const isCompleting = task.status !== "completed";

    setTasks((current) =>
      current.map((item) =>
        item.id === id
          ? {
            ...item,
            status: isCompleting ? "completed" : "pending",
            updatedAt: new Date().toISOString(),
          }
          : item
      )
    );

    setRecentlyCompletedTaskIds((current) => {
      if (isCompleting && isViewingToday) {
        return current.includes(id) ? current : [...current, id];
      }

      return current.filter((taskId) => taskId !== id);
    });
  };

  const renderSectionTitle = () => {
    if (tab === "done") return "CONCLUÍDAS";
    if (isViewingToday) return "TAREFAS DE HOJE";

    return "TAREFAS DO DIA";
  };

  const monthName = selectedDate
    .toLocaleDateString("pt-BR", { month: "long" })
    .replace(/^./, (letter) => letter.toUpperCase());

  return (
    <Container>
      <ScrollContainer>
        <MonthButton>
          <MonthText>
            {monthName} {selectedDate.getFullYear()}
          </MonthText>
          <Ionicons name="calendar-outline" size={18} />
        </MonthButton>

        <WeekCalendar
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />

        <Tabs>
          <TabButton
            isActive={tab === "pending"}
            onPress={() => setTab("pending")}
          >
            <TabText isActive={tab === "pending"}>Pendentes</TabText>
            <TabCount isActive={tab === "pending"}>
              {pendingCount}
            </TabCount>
          </TabButton>

          <TabButton
            isActive={tab === "done"}
            onPress={() => setTab("done")}
          >
            <TabText isActive={tab === "done"}>Concluídas</TabText>
            <TabCount isActive={tab === "done"}>
              {doneCount}
            </TabCount>
          </TabButton>
        </Tabs>

        {displayedTasks.length > 0 ? (
          <>
            <SectionHeader>
              <SectionLabel>{renderSectionTitle()}</SectionLabel>
            </SectionHeader>

            {displayedTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={toTaskItemData(task, today)}
                onToggle={() => handleToggle(task.id)}
              />
            ))}
          </>
        ) : (
          <EmptyText>
            {tab === "pending"
              ? "Nenhuma tarefa pendente para este dia."
              : "Nenhuma tarefa concluída para este dia."}
          </EmptyText>
        )}
      </ScrollContainer>

      <BottomMenu
        activeItem="inicio"
        onNavigate={(screen) => {
          switch (screen) {
            case "inicio":
              navigation.navigate("Dashboard");
              break;
            case "historico":
              navigation.navigate("History");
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
    </Container>
  );
};