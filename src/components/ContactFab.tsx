/**
 * ContactFab
 *
 * Floating contact button for phones and tablets (hidden from the lg breakpoint up, where the
 * contact pills in the left column never leave the screen). It opens a menu with the social links,
 * email, and CVs.
 *
 * It appears only after the contact pills (#contact, in ContactLinks) have scrolled off the top, so
 * the same links are never on screen twice. The observer's area is extended far below the screen:
 * "not intersecting" then always means "above the screen", even after a jump to an #anchor.
 * The menu uses the Popover API, like CvMenu; index.css (.menu-corner) places it above the button.
 *
 * Exports: ContactFab
 * Uses: classes.ts (menuClass, menuItemClass), data/profile
 */
import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { menuClass, menuItemClass } from './classes'

const links = [
  ...profile.socials.map((social) => ({ ...social, label: `${social.label} ↗` })),
  ...profile.cv.map((file) => ({ ...file, label: `CV (${file.label}) ↗` })),
]

export function ContactFab() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const pills = document.getElementById('contact')
    if (!pills) return
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), {
      rootMargin: '0px 0px 100000px 0px',
    })
    observer.observe(pills)
    return () => observer.disconnect()
  }, [])

  if (!visible) return null

  return (
    <div className="lg:hidden">
      <button
        type="button"
        popoverTarget="contact-menu"
        aria-label="Contact links"
        className="fixed right-4 bottom-4 z-30 grid size-12 place-items-center rounded-full bg-fg text-bg"
      >
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-5" aria-hidden="true">
          <path d="M3 4h14v10H9l-4 3v-3H3z" strokeLinejoin="round" />
        </svg>
      </button>
      <ul id="contact-menu" popover="auto" aria-label="Contact" className={`menu-corner ${menuClass}`}>
        {links.map((link) => (
          <li key={link.url}>
            <a href={link.url} target="_blank" rel="noreferrer" className={menuItemClass}>
              {link.label}
            </a>
          </li>
        ))}
        <li>
          <a href={`mailto:${profile.email}`} className={menuItemClass}>
            Email
          </a>
        </li>
      </ul>
    </div>
  )
}
