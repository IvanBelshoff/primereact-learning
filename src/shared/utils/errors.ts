import { AxiosError } from 'axios'

/**
 * Tipo para erros de validação do backend
 */
export interface BackendValidationError {
  errors?: {
    body?: Record<string, string>
  }
}

/**
 * Extrai mensagens de erro da resposta do backend
 * @param error - Erro do Axios
 * @returns Array de mensagens de erro ou mensagem genérica
 */
export const extractErrorMessages = (error: unknown): string[] => {
  if (error instanceof AxiosError) {
    const data = error.response?.data as BackendValidationError | undefined

    // Verifica se há erros de validação
    if (data?.errors?.body) {
      const errorMessages: string[] = []
      
      Object.entries(data.errors.body).forEach(([field, message]) => {
        errorMessages.push(`${capitalizeField(field)}: ${message}`)
      })
      
      return errorMessages
    }

    // Mensagem genérica baseada no status code
    if (error.response?.status === 401) {
      return ['E-mail ou senha inválidos']
    }

    if (error.response?.status === 400) {
      return ['Dados inválidos. Verifique os campos e tente novamente.']
    }

    if (error.response?.status === 500) {
      return ['Erro no servidor. Tente novamente mais tarde.']
    }
  }

  return ['Erro ao processar sua solicitação. Tente novamente.']
}

/**
 * Capitaliza o nome do campo para exibição
 */
const capitalizeField = (field: string): string => {
  const fieldMap: Record<string, string> = {
    email: 'E-mail',
    senha: 'Senha',
    password: 'Senha',
  }

  return fieldMap[field] || field.charAt(0).toUpperCase() + field.slice(1)
}
