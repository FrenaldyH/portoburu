/**
 * CvPanel
 *
 * A joke on cookie banners: "This site has no cookies. It does have a CV." It appears once the
 * visitor has scrolled a little, does not block the page, and never returns after it was closed or
 * a CV was opened (remembered through storage.ts, which is localStorage and not a cookie, so the
 * text stays true).
 * Large screens only: on phones it would cover the text, and ContactFab offers the CV there.
 * It sits bottom right because the contact pills are at the bottom left.
 *
 * Exports: CvPanel
 * Uses: classes.ts (pillClass), storage.ts, data/profile
 */
import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { readSetting, saveSetting } from '../storage'
import { pillClass } from './classes'

const SHOW_AFTER_PX = 300

export function CvPanel() {
  const [state, setState] = useState<'waiting' | 'open' | 'closed'>(() =>
    readSetting('cv-panel') === 'closed' ? 'closed' : 'waiting',
  )

  useEffect(() => {
    if (state !== 'waiting') return
    function check() {
      if (window.scrollY > SHOW_AFTER_PX) setState('open')
    }
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [state])

  function close() {
    saveSetting('cv-panel', 'closed')
    setState('closed')
  }

  if (state !== 'open') return null

  return (
    <aside
      aria-label="CV"
      className="fixed right-6 bottom-6 z-30 hidden w-80 rounded-lg border border-border bg-surface p-4 text-sm lg:block"
    >
      <p className="text-fg">This site has no cookies.</p>
      <p className="text-muted">It does have a CV.</p>
      <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs">
        {profile.cv.map((file) => (
          <a key={file.url} href={file.url} target="_blank" rel="noreferrer" onClick={close} className={pillClass}>
            {file.label} ↗
          </a>
        ))}
        <button type="button" onClick={close} className="px-2 py-1.5 text-muted hover:text-fg">
          Close
        </button>
      </div>
    </aside>
  )
}
