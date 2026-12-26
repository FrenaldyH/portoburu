/**
 * ContactFab
 *
 * Floating contact button for phones and tablets (hidden from the lg breakpoint up, where the
 * contact pills in the left column never leave the screen). It opens a menu with the CVs, email, and
 * social links, in the same order as ContactLinks. It carries a text label because no single icon
 * says all of that: a speech bubble was tried first and read as "chat".
 *
 * It pops in only after the contact pills (#contact, in ContactLinks) have scrolled off the top, so
 * the same links are never on screen twice. While hidden it is `inert`, so the keyboard skips it.
 * The menu uses the Popover API, like CvMenu. index.css places it above the button (.menu-corner),
 * lets it grow out of the button, and turns the profile card icon into a cross while it is open (.fab).
 *
 * Exports: ContactFab
 * Uses: useScrolledPast, classes.ts (menuClass, menuItemClass), data/profile
 */
import { profile } from '../data/profile'
import { useScrolledPast } from '../hooks/useScrolledPast'
import { menuClass, menuItemClass } from './classes'

const links = [
  ...profile.cv.map((file) => ({ label: `CV (${file.label}) ↗`, url: file.url })),
  { label: 'Email', url: `mailto:${profile.email}` },
  ...profile.socials.map((social) => ({ label: `${social.label} ↗`, url: social.url })),
]

export function ContactFab() {
  const visible = useScrolledPast('contact')

  return (
    <div className="lg:hidden">
      <button
        type="button"
        popoverTarget="contact-menu"
        inert={!visible}
        className={`fab fixed right-4 bottom-4 z-30 flex h-12 items-center gap-2 rounded-full bg-fg pr-5 pl-4 font-mono text-xs text-bg active:scale-90 ${
          visible ? '' : 'scale-0 opacity-0'
        }`}
      >
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-5" aria-hidden="true">
          <path className="fab-card" d="M2.5 4.5h15v11h-15zM7 10.2a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2M4.8 13c.3-1.1 1.1-1.6 2.2-1.6s1.9.5 2.2 1.6M12 8.5h3M12 11.5h3" strokeLinecap="round" strokeLinejoin="round" />
          <path className="fab-cross" d="M5 5l10 10M15 5 5 15" strokeLinecap="round" />
        </svg>
        CV & links
      </button>
      <ul id="contact-menu" popover="auto" aria-label="Contact" className={`menu-corner ${menuClass}`}>
        {links.map((link) => (
          <li key={link.url}>
            <a
              href={link.url}
              target={link.url.startsWith('mailto:') ? undefined : '_blank'}
              rel="noreferrer"
              className={menuItemClass}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
