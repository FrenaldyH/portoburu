/**
 * ThemeToggle
 *
 * Round button that switches between the dark and the light theme. Dark is the default. The theme
 * is the data-theme attribute on <html>; index.css and background.css define the light colors
 * under [data-theme='light']. The choice is saved, and the small script in index.html applies it
 * before the first paint, so a returning visitor sees no flash of the other theme.
 * The icon shows the theme you would switch to.
 *
 * Props: theme, the current theme; onChange, called with the new one. Header holds the state because
 * CreatureMenu needs the theme too.
 *
 * Exports: ThemeToggle
 * Uses: storage.ts, classes.ts (roundButtonClass)
 */
import { saveSetting } from '../storage'
import type { Theme } from '../types'
import { roundButtonClass } from './classes'

export function ThemeToggle({ theme, onChange }: { theme: Theme; onChange: (theme: Theme) => void }) {
  const next = theme === 'light' ? 'dark' : 'light'

  function toggle() {
    document.documentElement.dataset.theme = next
    saveSetting('theme', next)
    onChange(next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={`grid ${roundButtonClass}`}
    >
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="size-5" aria-hidden="true">
        {next === 'light' ? (
          <path d="M10 6.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7M10 2v1.5M10 16.5V18M2 10h1.5M16.5 10H18M4.3 4.3l1.1 1.1M14.6 14.6l1.1 1.1M4.3 15.7l1.1-1.1M14.6 5.4l1.1-1.1" />
        ) : (
          <path d="M16.5 12A7 7 0 0 1 8 3.5a7 7 0 1 0 8.5 8.5z" strokeLinejoin="round" />
        )}
      </svg>
    </button>
  )
}
