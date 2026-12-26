/**
 * ContactFab
 *
 * Floating contact button for phones and tablets (hidden from the lg breakpoint up, where the
 * contact pills in the left column never leave the screen). It opens a menu with the social links,
 * email, and CVs.
 *
 * It pops in only after the contact pills (#contact, in ContactLinks) have scrolled off the top, so
 * the same links are never on screen twice. While hidden it is `inert`, so the keyboard skips it.
 * The menu uses the Popover API, like CvMenu. index.css places it above the button (.menu-corner),
 * lets it grow out of the button, and turns the speech bubble into a cross while it is open (.fab).
 *
 * Exports: ContactFab
 * Uses: useScrolledPast, classes.ts (menuClass, menuItemClass), data/profile
 */
import { profile } from '../data/profile'
import { useScrolledPast } from '../hooks/useScrolledPast'
import { menuClass, menuItemClass } from './classes'

const links = [
  ...profile.socials.map((social) => ({ ...social, label: `${social.label} ↗` })),
  ...profile.cv.map((file) => ({ ...file, label: `CV (${file.label}) ↗` })),
]

export function ContactFab() {
  const visible = useScrolledPast('contact')

  return (
    <div className="lg:hidden">
      <button
        type="button"
        popoverTarget="contact-menu"
        aria-label="Contact links"
        inert={!visible}
        className={`fab fixed right-4 bottom-4 z-30 grid size-12 place-items-center rounded-full bg-fg text-bg active:scale-90 ${
          visible ? '' : 'scale-0 opacity-0'
        }`}
      >
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-5" aria-hidden="true">
          <path className="fab-bubble" d="M3 4h14v10H9l-4 3v-3H3z" strokeLinejoin="round" />
          <path className="fab-cross" d="M5 5l10 10M15 5 5 15" strokeLinecap="round" />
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
