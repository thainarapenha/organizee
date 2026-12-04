import { useMemo, useState } from "react"
import { ActivityIndicator } from "react-native"
import { Ionicons } from "@expo/vector-icons"

import { HistorySection } from "@/components/HistorySection/HistorySection"
import type { DropdownOption } from "@/components/Dropdown/Dropdown"

import { HistoryFilterModalPresenterScreen } from "./HistoryFilterModalPresenterScreen"
import {
  Container,
  Content,
  ErrorMessage,
  FilterButton,
  HeaderContainer,
  List,
  LoadMoreButton,
  LoadMoreError,
  LoadMoreText,
  Subtitle,
  TitleContainer,
} from "./HistoryPresenterScreen.styles"

import { useTaskHistory } from "@/hooks/useTaskHistory"
import { getHistorySections } from "@/utils/history"

import theme from "@/theme/lightTheme"

export const HistoryPresenterScreen = () => {
  const [filterVisible, setFilterVisible] = useState(false)
  const {
    filterValues,
    members,
    historyItems,
    isLoading,
    isLoadingMore,
    loadError,
    loadMoreError,
    hasMorePages,
    setFilterValues,
    applyFilters,
    clearFilters,
    retryInitialLoad,
    loadMore,
    retryLoadMore,
  } = useTaskHistory()

  const responsibleOptions = useMemo<DropdownOption[]>(
    () =>
      members.map((member) => ({
        value: member.id,
        label: member.name,
      })),
    [members],
  )
  const historySections = useMemo(
    () => getHistorySections(historyItems, new Date()),
    [historyItems],
  )

  const handleApplyFilters = () => {
    applyFilters()
    setFilterVisible(false)
  }

  const handleClearFilters = () => {
    clearFilters()
    setFilterVisible(false)
  }

  const renderHistory = () => {
    if (isLoading) {
      return <ActivityIndicator size="large" color={theme.colors.primary} />
    }

    if (loadError) {
      return (
        <>
          <ErrorMessage>
            Não foi possível carregar o histórico. Tente novamente.
          </ErrorMessage>
          <LoadMoreButton onPress={retryInitialLoad}>
            <LoadMoreText>Tentar novamente</LoadMoreText>
          </LoadMoreButton>
        </>
      )
    }

    return (
      <List showsVerticalScrollIndicator={false}>
        {historySections.map((section) => (
          <HistorySection
            key={section.title}
            title={section.title}
            items={section.items}
            emptyMessage={section.emptyMessage}
          />
        ))}

        {loadMoreError && (
          <>
            <LoadMoreError>
              Não foi possível carregar mais registros. Tente novamente.
            </LoadMoreError>
            <LoadMoreButton onPress={retryLoadMore} disabled={isLoadingMore}>
              {isLoadingMore ? (
                <ActivityIndicator color={theme.colors.black} />
              ) : (
                <LoadMoreText>Tentar novamente</LoadMoreText>
              )}
            </LoadMoreButton>
          </>
        )}

        {!loadMoreError && hasMorePages && (
          <LoadMoreButton onPress={loadMore} disabled={isLoadingMore}>
            {isLoadingMore ? (
              <ActivityIndicator color={theme.colors.black} />
            ) : (
              <LoadMoreText>Carregar mais</LoadMoreText>
            )}
          </LoadMoreButton>
        )}
      </List>
    )
  }

  return (
    <Container>
      <HeaderContainer>
        <TitleContainer>
          <Subtitle>Veja o que já foi feito no apê.</Subtitle>
          <FilterButton onPress={() => setFilterVisible(true)}>
            <Ionicons
              name="options-outline"
              size={18}
              color={theme.colors.white}
            />
          </FilterButton>
        </TitleContainer>
      </HeaderContainer>

      <Content>{renderHistory()}</Content>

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
  )
}
