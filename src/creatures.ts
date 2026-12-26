/**
 * Creatures
 *
 * The small animals that follow the mouse or a finger: fireflies in the dark theme, a fly or a butterfly in the
 * light theme. This file holds how they move and how they look, with no React and no libraries;
 * components/Creature.tsx runs the animation and components/CreatureMenu.tsx lets the visitor choose.
 *
 * Movement: each creature is pulled, like on a spring, towards a point that circles the mouse.
 *   pull    strength of the spring: higher follows faster
 *   drag    how quickly it slows down: higher is calmer
 *   orbit   how far from the mouse it circles, [smallest, largest] in pixels
 *   turn    how fast it circles
 *   count   how many there are; screens narrower than SMALL_SCREEN get 60% of it, rounded up
 * `rest` goes from 0 (flying) to 1 (still) while the mouse is idle and scales all movement, so they
 * settle down softly instead of freezing.
 *
 * Tuning knobs: `settings` above all, and GLOW, the brightness of the fireflies (0 to 1).
 *
 * Exports
 *   Kind, Choice      a creature; a creature or 'none'
 *   choices           what the menu offers for each theme; the first one is the default
 *   Bug, Point        one creature in flight; a position on the screen
 *   spawn, step, draw create the creatures near the mouse, move one, paint one
 */
import type { Theme } from './types'

export type Kind = 'firefly' | 'fly' | 'butterfly'
export type Choice = Kind | 'none'

export const choices: Record<Theme, { kind: Choice; label: string }[]> = {
  dark: [
    { kind: 'firefly', label: 'Fireflies' },
    { kind: 'none', label: 'None' },
  ],
  light: [
    { kind: 'fly', label: 'Fly (swat it)' },
    { kind: 'butterfly', label: 'Butterfly' },
    { kind: 'none', label: 'None' },
  ],
}

export interface Point {
  x: number
  y: number
}

export interface Bug extends Point {
  vx: number
  vy: number
  angle: number
  orbit: number
  pace: number
  phase: number
  heading: number
  rest: number
  jitter: Point
  nextJitter: number
  born: number
}

const settings = {
  firefly: { count: 5, pull: 3, drag: 2.8, orbit: [40, 170], turn: 0.5 },
  fly: { count: 1, pull: 9, drag: 4.5, orbit: [50, 80], turn: 0.9 },
  butterfly: { count: 1, pull: 1.6, drag: 2, orbit: [50, 80], turn: 0.9 },
}

const GLOW = 0.6
const FADE_IN = 800
const SMALL_SCREEN = 640

const between = (low: number, high: number) => low + Math.random() * (high - low)

export function spawn(kind: Kind, mouse: Point, now: number): Bug[] {
  const { count, orbit } = settings[kind]
  const amount = window.innerWidth < SMALL_SCREEN ? Math.ceil(count * 0.6) : count
  return Array.from({ length: amount }, () => ({
    x: mouse.x + between(-200, 200),
    y: mouse.y + between(-150, 150),
    vx: 0,
    vy: 0,
    angle: between(0, 2 * Math.PI),
    orbit: between(orbit[0], orbit[1]),
    pace: between(0.6, 1.4),
    phase: between(0, 2 * Math.PI),
    heading: 0,
    rest: 0,
    jitter: { x: 0, y: 0 },
    nextJitter: 0,
    born: now,
  }))
}

export function step(kind: Kind, bug: Bug, mouse: Point, idle: boolean, now: number, seconds: number) {
  const { pull, drag, turn } = settings[kind]
  bug.rest += ((idle ? 1 : 0) - bug.rest) * Math.min(1, seconds * 1.2)
  const go = 1 - bug.rest
  bug.angle += seconds * bug.pace * turn * go

  if (kind === 'fly' && now > bug.nextJitter) {
    bug.jitter = { x: between(-60, 60), y: between(-60, 60) }
    bug.nextJitter = now + between(120, 420)
  }

  const targetX = mouse.x + Math.cos(bug.angle) * bug.orbit + bug.jitter.x
  const targetY = mouse.y + Math.sin(bug.angle * 1.3) * bug.orbit * 0.7 + bug.jitter.y
  bug.vx += ((targetX - bug.x) * pull - bug.vx * drag) * seconds
  bug.vy += ((targetY - bug.y) * pull - bug.vy * drag) * seconds
  if (kind === 'butterfly') bug.vy += Math.sin(now / 110 + bug.phase) * 260 * seconds * go

  bug.x += bug.vx * seconds * go
  bug.y += bug.vy * seconds * go
  if (Math.hypot(bug.vx, bug.vy) > 12 && go > 0.2) bug.heading = Math.atan2(bug.vy, bug.vx)
}

