/**
 * CreatureMenu
 *
 * Round button beside the theme button that opens a small menu to choose which creature follows the
 * mouse, or none. Each theme has its own list (choices in creatures.ts) and its own saved choice.
 * Hidden on touch screens and for visitors who asked for reduced motion, because no creature runs
 * there. The menu uses the Popover API, like CvMenu.
 *
 * It also renders the Creature itself, through a portal into <body>: inside the sticky Header the
 * canvas could not sit behind the text of the whole page.
 *
 * Props: theme, the current theme.
 *
 * Exports: CreatureMenu
 * Uses: Creature, creatures.ts (choices), storage.ts, classes.ts
 */
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { type Choice, choices } from '../creatures'
import { readSetting, saveSetting } from '../storage'
import type { Theme } from '../types'
import { menuClass, menuItemClass, roundButtonClass } from './classes'
import { Creature } from './Creature'

function savedChoice(theme: Theme): Choice {
  const saved = readSetting(`creature-${theme}`)
  return (choices[theme].find((choice) => choice.kind === saved) ?? choices[theme][0]).kind
}

export function CreatureMenu({ theme }: { theme: Theme }) {
  const [picked, setPicked] = useState(() => ({ dark: savedChoice('dark'), light: savedChoice('light') }))
  const current = picked[theme]

  function pick(kind: Choice) {
    saveSetting(`creature-${theme}`, kind)
    setPicked({ ...picked, [theme]: kind })
  }

  return (
    <>
      <button
        type="button"
        popoverTarget="creature-menu"
        aria-label="Choose the cursor creature"
        title="Choose the cursor creature"
        className={`${roundButtonClass} hidden pointer-fine:motion-safe:grid`}
      >
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
          <path d="M10 6v9M10 6 8.5 3.5M10 6l1.5-2.5M10 9C8 4.5 3 4 3 7s2.5 4 7 3.5M10 9c2-4.5 7-5 7-2s-2.5 4-7 3.5M10 10.5c-3 0-5 1.5-4.5 3.5S9 15.5 10 13M10 10.5c3 0 5 1.5 4.5 3.5S11 15.5 10 13" />
        </svg>
      </button>
      <ul id="creature-menu" popover="auto" aria-label="Cursor creature" className={`menu-above ${menuClass}`}>
        {choices[theme].map((choice) => (
          <li key={choice.kind}>
            <button
              type="button"
              popoverTarget="creature-menu"
              popoverTargetAction="hide"
              aria-pressed={choice.kind === current}
              onClick={() => pick(choice.kind)}
              className={`${menuItemClass} w-full justify-between gap-4`}
            >
              {choice.label}
              <span aria-hidden="true">{choice.kind === current ? '✓' : ''}</span>
            </button>
          </li>
        ))}
      </ul>
      {current !== 'none' && createPortal(<Creature kind={current} />, document.body)}
    </>
  )
}
