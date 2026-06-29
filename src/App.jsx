import { useEffect, useState } from 'react'
import Navbar from './components/sections/Navbar'
import Hero from './components/sections/Hero'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'
import Footer from './components/sections/Footer'

export default function App() {
  const [mouse, setMouse] = useState({ x: -99, y: -99 })

  useEffect(() => {
    const onMouseMove = (event) => setMouse({ x: event.clientX, y: event.clientY })
    window.addEventListener('mousemove', onMouseMove)
    return () => window.removeEventListener('mousemove', onMouseMove)
  }, [])

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-zinc-100">
      <div className="pointer-events-none fixed z-[9999] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500 opacity-70 transition-[left,top] duration-75" style={{ left: mouse.x, top: mouse.y }} />
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
}
