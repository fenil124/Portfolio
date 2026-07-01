import { useState, useEffect, useRef } from 'react'

/**
 * Returns the id of the section currently most visible in the viewport.
 * Used by Navbar to highlight the active link.
 */
export function useActiveSection(sectionIds, options = {}) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? '')
  const observerRef = useRef(null)

  useEffect(() => {
    const { rootMargin = '-40% 0px -50% 0px', threshold = 0 } = options

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    observerRef.current = new IntersectionObserver(handleIntersect, {
      rootMargin,
      threshold,
    })

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observerRef.current.observe(el)
    })

    return () => {
      observerRef.current?.disconnect()
    }
  }, [sectionIds, options])

  return activeSection
}
