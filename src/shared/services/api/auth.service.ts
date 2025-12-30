import { apiClient } from './client'

// Types
export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  accessToken: string
  id: number
}

// Auth Service
export const authService = {
  /**
   * Realiza login do usuário
   * @param credentials - Email e senha do usuário
   * @returns Token de acesso e ID do usuário
   */
  async login(credentials: LoginRequest): Promise<LoginResponse> {

    const response = await apiClient.post<LoginResponse>('/entrar', {
        email: credentials.email,
        senha: credentials.password,
    })
    return response.data
  },
}
