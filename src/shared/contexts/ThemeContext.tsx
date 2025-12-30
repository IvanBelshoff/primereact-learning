/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useSyncExternalStore, useCallback, type ReactNode } from 'react'
import { env } from '../config/env'

type Theme = 'light' | 'dark'

interface ThemeContextProps {
  theme: Theme
  toggleTheme: () => void
}

class ThemeStore {
  private theme: Theme
  private listeners = new Set<() => void>()
  private themeLink: HTMLLinkElement | null = null

  constructor() {
    this.theme = (localStorage.getItem('theme') as Theme) || 'light'
    this.initializePrimeReactTheme()
  }

  private initializePrimeReactTheme() {
    // Inicializa o link do PrimeReact apenas uma vez
    if (typeof window === 'undefined') return

    let primeReactCore = document.getElementById('primereact-core') as HTMLLinkElement
    if (!primeReactCore) {
      primeReactCore = document.createElement('link')
      primeReactCore.id = 'primereact-core'
      primeReactCore.rel = 'stylesheet'
      primeReactCore.href = '/node_modules/primereact/resources/primereact.min.css'
      document.head.appendChild(primeReactCore)
    }

    this.themeLink = document.getElementById('app-theme-link') as HTMLLinkElement
    if (!this.themeLink) {
      this.themeLink = document.createElement('link')
      this.themeLink.id = 'app-theme-link'
      this.themeLink.rel = 'stylesheet'
      document.head.appendChild(this.themeLink)
    }

    this.updateThemeLink()
  }

  private updateThemeLink() {
    if (!this.themeLink) return
    
    const themePath = this.theme === 'light' 
      ? env.MATERIAL_DESIGN_LIGHT_CSS 
      : env.MATERIAL_DESIGN_DARK_CSS
    
    this.themeLink.href = `/node_modules/${themePath}`
  }

  getTheme = () => this.theme

  setTheme = (newTheme: Theme) => {
    if (this.theme === newTheme) return
    
    this.theme = newTheme
    localStorage.setItem('theme', newTheme)
    this.updateThemeLink()
    this.notifyListeners()
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener())
  }
}

const themeStore = new ThemeStore()

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined)

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const theme = useSyncExternalStore(
    themeStore.subscribe,
    themeStore.getTheme,
    themeStore.getTheme
  )

  useEffect(() => {
    const root = document.documentElement
    
    // Apenas alterna classes CSS - sem manipulação de variables
    root.classList.remove('light', 'dark')
    root.classList.add(theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    themeStore.setTheme(theme === 'light' ? 'dark' : 'light')
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}