function ellipse(c: CanvasRenderingContext2D, color: string, x: number, y: number, rx: number, ry = rx) {
  c.fillStyle = color
  c.beginPath()
  c.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI)
  c.fill()
}

function drawFirefly(c: CanvasRenderingContext2D, bug: Bug, now: number) {
  const pulse = 0.55 + 0.45 * Math.sin((now / 600) * bug.pace + bug.phase)
  const light = GLOW * pulse * (1 - bug.rest * 0.6)
  const radius = 22 * bug.pace + 8
  const glow = c.createRadialGradient(0, 0, 0, 0, 0, radius)
  glow.addColorStop(0, `rgba(255, 244, 170, ${light})`)
  glow.addColorStop(0.12, `rgba(235, 225, 90, ${light * 0.65})`)
  glow.addColorStop(1, 'rgba(190, 200, 40, 0)')
  c.fillStyle = glow
  c.fillRect(-radius, -radius, radius * 2, radius * 2)
}

function drawFly(c: CanvasRenderingContext2D, bug: Bug, now: number) {
  const wing = bug.rest > 0.8 ? 0.25 : 0.55 + 0.35 * Math.sin(now / 14)
  c.rotate(bug.heading + Math.PI / 2)

  c.strokeStyle = '#222'
  c.lineWidth = 0.8
  c.beginPath()
  for (const side of [-1, 1]) {
    for (const y of [-3, 0, 3]) {
      c.moveTo(0, y)
      c.lineTo(side * 6, y + (y || 1) * 0.9)
    }
  }
  c.stroke()

  for (const side of [-1, 1]) {
    c.save()
    c.rotate(side * wing)
    ellipse(c, 'rgba(120, 130, 145, 0.5)', side * 3, 5, 2.6, 6.5)
    c.restore()
  }
  ellipse(c, '#222', 0, 1, 3, 5)
  ellipse(c, '#222', 0, -5, 2.5)
  ellipse(c, '#8c2f24', -1.7, -5.8, 1.2)
  ellipse(c, '#8c2f24', 1.7, -5.8, 1.2)
}

function drawButterfly(c: CanvasRenderingContext2D, bug: Bug, now: number) {
  const open = 0.25 + 0.75 * Math.abs(Math.sin(now / (bug.rest > 0.8 ? 900 : 90) + bug.phase))
  c.rotate(Math.max(-0.5, Math.min(0.5, bug.vx / 300)) * (1 - bug.rest))

  c.strokeStyle = '#3a2418'
  c.lineWidth = 1.4
  for (const side of [-1, 1]) {
    c.save()
    c.scale(side * open, 1)
    c.fillStyle = '#e07b39'
    c.beginPath()
    c.moveTo(0, -1)
    c.bezierCurveTo(5, -15, 19, -14, 16, -3)
    c.bezierCurveTo(14, 2, 6, 2, 0, 1)
    c.bezierCurveTo(7, 1, 14, 5, 10, 11)
    c.bezierCurveTo(6, 15, 1, 8, 0, 3)
    c.fill()
    c.stroke()
    ellipse(c, '#fff3e2', 12.5, -7, 1.5)
    c.restore()
  }
  ellipse(c, '#3a2418', 0, 1, 1.4, 7)
}

const painters = { firefly: drawFirefly, fly: drawFly, butterfly: drawButterfly }

export function draw(kind: Kind, c: CanvasRenderingContext2D, bug: Bug, now: number) {
  c.save()
  c.globalAlpha = Math.max(0, Math.min(1, (now - bug.born) / FADE_IN))
  c.translate(bug.x, bug.y)
  painters[kind](c, bug, now)
  c.restore()
}
