import axios from 'axios'
import { env } from '../../config/env'

// Cria instância do Axios com configuração base
export const apiClient = axios.create({
  baseURL: env.BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

// Interceptor para adicionar token nas requisições
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    
    if (token) {
      const tokenParsed = JSON.parse(token)
      config.headers.Authorization = `Bearer ${tokenParsed}`
    }
    
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Interceptor para tratar erros de resposta
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const token = localStorage.getItem('token')
      
      // Só redireciona se havia um token (usuário estava autenticado)
      // Evita redirecionar em caso de erro de login (credenciais inválidas)
      if (token) {
        localStorage.removeItem('token')
        localStorage.removeItem('userId')
        window.location.href = '/login'
      }
    }
    
    return Promise.reject(error)
  }
)
