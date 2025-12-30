// Utilitários de autenticação sem dependência de React
export const authUtils = {
    
  isAuthenticated: (): boolean => {
    const token = localStorage.getItem('token')
    return Boolean(JSON.parse(token || '""'))
  },

  getUserId: (): string | null => {
    return localStorage.getItem('userId')
  },

  login: (token: string, userId: string) => {
    localStorage.setItem('token', JSON.stringify(token))
    localStorage.setItem('userId', userId)
  },

  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userId')
  }
}
