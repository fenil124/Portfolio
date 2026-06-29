import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const CONTACTS = [
  { type: 'Email', val: 'fenilsuhagiya74@gmail.com', href: 'mailto:fenilsuhagiya74@gmail.com', color: '#4F7EFF', icon: 'https://img.icons8.com/fluency/48/gmail-new.png' },
  { type: 'GitHub', val: 'github.com/fenil124', href: 'https://github.com/fenil124', color: '#e6e6e6', icon: 'https://cdn.simpleicons.org/github/e6e6e6' },
  { type: 'LinkedIn', val: 'Fenil Suhagiya', href: 'https://linkedin.com/in/fenil-suhagiya', color: '#0A66C2', icon: 'https://img.icons8.com/external-tal-revivo-color-tal-revivo/24/external-linkedin-in-logo-used-for-professional-networking-logo-color-tal-revivo.png' },
]

export default function Contact() {
  const headingRef = useRef(null)
  const isHeadingVisible = useInView(headingRef, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:px-10">
        <motion.div ref={headingRef} initial={{ opacity: 0, x: -20 }} animate={isHeadingVisible ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
          <p className="mb-4 text-sm font-mono uppercase tracking-[0.25em] text-zinc-500">Get In Touch</p>
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
            Let&apos;s work <span className="text-blue-400">together.</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-400">
            I’m actively looking for my first frontend role — internships or entry-level positions. Have a project or opportunity? Let&apos;s talk.
          </p>
          <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            Available · Surat, Gujarat, India
          </div>
        </motion.div>

        <div className="flex flex-col gap-4">
          {CONTACTS.map((contact, index) => (
            <motion.a
              key={contact.type}
              href={contact.href}
              target={contact.type !== 'Email' ? '_blank' : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-zinc-950/70 p-4 shadow-lg shadow-black/20 transition hover:border-white/20 hover:bg-zinc-900"
            >
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3" style={{ color: contact.color }}>
                <img src={contact.icon} alt="" className="h-5 w-5 object-contain" />
              </div>
              <div className="flex-1">
                <p className="text-sm uppercase tracking-[0.24em] text-zinc-500">{contact.type}</p>
                <p className="mt-1 text-base font-medium text-zinc-100">{contact.val}</p>
              </div>
              <span className="text-lg text-zinc-400">→</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
