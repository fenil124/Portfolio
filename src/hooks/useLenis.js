import { useEffect, useRef } from 'react'

/**
 * Initialises Lenis smooth scroll and syncs it with requestAnimationFrame.
 * Falls back gracefully if Lenis is not installed.
 */
export function useLenis() {
  const lenisRef = useRef(null)

  useEffect(() => {
    let lenis

    async function init() {
      try {
        const { default: Lenis } = await import('lenis')
        lenis = new Lenis({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 0.8,
        })

        lenisRef.current = lenis

        function raf(time) {
          lenis.raf(time)
          requestAnimationFrame(raf)
        }
        requestAnimationFrame(raf)
      } catch {
        // Lenis not available — native scroll is fine
      }
    }

    init()

    return () => {
      lenis?.destroy()
    }
  }, [])

  return lenisRef
}
