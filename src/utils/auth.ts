import { ApiError } from "@/infrastructure/api/api"

export const normalizeEmail = (email: string): string =>
  email.trim().toLowerCase()

export const normalizeName = (name: string): string => name.trim()

export const getRegisterErrorMessage = (error: unknown): string => {
  if (error instanceof ApiError) {
    if (error.status === 409) {
      return "Este e-mail já está cadastrado."
    }

    return error.message
  }

  if (error instanceof Error) {
    return error.message
  }

  return "Não foi possível realizar o cadastro. Tente novamente."
}

export const getLoginErrorMessage = (error: unknown): string => {
  if (error instanceof ApiError) {
    if (error.status === 401) {
      return "E-mail ou senha incorretos."
    }

    return error.message
  }

  if (error instanceof Error) {
    return error.message
  }

  return "Não foi possível entrar. Tente novamente."
}
