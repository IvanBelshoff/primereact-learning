// Configuração de variáveis de ambiente
export const env = {
  BASE_URL: import.meta.env.VITE_REACT_APP_BASE_URL,
  MATERIAL_DESIGN_LIGHT_CSS: import.meta.env.VITE_REACT_APP_MATERIAL_DESIGN_LIGHT_CSS,
  MATERIAL_DESIGN_DARK_CSS: import.meta.env.VITE_REACT_APP_MATERIAL_DESIGN_DARK_CSS,
} as const

// Type-safe environment variables
export type Env = typeof env
