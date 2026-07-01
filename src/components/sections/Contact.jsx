import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Send, Github, Linkedin, Mail, Loader2, CheckCircle } from 'lucide-react'
import { personal } from '../../data/portfolioData'
import SectionHeader from '../ui/SectionHeader'
import AnimatedButton from '../ui/AnimatedButton'
import { fadeInLeft, fadeInRight, staggerContainer } from '../../utils/animations'

// ─── EmailJS configuration (uncomment and fill to activate) ──────────────────
// import emailjs from '@emailjs/browser'
// const EMAILJS_SERVICE  = 'YOUR_SERVICE_ID'
// const EMAILJS_TEMPLATE = 'YOUR_TEMPLATE_ID'
// const EMAILJS_PUBLIC   = 'YOUR_PUBLIC_KEY'
// ─────────────────────────────────────────────────────────────────────────────

const contactInfo = [
  {
    label: 'Email',
    value: personal.email,
    href: `mailto:${personal.email}`,
    Icon: Mail,
    color: '#38BDF8',
    external: false,
  },
  {
    label: 'GitHub',
    value: 'github.com/fenil124',
    href: personal.github,
    Icon: Github,
    color: '#e6e6e6',
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'fenil-suhagiya',
    href: personal.linkedin,
    Icon: Linkedin,
    color: '#0A66C2',
    external: true,
  },
]

const STATUS = { idle: 'idle', loading: 'loading', success: 'success', error: 'error' }

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState(STATUS.idle)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus(STATUS.loading)

    // ── EmailJS send (uncomment when configured) ──────────────────
    // try {
    //   await emailjs.send(EMAILJS_SERVICE, EMAILJS_TEMPLATE, form, EMAILJS_PUBLIC)
    //   setStatus(STATUS.success)
    //   setForm({ name: '', email: '', message: '' })
    // } catch {
    //   setStatus(STATUS.error)
    // }
    // ─────────────────────────────────────────────────────────────

    // Simulated delay (remove once EmailJS is configured)
    await new Promise((r) => setTimeout(r, 1200))
    setStatus(STATUS.success)
    setTimeout(() => setStatus(STATUS.idle), 4000)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="section-pad relative" aria-label="Contact">
      {/* Background blobs */}
      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full opacity-8" style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.3) 0%, transparent 70%)', filter: 'blur(80px)' }} />

      <div className="container-max">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">

          {/* ── LEFT: Header + contact info ──────────────────── */}
          <motion.div
            variants={staggerContainer(0.12, 0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <SectionHeader
              label="Get In Touch"
              title="Let's Work Together"
              subtitle="I'm actively looking for my first frontend role — internships or entry-level positions. Have a project or opportunity? I'd love to hear from you."
            />

            {/* Availability badge */}
            <motion.div
              variants={fadeInLeft}
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-emerald-400/25 bg-emerald-400/8 px-4 py-2.5"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className="text-sm text-emerald-300 font-medium">Available · Surat, Gujarat, India</span>
            </motion.div>

            {/* Contact cards */}
            <div className="mt-8 flex flex-col gap-3">
              {contactInfo.map(({ label, value, href, Icon, color, external }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  variants={fadeInLeft}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-4 rounded-2xl glass p-4 shadow-card transition-all duration-300 hover:border-white/20 hover:shadow-glass-hover"
                  aria-label={`Contact via ${label}`}
                >
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10"
                    style={{ backgroundColor: `${color}18`, color }}
                  >
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs uppercase tracking-widest text-muted">{label}</p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-white">{value}</p>
                  </div>
                  <span className="text-muted text-lg">→</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT: Contact form ──────────────────────────── */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <div className="overflow-hidden rounded-3xl glass-strong p-7 shadow-card sm:p-9">
              <h3 className="text-xl font-bold text-white">Send a Message</h3>
              <p className="mt-1 text-sm text-muted">I'll get back to you within 24 hours.</p>

              {status === STATUS.success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-8 flex flex-col items-center gap-4 py-10 text-center"
                >
                  <CheckCircle size={48} className="text-emerald-400" />
                  <h4 className="text-lg font-semibold text-white">Message Sent!</h4>
                  <p className="text-sm text-muted">Thanks for reaching out. I'll reply soon.</p>
                </motion.div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-5"
                  aria-label="Contact form"
                  noValidate
                >
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-muted">
                      Your Name <span className="text-accent">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-all duration-300 focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-muted">
                      Email Address <span className="text-accent">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-all duration-300 focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="mb-2 block text-sm font-medium text-muted">
                      Message <span className="text-accent">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell me about the opportunity or project..."
                      value={form.message}
                      onChange={handleChange}
                      className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-all duration-300 focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
                    />
                  </div>

                  {/* Submit */}
                  <AnimatedButton
                    type="submit"
                    variant="primary"
                    disabled={status === STATUS.loading}
                    className="w-full justify-center gap-2"
                  >
                    {status === STATUS.loading ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </AnimatedButton>

                  {status === STATUS.error && (
                    <p className="text-center text-sm text-rose-400">
                      Something went wrong. Please email me directly.
                    </p>
                  )}
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
