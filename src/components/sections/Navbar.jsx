import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const links = [
  { label: 'Skills', href: '#skills', num: '01' },
  { label: 'Projects', href: '#projects', num: '02' },
  { label: 'Contact', href: '#contact', num: '03' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          scrolled ? 'border-white/10 bg-[#0d0d0d]/90 backdrop-blur-xl' : 'border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8 lg:px-10">
          <a href="#hero" className="flex items-center gap-2 text-sm font-semibold tracking-[0.25em] text-zinc-100 uppercase" onClick={() => setOpen(false)}>
            Fenil Suhagiya
            <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((link, index) => (
              <motion.li
                key={link.label}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.35 }}
              >
                <a href={link.href} className="text-sm text-zinc-400 transition hover:text-white">
                  {link.label}
                </a>
              </motion.li>
            ))}
          </ul>

          <motion.a
            href="#contact"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="hidden rounded-full border border-blue-500/40 bg-blue-600/90 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500 md:inline-flex"
          >
            Hire Me
          </motion.a>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-100 md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-1.5">
              <span className={`h-0.5 w-4 rounded-full bg-current transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`h-0.5 w-4 rounded-full bg-current transition ${open ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-4 rounded-full bg-current transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
            </div>
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-16 z-40 bg-[#0d0d0d] px-6 py-8 md:hidden"
          >
            <ul className="flex flex-col gap-6">
              {links.map((link, index) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.07 + 0.08 }}
                >
                  <a href={link.href} className="flex items-center gap-3 text-lg text-zinc-200" onClick={() => setOpen(false)}>
                    <span className="text-sm text-blue-400">{link.num}.</span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.28 }}>
                <a href="#contact" className="inline-flex rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white" onClick={() => setOpen(false)}>
                  Hire Me
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
