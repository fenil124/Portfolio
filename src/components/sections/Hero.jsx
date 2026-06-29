import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const ROLES = ['Frontend Developer', 'React Developer', 'UI Builder', 'Web Creator']

function Typewriter({ words }) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[index]
    let timeout

    if (!deleting && text.length < word.length) {
      timeout = setTimeout(() => setText(word.slice(0, text.length + 1)), 75)
    } else if (!deleting && text.length === word.length) {
      timeout = setTimeout(() => setDeleting(true), 2200)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(text.slice(0, -1)), 40)
    } else {
      setDeleting(false)
      setIndex((prev) => (prev + 1) % words.length)
    }

    return () => clearTimeout(timeout)
  }, [deleting, index, text, words])

  return (
    <>
      <span className="text-zinc-100">{text}</span>
      <span className="ml-1 inline-block h-5 w-2 animate-pulse bg-blue-400" />
    </>
  )
}

const CODE = [
  { n: 1, parts: [{ t: 'c', v: '// Fenil Suhagiya — developer.js' }] },
  { n: 2, parts: [] },
  { n: 3, parts: [{ t: 'k', v: 'const' }, { t: '_', v: ' developer = ' }, { t: 'p', v: '{' }] },
  { n: 4, parts: [{ t: '_', v: '  ' }, { t: 's', v: 'name' }, { t: '_', v: ':   ' }, { t: 'v', v: '"Fenil Suhagiya"' }, { t: '_', v: ',' }] },
  { n: 5, parts: [{ t: '_', v: '  ' }, { t: 's', v: 'role' }, { t: '_', v: ':   ' }, { t: 'v', v: '"Frontend Dev"' }, { t: '_', v: ',' }] },
  { n: 6, parts: [{ t: '_', v: '  ' }, { t: 's', v: 'skills' }, { t: '_', v: ': ' }, { t: 'v', v: '["React", "Tailwind", "CSS"]' }, { t: '_', v: ',' }] },
  { n: 7, parts: [{ t: '_', v: '  ' }, { t: 's', v: 'status' }, { t: '_', v: ': ' }, { t: 'v', v: '"Open to work ✓"' }] },
  { n: 8, parts: [{ t: 'p', v: '}' }] },
]

function Line({ parts }) {
  return (
    <div className="flex flex-wrap items-center gap-1 text-sm text-zinc-300">
      {parts.map((part, index) => {
        if (!part.v) return null
        const className = part.t === 'c' ? 'text-zinc-500' : part.t === 'k' ? 'text-sky-400' : part.t === 'v' ? 'text-emerald-400' : part.t === 's' ? 'text-zinc-100' : 'text-zinc-300'
        return (
          <span key={`${part.v}-${index}`} className={className}>
            {part.v}
          </span>
        )
      })}
    </div>
  )
}

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-[#0d0d0d] pt-28 sm:pt-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(79,126,255,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(52,211,153,0.12),transparent_30%)]" />
      <div className="mx-auto grid max-w-6xl gap-16 px-6 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-28">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-400">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
            Available for work · Based in Surat, India
          </div>

          <h1 className="text-5xl font-semibold leading-[0.95] tracking-tight text-zinc-100 sm:text-6xl lg:text-7xl">
            Building<br />
            <span className="text-blue-400">clean</span> web<br />
            experiences.
          </h1>

          <div className="mt-6 flex items-center gap-2 text-lg text-zinc-300 sm:text-xl">
            <span className="text-blue-400">&gt;_</span>
            <Typewriter words={ROLES} />
          </div>

          <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">
            I’m Fenil — a passionate frontend developer who loves building responsive, accessible interfaces with React, Tailwind CSS, and modern tooling.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="rounded-full bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-500">
              View Projects →
            </a>
            <a href="mailto:fenilsuhagiya74@gmail.com" className="rounded-full border border-white/10 bg-white/5 px-5 py-3 font-medium text-zinc-300 transition hover:border-white/20 hover:text-white">
              Get in Touch
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-zinc-400">
            <a href="https://github.com/fenil124" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 p-2.5 transition hover:text-white">
              <img src="https://cdn.simpleicons.org/github/ffffff" alt="" className="h-4 w-4 object-contain" />
            </a>
            <a href="https://linkedin.com/in/fenil-suhagiya" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 p-2.5 transition hover:text-white">
              <img src="https://img.icons8.com/external-tal-revivo-color-tal-revivo/24/external-linkedin-in-logo-used-for-professional-networking-logo-color-tal-revivo.png" alt="" className="h-4 w-4 object-contain" />
            </a>
            <a href="mailto:fenilsuhagiya74@gmail.com" className="rounded-full border border-white/10 bg-white/5 p-2.5 transition hover:text-white">
              <img src="https://img.icons8.com/fluency/48/gmail-new.png" alt="" className="h-4 w-4 object-contain" />
            </a>
            <span className="h-5 w-px bg-white/10" />
            <span>Find me on</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.7 }} className="relative z-10 flex flex-col gap-6">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/80 shadow-2xl shadow-black/40">
            <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span className="ml-3 text-sm text-zinc-400">developer.js</span>
            </div>
            <div className="space-y-2 p-5 font-mono text-sm sm:p-6">
              {CODE.map((row, index) => (
                <motion.div key={row.n} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + index * 0.07, duration: 0.35 }}>
                  <div className="flex items-start gap-3">
                    <span className="min-w-[1.5rem] text-right text-zinc-600">{row.n}</span>
                    <Line parts={row.parts} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-blue-500/20 bg-blue-500/10 p-4 text-sm text-zinc-300">
            <div className="rounded-full border border-blue-400/30 bg-blue-500/20 p-2 text-blue-400">
              <img src="https://img.icons8.com/fluency/48/phone.png" alt="" className="h-5 w-5 object-contain" />
            </div>
            <div>
              <p className="font-semibold text-zinc-100">fenilsuhagiya74@gmail.com</p>
              <p className="mt-1 text-zinc-400">Open to internships & entry-level roles</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
