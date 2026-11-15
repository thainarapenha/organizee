import { useEffect, useRef, useState } from "react"
import { Alert } from "react-native"

import { changePasswordUseCase } from "@/infrastructure/factories/authFactory"
import {
  getPasswordChangeErrorMessage,
  validatePasswordForm,
  type PasswordErrors,
} from "@/utils/password"

export const useProfilePassword = () => {
  const isMountedRef = useRef(true)
  const [isPasswordModalVisible, setIsPasswordModalVisible] = useState(false)
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [passwordConfirmation, setPasswordConfirmation] = useState("")
  const [passwordErrors, setPasswordErrors] = useState<PasswordErrors>({})
  const [isChangingPassword, setIsChangingPassword] = useState(false)
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showPasswordConfirmation, setShowPasswordConfirmation] = useState(false)

  useEffect(() => () => {
    isMountedRef.current = false
  }, [])

  const resetPasswordForm = () => {
    setCurrentPassword("")
    setNewPassword("")
    setPasswordConfirmation("")
    setPasswordErrors({})
    setShowCurrentPassword(false)
    setShowNewPassword(false)
    setShowPasswordConfirmation(false)
  }

  const openPasswordModal = () => {
    if (isChangingPassword) {
      return
    }

    resetPasswordForm()
    setIsPasswordModalVisible(true)
  }

  const closePasswordModal = () => {
    if (isChangingPassword) {
      return
    }

    setIsPasswordModalVisible(false)
    resetPasswordForm()
  }

  const changePassword = async () => {
    if (isChangingPassword) {
      return
    }

    const errors = validatePasswordForm(
      currentPassword,
      newPassword,
      passwordConfirmation,
    )
    setPasswordErrors(errors)

    if (Object.keys(errors).length > 0) {
      return
    }

    setIsChangingPassword(true)

    try {
      await changePasswordUseCase.execute(currentPassword, newPassword)

      if (!isMountedRef.current) {
        return
      }

      setIsPasswordModalVisible(false)
      resetPasswordForm()
      Alert.alert("Senha alterada", "Sua senha foi alterada com sucesso.")
    } catch (error) {
      if (isMountedRef.current) {
        Alert.alert(
          "Não foi possível alterar a senha",
          getPasswordChangeErrorMessage(error),
        )
      }
    } finally {
      if (isMountedRef.current) {
        setIsChangingPassword(false)
      }
    }
  }

  return {
    isPasswordModalVisible,
    currentPassword,
    newPassword,
    passwordConfirmation,
    passwordErrors,
    isChangingPassword,
    showCurrentPassword,
    showNewPassword,
    showPasswordConfirmation,
    setCurrentPassword,
    setNewPassword,
    setPasswordConfirmation,
    setShowCurrentPassword,
    setShowNewPassword,
    setShowPasswordConfirmation,
    openPasswordModal,
    closePasswordModal,
    changePassword,
  }
}
