/**
 * Header
 *
 * Left column of the page: name (also a "back to top" link), theme and creature buttons, tagline,
 * education and location, the section menu, and the contact pills. On large screens it stays in place (sticky) while the
 * right column scrolls; on phones it sits at the top of the page.
 *
 * On phones and tablets the two buttons stay in the top right corner of the screen, above PhoneNav,
 * whose bar slides in behind them. They are the same buttons, so there is only one state.
 *
 * Holds the current theme, which index.html may already have set on <html> from the saved choice.
 *
 * Exports: Header
 * Uses: Nav, ContactLinks, ThemeToggle, CreatureMenu, data/profile
 */
import { useState } from 'react'
import { profile } from '../data/profile'
import { ContactLinks } from './ContactLinks'
import { CreatureMenu } from './CreatureMenu'
import { Nav } from './Nav'
import { ThemeToggle } from './ThemeToggle'
import type { Theme } from '../types'

export function Header() {
  const [theme, setTheme] = useState<Theme>(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

  return (
    <header className="pt-16 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[42%] lg:flex-col lg:justify-between lg:py-12">
      <div>
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-4xl font-semibold tracking-tight text-fg lg:text-5xl">
            <a href="#" className="transition-colors hover:text-muted motion-reduce:transition-none">
              {profile.name}
            </a>
          </h1>
          <div className="fixed top-1.5 right-4 z-40 flex gap-2 md:right-10 lg:static">
            <CreatureMenu theme={theme} />
            <ThemeToggle theme={theme} onChange={setTheme} />
          </div>
        </div>
        <p className="mt-4 max-w-sm text-lg leading-snug text-muted">{profile.tagline}</p>
        <p className="mt-4 font-mono text-xs leading-relaxed text-subtle">
          {profile.education}
          <br />
          {profile.location}
        </p>
        <Nav />
      </div>
      <ContactLinks />
    </header>
  )
}
