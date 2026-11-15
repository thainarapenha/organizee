import { useCallback, useEffect, useRef, useState } from "react"

import type { ApartmentMember } from "@/domain/entities/Apartment"
import type { TaskHistoryItem } from "@/domain/entities/TaskHistory"
import { getApartmentMembersUseCase } from "@/infrastructure/factories/authFactory"
import { getTaskHistoryUseCase } from "@/infrastructure/factories/taskHistoryFactory"
import { deduplicateHistoryItems, mergeHistoryItems } from "@/utils/history"

export const HISTORY_PAGE_LIMIT = 30

export interface HistoryFilters {
  startDate: string
  endDate: string
  responsibleMemberId: string
}

const emptyFilters: HistoryFilters = {
  startDate: "",
  endDate: "",
  responsibleMemberId: "",
}

export const useTaskHistory = () => {
  const [filterValues, setFilterValues] = useState(emptyFilters)
  const [appliedFilters, setAppliedFilters] = useState(emptyFilters)
  const [members, setMembers] = useState<ApartmentMember[]>([])
  const [historyItems, setHistoryItems] = useState<TaskHistoryItem[]>([])
  const [currentPage, setCurrentPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [loadError, setLoadError] = useState(false)
  const [loadMoreError, setLoadMoreError] = useState(false)
  const requestVersionRef = useRef(0)
  const isLoadingMoreRef = useRef(false)
  const failedPageRef = useRef<number | null>(null)
  const isMountedRef = useRef(true)

  useEffect(() => {
    return () => {
      isMountedRef.current = false
      requestVersionRef.current += 1
    }
  }, [])

  useEffect(() => {
    let isMounted = true

    const loadMembers = async () => {
      try {
        const response = await getApartmentMembersUseCase.execute()

        if (isMounted) {
          setMembers(response)
        }
      } catch {
        if (isMounted) {
          setMembers([])
        }
      }
    }

    loadMembers()

    return () => {
      isMounted = false
    }
  }, [])

  const loadPage = useCallback(
    async (page: number, append: boolean) => {
      if (append && isLoadingMoreRef.current) {
        return
      }

      const requestVersion = append
        ? requestVersionRef.current
        : requestVersionRef.current + 1

      if (!append) {
        requestVersionRef.current = requestVersion
        isLoadingMoreRef.current = false
        setIsLoading(true)
        setIsLoadingMore(false)
        setLoadError(false)
        setLoadMoreError(false)
        failedPageRef.current = null
      } else {
        isLoadingMoreRef.current = true
        setIsLoadingMore(true)
        setLoadMoreError(false)
      }

      try {
        const response = await getTaskHistoryUseCase.execute({
          from: appliedFilters.startDate || undefined,
          to: appliedFilters.endDate || undefined,
          responsibleMemberId:
            appliedFilters.responsibleMemberId || undefined,
          page,
          limit: HISTORY_PAGE_LIMIT,
        })

        const isCurrentRequest =
          isMountedRef.current && requestVersion === requestVersionRef.current

        if (!isCurrentRequest) {
          return
        }

        setHistoryItems((currentItems) =>
          append
            ? mergeHistoryItems(currentItems, response.items)
            : deduplicateHistoryItems(response.items),
        )
        setCurrentPage(response.pagination.page)
        setTotalPages(response.pagination.totalPages)
        failedPageRef.current = null
      } catch {
        const isCurrentRequest =
          isMountedRef.current && requestVersion === requestVersionRef.current

        if (!isCurrentRequest) {
          return
        }

        if (append) {
          failedPageRef.current = page
          setLoadMoreError(true)
        } else {
          setLoadError(true)
        }
      } finally {
        const isCurrentRequest =
          isMountedRef.current && requestVersion === requestVersionRef.current

        if (!isCurrentRequest) {
          return
        }

        if (append) {
          isLoadingMoreRef.current = false
          setIsLoadingMore(false)
        } else {
          setIsLoading(false)
        }
      }
    },
    [appliedFilters],
  )

  useEffect(() => {
    loadPage(1, false)
  }, [loadPage])

  const applyFilters = () => {
    setAppliedFilters({ ...filterValues })
  }

  const clearFilters = () => {
    setFilterValues({ ...emptyFilters })
    setAppliedFilters({ ...emptyFilters })
  }

  const loadMore = () => {
    if (
      currentPage === 0 ||
      currentPage >= totalPages ||
      isLoadingMoreRef.current
    ) {
      return
    }

    void loadPage(currentPage + 1, true)
  }

  const retryInitialLoad = () => {
    void loadPage(1, false)
  }

  const retryLoadMore = () => {
    if (failedPageRef.current === null || isLoadingMoreRef.current) {
      return
    }

    void loadPage(failedPageRef.current, true)
  }

  return {
    filterValues,
    members,
    historyItems,
    isLoading,
    isLoadingMore,
    loadError,
    loadMoreError,
    hasMorePages: currentPage > 0 && currentPage < totalPages,
    setFilterValues,
    applyFilters,
    clearFilters,
    retryInitialLoad,
    loadMore,
    retryLoadMore,
  }
}
