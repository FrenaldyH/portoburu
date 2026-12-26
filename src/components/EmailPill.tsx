/**
 * EmailPill
 *
 * Contact pill for the email address. On mouse hover or keyboard focus a tooltip above it shows the
 * address. Clicking copies the address to the clipboard and the tooltip says "Copied" for two
 * seconds. Copying works for visitors without a mail app, for whom a mailto: link does nothing; if
 * the browser blocks the clipboard, it falls back to opening the mail app. Touch screens have no
 * hover, so a tap copies directly.
 *
 * The pill must keep its size on hover. An earlier version swapped the label for the address: the
 * wider pill wrapped to the next line, left the mouse, shrank back, and flickered in a loop. The
 * tooltip is absolutely positioned and ignores the mouse, so it cannot move anything.
 *
 * A visually hidden status line lets screen readers announce "Copied to clipboard".
 *
 * Exports: EmailPill({ email })
 * Uses: classes.ts (pillClass)
 */
import { useState } from 'react'
import { pillClass } from './classes'

export function EmailPill({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <span className="group/email relative inline-block">
      <button type="button" onClick={copy} aria-label={`Copy email address ${email}`} className={pillClass}>
        Email
      </button>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded border border-border bg-surface px-2 py-1 whitespace-nowrap text-fg group-hover/email:block group-has-focus-visible/email:block ${
          copied ? 'block' : 'hidden'
        }`}
      >
        {copied ? 'Copied' : email}
      </span>
      <span role="status" className="sr-only">
        {copied ? 'Copied to clipboard' : ''}
      </span>
    </span>
  )
}
