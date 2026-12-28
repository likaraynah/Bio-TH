import { IconMoon, IconSun } from '../icons'
import type { Theme } from '../lib/storage'

interface ThemeToggleProps {
  theme: Theme
  onToggle: () => void
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const next = theme === 'dark' ? 'โหมดสว่าง' : 'โหมดมืด'
  return (
    <button
      type="button"
      className="icon-button"
      onClick={onToggle}
      aria-label={`สลับเป็น${next}`}
      title={`สลับเป็น${next}`}
    >
      {theme === 'dark' ? <IconSun className="icon" /> : <IconMoon className="icon" />}
    </button>
  )
}
