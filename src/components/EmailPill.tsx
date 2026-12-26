/**
 * EmailPill
 *
 * "Email" contact pill that opens a small menu: the address, "Copy address", and "Open mail app".
 * Both actions are spelled out because people expect different things from an email button, and a
 * mailto: link does nothing for visitors without a mail app. The address itself is plain text, so
 * it can also be selected by hand if the browser blocks the clipboard.
 *
 * After copying, the button says "Copied" for two seconds and the menu stays open so the visitor
 * sees it. A visually hidden status line lets screen readers announce it.
 * The menu uses the Popover API, like CvMenu.
 *
 * Exports: EmailPill({ email })
 * Uses: classes.ts (pillClass, menuClass, menuItemClass)
 */
import { useState } from 'react'
import { menuClass, menuItemClass, pillClass } from './classes'

export function EmailPill({ email }: { email: string }) {
  const [label, setLabel] = useState('Copy address')

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setLabel('Copied ✓')
    } catch {
      setLabel('Copy failed')
    }
    setTimeout(() => setLabel('Copy address'), 2000)
  }

  return (
    <>
      <button type="button" popoverTarget="email-menu" className={pillClass}>
        Email
      </button>
      <div id="email-menu" popover="auto" role="group" aria-label="Email" className={`menu-above ${menuClass}`}>
        <p className="border-b border-border px-3 py-2.5 text-muted select-all">{email}</p>
        <button type="button" onClick={copy} className={`${menuItemClass} w-full`}>
          {label}
        </button>
        <a href={`mailto:${email}`} className={menuItemClass}>
          Open mail app ↗
        </a>
        <span role="status" className="sr-only">
          {label === 'Copy address' ? '' : label}
        </span>
      </div>
    </>
  )
}
