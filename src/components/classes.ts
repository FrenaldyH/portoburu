/**
 * Shared class names
 *
 * Tailwind class strings used by more than one component, kept in one place so the same kind
 * of element always looks the same.
 *
 * Exports
 *   pillClass          outlined contact pill (GitHub, LinkedIn, Email, ...): thin gray border and
 *                      white text; border and background light up on hover
 *   tagClass           small rounded label for skills and tech stacks; brightens on hover
 *   groupHeadingClass  section heading (ABOUT, PROJECTS, ...)
 *   roundButtonClass   round 44px icon button (theme, creature); add `grid` to show it.
 *                      Solid background, because on phones the page scrolls behind it
 *   menuClass          box of a popup menu (CvMenu, EmailPill, CreatureMenu, ContactFab, PhoneNav); its position comes from index.css
 *   menuItemClass      one link in such a menu, at least 44px tall so it is easy to tap
 */
export const pillClass =
  'inline-block rounded-full border border-border px-3 py-1.5 text-fg transition-colors hover:border-fg hover:bg-surface motion-reduce:transition-none'

export const tagClass =
  'rounded-full border border-border px-2 py-0.5 font-mono text-[11px] text-muted transition-colors hover:border-subtle hover:text-fg motion-reduce:transition-none'

export const groupHeadingClass =
  'py-4 font-mono text-xs tracking-widest text-fg uppercase'

export const roundButtonClass =
  'size-11 shrink-0 place-items-center rounded-full border border-border bg-bg text-muted transition-colors hover:border-fg hover:text-fg motion-reduce:transition-none'

export const menuClass = 'rounded-lg border border-border bg-surface p-1 font-mono text-xs text-fg'

export const menuItemClass = 'flex min-h-11 items-center rounded px-3 pr-6 hover:bg-border'
