import { useEffect, useState, type Dispatch, type SetStateAction } from "react"

import type { Apartment, ApartmentMember } from "@/domain/entities/Apartment"
import type { User } from "@/domain/entities/User"
import {
  getApartmentMembersUseCase,
  getCurrentUserUseCase,
  getMyApartmentUseCase,
} from "@/infrastructure/factories/authFactory"

interface ProfileData {
  user: User | null
  apartment: Apartment | null
  members: ApartmentMember[]
  isLoading: boolean
  hasLoadError: boolean
  setApartment: Dispatch<SetStateAction<Apartment | null>>
  setMembers: Dispatch<SetStateAction<ApartmentMember[]>>
}

export const useProfileData = (): ProfileData => {
  const [user, setUser] = useState<User | null>(null)
  const [apartment, setApartment] = useState<Apartment | null>(null)
  const [members, setMembers] = useState<ApartmentMember[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasLoadError, setHasLoadError] = useState(false)

  useEffect(() => {
    let isMounted = true

    const loadProfile = async () => {
      try {
        const [currentUser, currentApartment] = await Promise.all([
          getCurrentUserUseCase.execute(),
          getMyApartmentUseCase.execute(),
        ])
        const currentMembers = currentApartment
          ? await getApartmentMembersUseCase.execute()
          : []

        if (!isMounted) {
          return
        }

        setUser(currentUser)
        setApartment(currentApartment)
        setMembers(currentMembers)
        setHasLoadError(false)
      } catch {
        if (isMounted) {
          setHasLoadError(true)
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadProfile()

    return () => {
      isMounted = false
    }
  }, [])

  return {
    user,
    apartment,
    members,
    isLoading,
    hasLoadError,
    setApartment,
    setMembers,
  }
}
