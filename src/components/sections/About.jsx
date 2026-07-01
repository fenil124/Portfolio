import { motion } from 'framer-motion'
import { Code2, Rocket, Briefcase, MapPin } from 'lucide-react'
import { personal, stats } from '../../data/portfolioData'
import SectionHeader from '../ui/SectionHeader'
import { fadeInLeft, fadeInRight, staggerContainer, fadeInUp } from '../../utils/animations'

const highlights = [
  { icon: Code2,    text: 'React & Modern JavaScript' },
  { icon: Rocket,   text: 'Open to Internships' },
  { icon: Briefcase, text: 'Entry-Level Ready' },
  { icon: MapPin,   text: 'Surat, Gujarat, India' },
]

export default function About() {
  return (
    <section id="about" className="section-pad relative overflow-hidden" aria-label="About me">
      {/* Subtle background accent */}
      <div className="pointer-events-none absolute -right-40 top-10 h-80 w-80 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.6) 0%, transparent 70%)', filter: 'blur(60px)' }} />

      <div className="container-max">
        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* ── LEFT: Text ───────────────────────────────────── */}
          <motion.div
            variants={staggerContainer(0.1, 0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <SectionHeader
              label="About Me"
              title="Who I Am"
              subtitle={null}
              className="mb-0"
            />

            <motion.p variants={fadeInLeft} className="mt-6 text-base leading-8 text-muted">
              {personal.bio}
            </motion.p>

            <motion.p variants={fadeInLeft} className="mt-4 text-base leading-8 text-muted">
              I'm currently looking for my first professional role — whether it's an{' '}
              <span className="text-accent font-medium">internship</span> or an{' '}
              <span className="text-secondary font-medium">entry-level frontend developer</span>{' '}
              position. I'm eager to collaborate, learn from experienced developers, and contribute
              meaningful code to real projects.
            </motion.p>

            {/* Highlight chips */}
            <motion.div variants={fadeInLeft} className="mt-8 flex flex-wrap gap-3">
              {highlights.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-muted transition-colors hover:text-white"
                >
                  <Icon size={14} className="text-accent shrink-0" />
                  {text}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Glass card with stats ─────────────────── */}
          <motion.div
            variants={staggerContainer(0.12, 0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="flex flex-col gap-5"
          >
            {/* Profile glass card */}
            <motion.div
              variants={fadeInRight}
              className="relative overflow-hidden rounded-3xl glass-strong p-8 shadow-card"
            >
              {/* Corner accent */}
              <div className="absolute right-0 top-0 h-32 w-32 rounded-bl-full opacity-10" style={{ background: 'radial-gradient(circle, #38BDF8, transparent)' }} />

              {/* Avatar initials */}
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-secondary text-3xl font-bold text-bg shadow-neon-blue">
                {personal.initials}
              </div>

              <h3 className="text-2xl font-bold text-white">{personal.name}</h3>
              <p className="mt-1 text-muted">{personal.role}</p>

              <div className="mt-4 flex items-center gap-2 text-sm">
                <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 font-medium">{personal.status}</span>
              </div>

              {/* Divider */}
              <div className="my-6 h-px bg-white/10" />

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-4">
                {stats.map(({ value, label }) => (
                  <div key={label} className="text-center">
                    <p className="text-2xl font-bold gradient-text-accent">{value}</p>
                    <p className="mt-1 text-xs text-muted leading-tight">{label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Quote card */}
            <motion.div
              variants={fadeInUp}
              className="rounded-2xl border border-secondary/20 bg-secondary/5 p-5"
            >
              <p className="text-sm italic leading-7 text-muted">
                "I believe great frontend development is where{' '}
                <span className="text-secondary not-italic font-medium">art meets engineering</span>
                {' '}— building interfaces that are both beautiful and functional."
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
