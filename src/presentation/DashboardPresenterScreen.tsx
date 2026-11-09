import { useCallback, useState } from "react";
import { ActivityIndicator, Alert } from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import type { Task } from "@/domain/entities/Task";
import type { DashboardTask } from "@/types/tasks";

import {
  getTasksUseCase,
  updateTaskOccurrenceUseCase,
  deleteTaskUseCase,
} from "@/infrastructure/factories/taskFactory";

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
import theme from "@/theme/lightTheme";

type TabKey = "pending" | "done";

export const DashboardPresenterScreen = () => {
  const navigation = useNavigation<any>();

  const [selectedDate, setSelectedDate] = useState(() =>
    startOfDay(new Date())
  );
  const [tab, setTab] = useState<TabKey>("pending");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingOccurrenceIds, setUpdatingOccurrenceIds] = useState<string[]>([]);
  const [deletingTaskIds, setDeletingTaskIds] = useState<string[]>([]);
  const [loadError, setLoadError] = useState(false);

  const loadTasks = useCallback(async () => {
    try {
      setIsLoading(true);
      setLoadError(false);

      const response = await getTasksUseCase.execute();

      setTasks(response);
    } catch {
      setLoadError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [loadTasks])
  );

  const today = startOfDay(new Date());
  const isViewingToday = isSameDay(selectedDate, today);

  const { visiblePendingTasks, doneTasks } = getDashboardTasks(
    tasks,
    selectedDate,
    today
  );

  const displayedTasks =
    tab === "pending" ? visiblePendingTasks : doneTasks;

  const pendingCount = visiblePendingTasks.length;
  const doneCount = doneTasks.length;

  const handleToggle = async (occurrence: DashboardTask) => {
    if (updatingOccurrenceIds.includes(occurrence.id)) {
      return;
    }

    const newStatus =
      occurrence.status === "completed" ? "pending" : "completed";

    try {
      setUpdatingOccurrenceIds((current) => [
        ...current,
        occurrence.id,
      ]);

      await updateTaskOccurrenceUseCase.execute(
        occurrence.id,
        newStatus
      );

      setTasks((current) =>
        current.map((task) => {
          if (task.id !== occurrence.taskId) {
            return task;
          }

          return {
            ...task,
            occurrences: task.occurrences.map((item) =>
              item.id === occurrence.id
                ? {
                  ...item,
                  status: newStatus,
                  completedAt:
                    newStatus === "completed"
                      ? new Date().toISOString()
                      : null,
                  updatedAt: new Date().toISOString(),
                }
                : item
            ),
          };
        })
      );
    } catch {
      Alert.alert(
        "Erro",
        "Não foi possível atualizar o status da tarefa."
      );
    } finally {
      setUpdatingOccurrenceIds((current) =>
        current.filter((id) => id !== occurrence.id)
      );
    }
  };

  const executeDelete = async (occurrence: DashboardTask) => {
    if (deletingTaskIds.includes(occurrence.taskId)) {
      return;
    }

    try {
      setDeletingTaskIds((current) => [
        ...current,
        occurrence.taskId,
      ]);

      await deleteTaskUseCase.execute(occurrence.taskId);

      setTasks((current) =>
        current.filter((task) => task.id !== occurrence.taskId),
      );
    } catch {
      Alert.alert(
        "Erro",
        "Não foi possível excluir a tarefa. Tente novamente.",
      );
    } finally {
      setDeletingTaskIds((current) =>
        current.filter((id) => id !== occurrence.taskId),
      );
    }
  };

  const handleDelete = (occurrence: DashboardTask) => {
    if (occurrence.isRecurring) {
      Alert.alert(
        "Excluir tarefa recorrente",
        "A tarefa e toda a recorrência serão excluídas.",
        [
          {
            text: "Cancelar",
            style: "cancel",
          },
          {
            text: "Excluir",
            style: "destructive",
            onPress: () => executeDelete(occurrence),
          },
        ],
      );

      return;
    }

    Alert.alert(
      "Excluir tarefa",
      "Esta tarefa será excluída.",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () => executeDelete(occurrence),
        },
      ],
    );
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

        {isLoading ? (
          <ActivityIndicator
            size="large"
            color={theme.colors.primary}
          />
        ) : loadError ? (
          <EmptyText>
            Não foi possível carregar as tarefas. Tente novamente ao abrir a tela.
          </EmptyText>
        ) : displayedTasks.length > 0 ? (
          <>
            <SectionHeader>
              <SectionLabel>{renderSectionTitle()}</SectionLabel>
            </SectionHeader>

            {displayedTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={toTaskItemData(task)}
                onToggle={tab === "pending" ? () => handleToggle(task) : undefined}
                onEdit={tab === "pending" ? () => {
                  Alert.alert(
                    "Editar tarefa",
                    "A edição será implementada na próxima etapa."
                  );
                } : undefined}
                onDelete={tab === "pending" ? () => handleDelete(task) : undefined}
                readOnly={tab === "done"}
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
