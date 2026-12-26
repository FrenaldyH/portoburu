/**
 * CvMenu
 *
 * "CV" contact pill that opens a small menu with one link per language (profile.cv).
 *
 * Built on the browser's Popover API: `popoverTarget` on the button names the element to open, and
 * the browser handles the rest (closing with Esc or a click outside, returning keyboard focus,
 * drawing above everything else). No React state is needed. index.css (.menu-above) places the menu
 * above the button.
 *
 * Exports: CvMenu
 * Uses: classes.ts (pillClass, menuClass, menuItemClass), data/profile
 */
import { profile } from '../data/profile'
import { menuClass, menuItemClass, pillClass } from './classes'

export function CvMenu() {
  return (
    <>
      <button type="button" popoverTarget="cv-menu" className={pillClass}>
        CV
      </button>
      <ul id="cv-menu" popover="auto" aria-label="CV language" className={`menu-above ${menuClass}`}>
        {profile.cv.map((file) => (
          <li key={file.url}>
            <a href={file.url} target="_blank" rel="noreferrer" className={menuItemClass}>
              {file.label} ↗
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}
