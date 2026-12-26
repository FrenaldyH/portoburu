/**
 * Creature
 *
 * Canvas behind the page text on which the chosen creature follows the mouse (movement and
 * drawing: creatures.ts). It never blocks a click, because the canvas ignores the mouse.
 *
 * Runs only with a precise pointer (mouse or trackpad) and when the visitor has not asked their OS
 * for reduced motion. The animation loop stops completely a few seconds after the mouse does, and
 * the next mouse movement starts it again.
 *
 * Swatting the fly: a click within SWAT_DISTANCE of it removes it and shows "Bug fixed (n)". A link
 * under the fly still works. Clicks in a menu or the photo viewer do not count, because the fly is
 * hidden behind them. It returns after RETURN_DELAY, once the mouse moves.
 *
 * Props: kind, the creature to show. Changing it restarts the effect.
 *
 * Exports: Creature
 * Uses: creatures.ts
 */
import { useEffect, useRef, useState } from 'react'
import { type Bug, type Kind, type Point, draw, spawn, step } from '../creatures'

const IDLE_AFTER = 2500
const RETURN_DELAY = 5000
const SWAT_DISTANCE = 26
const MESSAGE_TIME = 1800

export function Creature({ kind }: { kind: Kind }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [fixed, setFixed] = useState<(Point & { count: number }) | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    const wanted = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches
    if (!canvas || !context || !wanted) return

    const mouse: Point = { x: 0, y: 0 }
    let bugs: Bug[] = []
    let movedAt = -Infinity
    let returnAt = 0
    let count = 0
    let last = 0
    let frame = 0
    let messageTimer = 0

    function tick(now: number) {
      const idle = now - movedAt > IDLE_AFTER
      const seconds = Math.max(0, Math.min(0.04, (now - last) / 1000))
      last = now
      if (bugs.length === 0 && !idle && now >= returnAt) bugs = spawn(kind, mouse, now)

      context!.clearRect(0, 0, window.innerWidth, window.innerHeight)
      for (const bug of bugs) {
        step(kind, bug, mouse, idle, now, seconds)
        draw(kind, context!, bug, now)
      }
      const settled = idle && bugs.every((bug) => bug.rest > 0.98)
      frame = settled ? 0 : requestAnimationFrame(tick)
    }

    function wake() {
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    function resize() {
      const ratio = window.devicePixelRatio || 1
      canvas!.width = window.innerWidth * ratio
      canvas!.height = window.innerHeight * ratio
      context!.setTransform(ratio, 0, 0, ratio, 0, 0)
      wake()
    }

    function move(event: PointerEvent) {
      if (event.pointerType === 'touch') return
      mouse.x = event.clientX
      mouse.y = event.clientY
      movedAt = performance.now()
      wake()
    }

    function swat(event: PointerEvent) {
      const fly = bugs[0]
      if (kind !== 'fly' || !fly) return
      if (event.target instanceof Element && event.target.closest('dialog, [popover]')) return
      if (Math.hypot(fly.x - event.clientX, fly.y - event.clientY) > SWAT_DISTANCE) return
      bugs = []
      returnAt = performance.now() + RETURN_DELAY
      count += 1
      setFixed({ x: fly.x, y: fly.y, count })
      window.clearTimeout(messageTimer)
      messageTimer = window.setTimeout(() => setFixed(null), MESSAGE_TIME)
      wake()
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', swat)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(messageTimer)
      setFixed(null)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', swat)
    }
  }, [kind])

  return (
    <div aria-hidden="true">
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 -z-10 size-full" />
      {fixed && (
        <p
          style={{ left: fixed.x, top: fixed.y }}
          className="pointer-events-none fixed z-40 -translate-x-1/2 -translate-y-[160%] rounded bg-fg px-3 py-1.5 font-mono text-xs whitespace-nowrap text-bg"
        >
          Bug fixed ({fixed.count})
        </p>
      )}
    </div>
  )
}
