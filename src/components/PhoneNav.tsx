/**
 * PhoneNav
 *
 * Bar at the top of the screen on phones and tablets (from the lg breakpoint up, Nav does this
 * job). It shows the name of the section in view and a line that grows with the reading progress;
 * tapping the name opens a menu to jump to another section.
 *
 * The theme and creature buttons (in Header) lie on the right end of the bar.
 *
 * It slides in as soon as the page is scrolled (SHOW_AFTER_PX), so text never passes behind the bare
 * buttons. While hidden it is `inert`, so the keyboard skips it. The progress line is moved by writing its transform
 * directly, so scrolling does not re-render React.
 *
 * Exports: PhoneNav
 * Uses: useActiveSection, sections.ts (navItems, navIds), classes.ts
 */
import { useEffect, useRef, useState } from 'react'
import { useActiveSection } from '../hooks/useActiveSection'
import { navIds, navItems } from '../sections'
import { menuClass, menuItemClass } from './classes'

const SHOW_AFTER_PX = 24

export function PhoneNav() {
  const active = useActiveSection(navIds)
  const [visible, setVisible] = useState(false)
  const lineRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    function update() {
      const distance = document.documentElement.scrollHeight - window.innerHeight
      const progress = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0
      if (lineRef.current) lineRef.current.style.transform = `scaleX(${progress})`
      setVisible(window.scrollY > SHOW_AFTER_PX)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <nav aria-label="Sections" className="lg:hidden">
      <div
        inert={!visible}
        className={`fixed inset-x-0 top-0 z-30 border-b border-border bg-bg transition-transform duration-300 motion-reduce:transition-none ${
          visible ? '' : '-translate-y-full'
        }`}
      >
        <button
          type="button"
          popoverTarget="section-menu"
          className="flex h-14 w-full items-center gap-2 px-6 font-mono text-xs tracking-widest text-fg uppercase md:px-12"
        >
          {navItems.find((item) => item.id === active)?.title}
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-3" aria-hidden="true">
            <path d="M2.5 4.5 6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span ref={lineRef} aria-hidden="true" className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-fg" />
      </div>
      <ul id="section-menu" popover="auto" aria-label="Jump to section" className={`menu-top ${menuClass}`}>
        {navItems.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={item.id === active ? 'location' : undefined}
              onClick={(event) => event.currentTarget.closest<HTMLElement>('[popover]')?.hidePopover()}
              className={`${menuItemClass} aria-[current]:bg-border`}
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
