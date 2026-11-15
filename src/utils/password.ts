import { ApiError } from "@/infrastructure/api/api"

export interface PasswordErrors {
  currentPassword?: string
  newPassword?: string
  confirmation?: string
}

export const getUtf8ByteLength = (value: string): number =>
  encodeURIComponent(value).replace(/%[0-9A-F]{2}|./g, "x").length

export const validatePasswordForm = (
  currentPassword: string,
  newPassword: string,
  passwordConfirmation: string,
): PasswordErrors => {
  const errors: PasswordErrors = {}

  if (!currentPassword) {
    errors.currentPassword = "Informe sua senha atual."
  }

  if (!newPassword) {
    errors.newPassword = "Informe uma nova senha."
  } else if (newPassword.length < 8) {
    errors.newPassword = "A nova senha deve ter pelo menos 8 caracteres."
  } else if (getUtf8ByteLength(newPassword) > 72) {
    errors.newPassword = "A nova senha deve ter no máximo 72 bytes em UTF-8."
  } else if (newPassword === currentPassword) {
    errors.newPassword = "A nova senha deve ser diferente da senha atual."
  }

  if (!passwordConfirmation) {
    errors.confirmation = "Confirme sua nova senha."
  } else if (newPassword !== passwordConfirmation) {
    errors.confirmation = "As senhas não coincidem."
  }

  return errors
}

export const getPasswordChangeErrorMessage = (error: unknown): string => {
  if (!(error instanceof ApiError)) {
    return error instanceof Error
      ? error.message
      : "Não foi possível alterar sua senha."
  }

  switch (error.status) {
    case 401:
      return "A senha atual está incorreta."
    case 404:
      return "Não foi possível localizar sua conta."
    case 409: {
      const message = error.message.toLowerCase()

      if (message.includes("local password")) {
        return "Esta conta não possui uma senha local para alterar."
      }

      if (message.includes("differ")) {
        return "A nova senha deve ser diferente da senha atual."
      }

      return "Não foi possível alterar a senha por causa de um conflito."
    }
    case 400:
      return "Verifique os dados informados e tente novamente."
    default:
      return error.message || "Não foi possível alterar sua senha."
  }
}
