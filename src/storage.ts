/**
 * Storage
 *
 * Small settings remembered in the visitor's browser (localStorage), such as the theme. Some
 * privacy modes block localStorage and throw, so both functions ignore errors: the site then works
 * normally and simply forgets the setting.
 *
 * Keys in use: 'theme' ('light' or 'dark', also read by the script in index.html) and
 * 'cv-panel' ('closed'), 'creature-dark' and 'creature-light' (a Choice from creatures.ts).
 *
 * Exports: readSetting(key), saveSetting(key, value)
 */
export function readSetting(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function saveSetting(key: string, value: string): void {
  try {
    localStorage.setItem(key, value)
  } catch {
    return
  }
}
