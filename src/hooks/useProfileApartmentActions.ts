import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react"
import { Alert } from "react-native"
import * as Clipboard from "expo-clipboard"
import type { NativeStackNavigationProp } from "@react-navigation/native-stack"

import type { Apartment, ApartmentMember } from "@/domain/entities/Apartment"
import {
  generateInviteCodeUseCase,
  leaveApartmentUseCase,
  removeApartmentMemberUseCase,
  transferApartmentAdminUseCase,
} from "@/infrastructure/factories/authFactory"

type ProfileNavigation = NativeStackNavigationProp<
  ReactNavigation.RootParamList & Record<string, undefined>
>

interface UseProfileApartmentActionsParams {
  apartment: Apartment | null
  navigation: ProfileNavigation
  setApartment: Dispatch<SetStateAction<Apartment | null>>
  setMembers: Dispatch<SetStateAction<ApartmentMember[]>>
}

export const useProfileApartmentActions = ({
  apartment,
  navigation,
  setApartment,
  setMembers,
}: UseProfileApartmentActionsParams) => {
  const isMountedRef = useRef(true)
  const [isInviteModalVisible, setIsInviteModalVisible] = useState(false)
  const [isGeneratingInvite, setIsGeneratingInvite] = useState(false)
  const [inviteCode, setInviteCode] = useState<string | null>(null)
  const [memberAction, setMemberAction] = useState<string | null>(null)
  const [isLeavingApartment, setIsLeavingApartment] = useState(false)

  useEffect(() => () => {
    isMountedRef.current = false
  }, [])

  const isAdmin = apartment?.role === "admin"
  const isActionInProgress = memberAction !== null || isLeavingApartment

  const generateInviteCode = async () => {
    if (!isAdmin || isGeneratingInvite) {
      return
    }

    setIsGeneratingInvite(true)

    try {
      const generatedCode = (await generateInviteCodeUseCase.execute()).trim()

      if (!generatedCode) {
        throw new Error("Código de convite vazio.")
      }

      if (!isMountedRef.current) {
        return
      }

      setInviteCode(generatedCode)
      setIsInviteModalVisible(true)
    } catch {
      if (isMountedRef.current) {
        Alert.alert(
          "Erro",
          "Não foi possível gerar o código de convite. Tente novamente.",
        )
      }
    } finally {
      if (isMountedRef.current) {
        setIsGeneratingInvite(false)
      }
    }
  }

  const copyInviteCode = async () => {
    if (!inviteCode) {
      return
    }

    try {
      await Clipboard.setStringAsync(inviteCode)
      Alert.alert(
        "Código copiado",
        "O código foi copiado para a área de transferência.",
      )
    } catch {
      Alert.alert("Erro", "Não foi possível copiar o código.")
    }
  }

  const removeMember = (member: ApartmentMember) => {
    if (!isAdmin || member.role === "admin" || isActionInProgress) {
      return
    }

    Alert.alert(
      "Remover membro",
      `Tem certeza de que deseja remover ${member.name} do apartamento?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Remover",
          style: "destructive",
          onPress: async () => {
            setMemberAction(`remove:${member.id}`)

            try {
              await removeApartmentMemberUseCase.execute(member.id)

              if (!isMountedRef.current) {
                return
              }

              setMembers((current) =>
                current.filter((item) => item.id !== member.id),
              )
              Alert.alert(
                "Membro removido",
                `${member.name} foi removido do apartamento.`,
              )
            } catch (error) {
              if (isMountedRef.current) {
                Alert.alert(
                  "Erro",
                  error instanceof Error
                    ? error.message
                    : "Não foi possível remover o membro.",
                )
              }
            } finally {
              if (isMountedRef.current) {
                setMemberAction(null)
              }
            }
          },
        },
      ],
    )
  }

  const transferAdmin = (member: ApartmentMember) => {
    if (!isAdmin || member.role === "admin" || isActionInProgress) {
      return
    }

    Alert.alert(
      "Transferir administração",
      `Você perderá a administração e ${member.name} se tornará o novo administrador. Deseja continuar?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Transferir",
          onPress: async () => {
            setMemberAction(`transfer:${member.id}`)

            try {
              await transferApartmentAdminUseCase.execute(member.id)

              if (!isMountedRef.current) {
                return
              }

              setApartment((current) =>
                current ? { ...current, role: "member" } : current,
              )
              setMembers((current) =>
                current.map((item) => {
                  if (item.id === member.id) {
                    return { ...item, role: "admin" }
                  }

                  if (item.role === "admin") {
                    return { ...item, role: "member" }
                  }

                  return item
                }),
              )
              Alert.alert(
                "Administração transferida",
                `${member.name} agora é o administrador.`,
              )
            } catch (error) {
              if (isMountedRef.current) {
                Alert.alert(
                  "Erro",
                  error instanceof Error
                    ? error.message
                    : "Não foi possível transferir a administração.",
                )
              }
            } finally {
              if (isMountedRef.current) {
                setMemberAction(null)
              }
            }
          },
        },
      ],
    )
  }

  const leaveApartment = () => {
    if (isLeavingApartment || memberAction !== null) {
      return
    }

    if (isAdmin) {
      Alert.alert(
        "Transfira a administração primeiro",
        "O administrador precisa transferir a administração para outro membro antes de sair do apartamento.",
      )
      return
    }

    Alert.alert(
      "Sair do apartamento",
      "Tem certeza de que deseja sair deste apartamento?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Sair",
          style: "destructive",
          onPress: async () => {
            setIsLeavingApartment(true)

            try {
              await leaveApartmentUseCase.execute()

              if (isMountedRef.current) {
                navigation.reset({
                  index: 0,
                  routes: [{ name: "ApartmentSetup" }],
                })
              }
            } catch (error) {
              if (isMountedRef.current) {
                Alert.alert(
                  "Erro",
                  error instanceof Error
                    ? error.message
                    : "Não foi possível sair do apartamento.",
                )
              }
            } finally {
              if (isMountedRef.current) {
                setIsLeavingApartment(false)
              }
            }
          },
        },
      ],
    )
  }

  return {
    isInviteModalVisible,
    isGeneratingInvite,
    inviteCode,
    memberAction,
    isLeavingApartment,
    isActionInProgress,
    setIsInviteModalVisible,
    generateInviteCode,
    copyInviteCode,
    removeMember,
    transferAdmin,
    leaveApartment,
  }
}
