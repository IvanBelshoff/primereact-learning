import { useMutation } from '@tanstack/react-query'
import { authService, type LoginRequest, type LoginResponse } from '../services'
import { useAuth } from '../contexts'
import { authUtils } from '../utils/auth'
import { useNavigate } from '@tanstack/react-router'

/**
 * Hook para realizar login usando TanStack Query
 */
export const useLogin = () => {
  const navigate = useNavigate()
  const { setAuthenticated, setUserId } = useAuth()

  return useMutation({
    mutationFn: (credentials: LoginRequest) => {
      console.log("useLogin credentials:", credentials)
      return authService.login(credentials)
    },
    onSuccess: (data: LoginResponse) => {
      // Salva o token no localStorage
      authUtils.login(data.accessToken, data.id.toString())
      
      // Atualiza o contexto
      setAuthenticated(true)
      setUserId(data.id.toString())
      
      // Redireciona para home
      navigate({ to: '/' })
    },
    // Não tratamos erro aqui para permitir tratamento customizado no componente
  })
}
