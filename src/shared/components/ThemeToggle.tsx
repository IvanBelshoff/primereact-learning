import { useTheme } from "../contexts"

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className="mt-1 p-3 rounded-full transition-all duration-300 hover:scale-110 "
      aria-label="Alternar tema"
      title={`Mudar para tema ${theme === 'light' ? 'escuro' : 'claro'}`}
    >
      <i
        className={`pi ${theme === 'dark' ? 'pi-sun' : 'pi-moon'} text-xl text-brand-primary`}
      />
    </button>
  )
}
