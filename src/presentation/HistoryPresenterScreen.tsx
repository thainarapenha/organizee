import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import type { TaskHistoryItem } from "@/domain/entities/TaskHistory";
import type { ApartmentMember } from "@/domain/entities/Apartment";
import type { DropdownOption } from "@/components/Dropdown/Dropdown";
import { getApartmentMembersUseCase } from "@/infrastructure/factories/authFactory";
import { getTaskHistoryUseCase } from "@/infrastructure/factories/taskHistoryFactory";
import { parseTaskDate, startOfDay, startOfWeek } from "@/utils/date";

import { HeaderComponent } from "@/components/Header/Header";
import { HistoryTaskItem } from "@/components/HistoryTaskItem/HistoryTaskItem";
import { HistoryFilterModalPresenterScreen } from "./HistoryFilterModalPresenterScreen";
import { BottomMenu } from "@/components/BottomMenu/BottomMenu";
import theme from "@/theme/lightTheme";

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
  ErrorMessage,
  LoadMoreButton,
  LoadMoreText,
} from "./HistoryPresenterScreen.styles";

const HISTORY_PAGE_LIMIT = 30;

interface HistoryFilters {
  startDate: string;
  endDate: string;
  responsibleMemberId: string;
}

const emptyFilters: HistoryFilters = {
  startDate: "",
  endDate: "",
  responsibleMemberId: "",
};

const getDateOnly = (value: string): string =>
  /^\d{4}-\d{2}-\d{2}/.exec(value)?.[0] ?? value;

const getHistoryDate = (item: TaskHistoryItem): Date =>
  startOfDay(parseTaskDate(getDateOnly(item.scheduledDate)));

