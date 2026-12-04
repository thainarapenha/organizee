import { useCallback, useEffect, useRef, useState } from "react"
import { ActivityIndicator, Alert } from "react-native"
import { useFocusEffect, useNavigation } from "@react-navigation/native"
import { Ionicons } from "@expo/vector-icons"

import type { Task } from "@/domain/entities/Task"
import type { DashboardTask } from "@/types/tasks"

import {
  getTasksUseCase,
  updateTaskOccurrenceUseCase,
  deleteTaskUseCase,
} from "@/infrastructure/factories/taskFactory"

import { getDashboardTasks } from "@/utils/dashboardTasks"
import { startOfDay } from "@/utils/date"
import { toTaskItemData } from "@/utils/taskPresentation"

import { TaskItem } from "@/components/TaskItem/TaskItem"
import { WeekCalendar } from "@/components/WeekCalendar/WeekCalendar"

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
  MonthHeader,
  AddTaskButton,
  AddTaskText,
  SeeTaskText,
  ConfigButton,
  DashboardHeader,
  Greeting,
  SeeTaskButton,
} from "./DashboardPresenterScreen.styles"

import { monthNames } from "@/utils/calendarLocale"

import theme from "@/theme/lightTheme"

type TabKey = "pending" | "done"

export const DashboardPresenterScreen = () => {
  const navigation = useNavigation<any>()

  const [currentDate, setCurrentDate] = useState(() =>
    startOfDay(new Date())
  )
  const [tab, setTab] = useState<TabKey>("pending")
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [updatingOccurrenceIds, setUpdatingOccurrenceIds] = useState<string[]>([])
  const [deletingTaskIds, setDeletingTaskIds] = useState<string[]>([])
  const [loadError, setLoadError] = useState(false)
  const updatingOccurrenceIdsRef = useRef(new Set<string>())
  const tasksRequestIdRef = useRef(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDate(startOfDay(new Date()))
    }, 60_000)

    return () => clearInterval(interval)
  }, [])

  const loadTasks = useCallback(async () => {
    const requestId = tasksRequestIdRef.current + 1
    tasksRequestIdRef.current = requestId

    try {
      setIsLoading(true)
      setLoadError(false)

      const response = await getTasksUseCase.execute()

      if (requestId !== tasksRequestIdRef.current) {
        return
      }

      setTasks(response)
    } catch {
      if (requestId === tasksRequestIdRef.current) {
        setLoadError(true)
      }
    } finally {
      if (requestId === tasksRequestIdRef.current) {
        setIsLoading(false)
      }
    }
  }, [])

  useFocusEffect(
    useCallback(() => {
      loadTasks()

      return () => {
        tasksRequestIdRef.current += 1
      }
    }, [loadTasks])
  )

  const { pendingTasks, doneTasks } = getDashboardTasks(
    tasks,
    currentDate,
  )

  const displayedTasks = tab === "pending" ? pendingTasks : doneTasks

  const pendingCount = pendingTasks.length
  const doneCount = doneTasks.length

  const handleToggle = async (occurrence: DashboardTask) => {
    // The ref closes the gap between two quick presses and the next render.
    if (updatingOccurrenceIdsRef.current.has(occurrence.id)) {
      return
    }

    const newStatus =
      occurrence.status === "completed" ? "pending" : "completed"

    try {
      updatingOccurrenceIdsRef.current.add(occurrence.id)
      setUpdatingOccurrenceIds((current) => [
        ...current,
        occurrence.id,
      ])

      await updateTaskOccurrenceUseCase.execute(
        occurrence.id,
        newStatus
      )

      setTasks((current) =>
        current.map((task) => {
          if (task.id !== occurrence.taskId) {
            return task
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
          }
        })
      )
    } catch {
      Alert.alert(
        "Erro",
        "Não foi possível atualizar o status da tarefa."
      )
    } finally {
      updatingOccurrenceIdsRef.current.delete(occurrence.id)
      setUpdatingOccurrenceIds((current) =>
        current.filter((id) => id !== occurrence.id)
      )
    }
  }

  const executeDelete = async (occurrence: DashboardTask) => {
    if (deletingTaskIds.includes(occurrence.taskId)) {
      return
    }

    try {
      setDeletingTaskIds((current) => [
        ...current,
        occurrence.taskId,
      ])

      await deleteTaskUseCase.execute(occurrence.taskId)

      setTasks((current) =>
        current.filter((task) => task.id !== occurrence.taskId),
      )
    } catch {
      Alert.alert(
        "Erro",
        "Não foi possível excluir a tarefa. Tente novamente.",
      )
    } finally {
      setDeletingTaskIds((current) =>
        current.filter((id) => id !== occurrence.taskId),
      )
    }
  }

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
      )

      return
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
    )
  }

  const renderSectionTitle = () => {
    if (tab === "done") return "CONCLUÍDAS"

    return "TAREFAS PENDENTES"
  }

  const fullMonth = monthNames[currentDate.getMonth()]

  return (
    <Container>
      <ScrollContainer>
        <DashboardHeader>
          <Greeting>task.io</Greeting>

          <ConfigButton onPress={() => navigation.navigate("Profile")}>
            <Ionicons name="settings-outline" size={28} color={theme.colors.text} />
          </ConfigButton>
        </DashboardHeader>

        <MonthHeader>
          <MonthButton>
            <MonthText>
              {fullMonth} {currentDate.getFullYear()}
            </MonthText>
            <Ionicons name="calendar-outline" size={18} />
          </MonthButton>

          <SeeTaskButton onPress={() => navigation.navigate("History")}>
            <SeeTaskText>Ver histórico</SeeTaskText>
            <Ionicons
              name="eye-off-outline"
              size={18}
              color={theme.colors.text}
            />
          </SeeTaskButton>

        </MonthHeader>

        <WeekCalendar />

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

              <AddTaskButton onPress={() => navigation.navigate("CreateTask")}>
                <Ionicons name="add" size={18} color={theme.colors.white} />
                <AddTaskText>Criar tarefa</AddTaskText>
              </AddTaskButton>
            </SectionHeader>

            {displayedTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={toTaskItemData(task)}
                onToggle={() => handleToggle(task)}
                isUpdating={updatingOccurrenceIds.includes(task.id)}
                onEdit={tab !== "done" ? () => {
                  Alert.alert(
                    "Editar tarefa",
                    "A edição será implementada na próxima etapa."
                  )
                } : undefined}
                onDelete={tab !== "done" ? () => handleDelete(task) : undefined}
                readOnly={tab === "done"}
              />
            ))}
          </>
        ) : (
          <EmptyText>
            {tab === "pending"
              ? "Nenhuma tarefa pendente na semana atual."
              : "Nenhuma tarefa concluída na semana atual."}
          </EmptyText>
        )}
      </ScrollContainer>
    </Container>
  )
}
