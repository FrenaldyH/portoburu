/**
 * useScrolledPast
 *
 * True once the element with the given id has scrolled off the top of the screen. The watched area
 * is extended far below the screen: "not intersecting" then always means "above the screen", even
 * after a jump to an #anchor.
 *
 * Exports: useScrolledPast(id): boolean
 */
import { useEffect, useState } from 'react'

export function useScrolledPast(id: string): boolean {
  const [past, setPast] = useState(false)

  useEffect(() => {
    const element = document.getElementById(id)
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setPast(!entry.isIntersecting), {
      rootMargin: '0px 0px 100000px 0px',
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [id])

  return past
}