export const HistoryPresenterScreen = () => {
  const navigation = useNavigation<any>();

  const [filterVisible, setFilterVisible] = useState(false);
  const [filterValues, setFilterValues] = useState(emptyFilters);
  const [appliedFilters, setAppliedFilters] = useState(emptyFilters);
  const [members, setMembers] = useState<ApartmentMember[]>([]);
  const [historyItems, setHistoryItems] = useState<TaskHistoryItem[]>([]);
  const [pagination, setPagination] = useState<{
    page: number;
    totalPages: number;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const requestIdRef = useRef(0);

  const loadHistory = useCallback(async (page: number, append: boolean) => {
    const requestId = append
      ? requestIdRef.current
      : requestIdRef.current + 1;

    if (!append) {
      requestIdRef.current = requestId;
    }

    if (append) {
      setIsLoadingMore(true);
    } else {
      setIsLoading(true);
      setLoadError(false);
    }

    try {
      const response = await getTaskHistoryUseCase.execute({
        from: appliedFilters.startDate || undefined,
        to: appliedFilters.endDate || undefined,
        responsibleMemberId:
          appliedFilters.responsibleMemberId || undefined,
        page,
        limit: HISTORY_PAGE_LIMIT,
      });

      if (requestId !== requestIdRef.current) {
        return;
      }

      setHistoryItems((current) => {
        if (!append) {
          return response.items;
        }

        const existingIds = new Set(current.map((item) => item.id));
        const newItems = response.items.filter(
          (item) => !existingIds.has(item.id),
        );

        return [...current, ...newItems];
      });
      setPagination({
        page: response.pagination.page,
        totalPages: response.pagination.totalPages,
      });
    } catch {
      if (!append && requestId === requestIdRef.current) {
        setLoadError(true);
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setIsLoading(false);
        setIsLoadingMore(false);
      }
    }
  }, [appliedFilters]);

  useEffect(() => {
    loadHistory(1, false);

    return () => {
      requestIdRef.current += 1;
    };
  }, [loadHistory]);

  useEffect(() => {
    let isMounted = true;

    const loadMembers = async () => {
      try {
        const response = await getApartmentMembersUseCase.execute();

        if (isMounted) {
          setMembers(response);
        }
      } catch {
        if (isMounted) {
          setMembers([]);
        }
      }
    };

    loadMembers();

    return () => {
      isMounted = false;
    };
  }, []);

  const responsibleOptions = useMemo<DropdownOption[]>(() => {
    return members.map((member) => ({
      value: member.id,
      label: member.name,
    }));
  }, [members]);

  const today = startOfDay(new Date());
  const weekStart = startOfWeek(today);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  const previousWeekStart = new Date(weekStart);
  previousWeekStart.setDate(weekStart.getDate() - 7);

  const todayTasks = historyItems.filter((item) =>
    getHistoryDate(item).getTime() === today.getTime(),
  );

  const thisWeekTasks = historyItems.filter((item) => {
    const scheduledDate = getHistoryDate(item);

    return (
      scheduledDate >= weekStart &&
      scheduledDate <= weekEnd &&
      scheduledDate.getTime() !== today.getTime()
    );
  });

  const lastWeekTasks = historyItems.filter((item) => {
    const scheduledDate = getHistoryDate(item);

    return scheduledDate >= previousWeekStart && scheduledDate < weekStart;
  });

  const hasMorePages = pagination !== null && pagination.page < pagination.totalPages;

  const handleApplyFilters = () => {
    setAppliedFilters({ ...filterValues });
    setFilterVisible(false);
  };

  const handleClearFilters = () => {
    setFilterValues({ ...emptyFilters });
    setAppliedFilters({ ...emptyFilters });
    setFilterVisible(false);
  };

  const handleLoadMore = () => {
    if (!pagination || isLoadingMore || pagination.page >= pagination.totalPages) {
      return;
    }

    loadHistory(pagination.page + 1, true);
  };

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
        {isLoading ? (
          <ActivityIndicator size="large" color={theme.colors.primary} />
        ) : loadError ? (
          <ErrorMessage>
            Não foi possível carregar o histórico. Tente novamente.
          </ErrorMessage>
        ) : (
          <List showsVerticalScrollIndicator={false}>
            <Section>
              <SectionTitle>Hoje</SectionTitle>

              <TaskList>
                {todayTasks.length > 0 ? (
                  todayTasks.map((task) => (
                    <HistoryTaskItem key={task.id} task={task} />
                  ))
                ) : (
                  <EmptyMessage>Nenhuma tarefa concluída hoje.</EmptyMessage>
                )}
              </TaskList>
            </Section>

            <Section>
              <SectionTitle>Esta semana</SectionTitle>

              <TaskList>
                {thisWeekTasks.length > 0 ? (
                  thisWeekTasks.map((task) => (
                    <HistoryTaskItem key={task.id} task={task} />
                  ))
                ) : (
                  <EmptyMessage>Nenhuma tarefa concluída nesta semana.</EmptyMessage>
                )}
              </TaskList>
            </Section>

            <Section>
              <SectionTitle>Última semana</SectionTitle>

              <TaskList>
                {lastWeekTasks.length > 0 ? (
                  lastWeekTasks.map((task) => (
                    <HistoryTaskItem key={task.id} task={task} />
                  ))
                ) : (
                  <EmptyMessage>Nenhuma tarefa concluída na última semana.</EmptyMessage>
                )}
              </TaskList>
            </Section>

            {hasMorePages && (
              <LoadMoreButton
                onPress={handleLoadMore}
                disabled={isLoadingMore}
              >
                {isLoadingMore ? (
                  <ActivityIndicator color={theme.colors.black} />
                ) : (
                  <LoadMoreText>Carregar mais</LoadMoreText>
                )}
              </LoadMoreButton>
            )}
          </List>
        )}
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
        period={{
          startDate: filterValues.startDate,
          endDate: filterValues.endDate,
        }}
        responsible={filterValues.responsibleMemberId}
        responsibleOptions={responsibleOptions}
        onPeriodChange={(period) =>
          setFilterValues((current) => ({ ...current, ...period }))
        }
        onResponsibleChange={(responsibleMemberId) =>
          setFilterValues((current) => ({
            ...current,
            responsibleMemberId,
          }))
        }
        onApply={handleApplyFilters}
        onClear={handleClearFilters}
        onClose={() => setFilterVisible(false)}
      />
    </Container>
  );
};
