import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * Premium magnetic cursor follower with glow ring.
 * Hidden on touch devices via CSS media query.
 */
export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [trailer, setTrailer] = useState({ x: -100, y: -100 })
  const [clicked, setClicked] = useState(false)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY })
    const onDown = () => setClicked(true)
    const onUp = () => setClicked(false)

    // Detect hovering over interactive elements
    const onOver = (e) => {
      if (e.target.closest('a, button, [role="button"], input, textarea')) {
        setHovered(true)
      } else {
        setHovered(false)
      }
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    window.addEventListener('mouseover', onOver)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('mouseover', onOver)
    }
  }, [])

  // Trailer with slight lag
  useEffect(() => {
    const id = setTimeout(() => setTrailer(pos), 60)
    return () => clearTimeout(id)
  }, [pos])

  return (
    <div className="custom-cursor pointer-events-none fixed inset-0 z-[9999]" aria-hidden="true">
      {/* Glow ring (slow follower) */}
      <motion.div
        animate={{ x: trailer.x - 20, y: trailer.y - 20, scale: hovered ? 1.8 : 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 22 }}
        className="absolute h-10 w-10 rounded-full border border-accent/40"
        style={{
          boxShadow: hovered ? '0 0 20px rgba(56,189,248,0.4)' : 'none',
        }}
      />
      {/* Dot (instant) */}
      <motion.div
        animate={{ x: pos.x - 4, y: pos.y - 4, scale: clicked ? 0.5 : 1 }}
        transition={{ type: 'spring', stiffness: 800, damping: 30 }}
        className="absolute h-2 w-2 rounded-full bg-accent"
      />
    </div>
  )
}
