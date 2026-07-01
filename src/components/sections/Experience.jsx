import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { experience } from '../../data/portfolioData'
import SectionHeader from '../ui/SectionHeader'
import Badge from '../ui/Badge'

function TimelineCard({ item, index, isLast }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <div ref={ref} className="relative flex gap-6 sm:gap-8">
      {/* Timeline column */}
      <div className="flex flex-col items-center">
        {/* Node */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: index * 0.15 + 0.2, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl"
          style={{
            background: `linear-gradient(135deg, ${item.accent}30, ${item.accent}10)`,
            border: `1px solid ${item.accent}40`,
            boxShadow: `0 0 20px ${item.accent}20`,
          }}
        >
          {item.icon}
        </motion.div>

        {/* Connector line */}
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ delay: index * 0.15 + 0.4, duration: 0.6 }}
            className="timeline-line mt-2 w-px flex-1 origin-top"
            style={{ minHeight: '3rem' }}
          />
        )}
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: index * 0.15 + 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`group mb-8 flex-1 overflow-hidden rounded-2xl glass p-6 shadow-card transition-all duration-300 hover:shadow-glass-hover ${isLast ? 'mb-0' : ''}`}
        style={{ borderColor: `${item.accent}20` }}
      >
        {/* Hover glow */}
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: `radial-gradient(circle at top left, ${item.accent}08, transparent 60%)` }}
        />

        <div className="relative">
          <h3 className="text-lg font-bold text-white">{item.title}</h3>
          <p className="mt-1 text-sm font-medium" style={{ color: item.accent }}>{item.subtitle}</p>
          <p className="mt-3 text-sm leading-7 text-muted">{item.desc}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <Badge key={tag} color="muted">{tag}</Badge>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative" aria-label="Experience and goals">
      {/* Background blob */}
      <div className="pointer-events-none absolute -left-40 bottom-20 h-72 w-72 rounded-full opacity-8" style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 70%)', filter: 'blur(80px)' }} />

      <div className="container-max">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">

          {/* ── LEFT: Header ──────────────────────────────────── */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeader
              label="My Journey"
              title="Experience & Goals"
              subtitle="As a fresher, my journey is defined by my commitment to continuous learning and readiness to make an impact from day one."
            />

            {/* Open to work badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/5 px-5 py-3"
            >
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
              </span>
              <div>
                <p className="font-semibold text-emerald-300 text-sm">Open to Opportunities</p>
                <p className="text-xs text-muted">Internship · Entry-Level · Remote</p>
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT: Timeline ───────────────────────────────── */}
          <div className="relative">
            {experience.map((item, i) => (
              <TimelineCard
                key={item.id}
                item={item}
                index={i}
                isLast={i === experience.length - 1}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
