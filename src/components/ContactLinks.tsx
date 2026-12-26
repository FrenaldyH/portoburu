/**
 * ContactLinks
 *
 * Contact pills at the bottom of the left column: the CV menu first (what recruiters look for),
 * then every entry of profile.socials in order, then the Email pill. External links open in a new tab. To add or reorder links, edit
 * `socials` in src/data/profile.ts. ContactFab watches the id "contact" to know when this list has
 * scrolled out of view.
 *
 * Exports: ContactLinks
 * Uses: EmailPill, CvMenu, classes.ts (pillClass), data/profile
 */
import { profile } from '../data/profile'
import { pillClass } from './classes'
import { CvMenu } from './CvMenu'
import { EmailPill } from './EmailPill'

export function ContactLinks() {
  return (
    <ul id="contact" aria-label="Contact" className="mt-8 flex flex-wrap gap-2 font-mono text-xs">
      <li>
        <CvMenu />
      </li>
      {profile.socials.map((social) => (
        <li key={social.url}>
          <a href={social.url} target="_blank" rel="noreferrer" className={pillClass}>
            {social.label} ↗
          </a>
        </li>
      ))}
      <li>
        <EmailPill email={profile.email} />
      </li>
    </ul>
  )
}
