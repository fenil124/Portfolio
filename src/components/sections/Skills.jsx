import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { skills, marqueeItems } from '../../data/portfolioData'
import SectionHeader from '../ui/SectionHeader'
import { staggerContainer, fadeInUp, progressBar } from '../../utils/animations'

const TABS = ['Frontend', 'Tools']

function SkillCard({ skill, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={fadeInUp}
      custom={index}
      transition={{ delay: index * 0.07 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="group relative overflow-hidden rounded-2xl glass p-5 shadow-card transition-all duration-300 hover:border-white/20 hover:shadow-glass-hover"
    >
      {/* Subtle accent glow on hover */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(circle at top left, ${skill.color}15, transparent 60%)` }}
      />

      <div className="relative flex items-start gap-4">
        {/* Icon */}
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10"
          style={{ backgroundColor: `${skill.color}18` }}
        >
          <img src={skill.icon} alt={skill.name} className="h-6 w-6 object-contain" loading="lazy" />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-white">{skill.name}</h3>
            <span className="font-mono text-xs text-muted">{skill.level}%</span>
          </div>
          <p className="mt-1 text-sm text-muted">{skill.desc}</p>

          {/* Progress bar */}
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
            <motion.div
              variants={progressBar(skill.level)}
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${skill.color}, ${skill.color}90)` }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function ToolChip({ tool, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      whileHover={{ scale: 1.05, y: -2 }}
      className="flex items-center gap-3 rounded-2xl glass p-4 shadow-card transition-all duration-300 hover:border-white/20"
    >
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10"
        style={{ backgroundColor: `${tool.color}18` }}
      >
        <img src={tool.icon} alt={tool.name} className="h-5 w-5 object-contain" loading="lazy" />
      </div>
      <div>
        <p className="font-semibold text-white text-sm">{tool.name}</p>
        <p className="text-xs text-muted">{tool.desc}</p>
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState('Frontend')

  return (
    <section id="skills" className="section-pad relative" aria-label="Skills and tools">
      {/* Background blob */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full opacity-8" style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.3) 0%, transparent 70%)', filter: 'blur(80px)' }} />

      <div className="container-max">
        <SectionHeader
          label="My Arsenal"
          title="Skills & Tools"
          subtitle="Technologies I use to craft modern, responsive, and accessible web experiences."
        />

        {/* ── Tabs ─────────────────────────────────────────────── */}
        <div className="mt-10 flex gap-2">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`relative rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                activeTab === tab
                  ? 'text-accent'
                  : 'text-muted hover:text-white'
              }`}
            >
              {activeTab === tab && (
                <motion.div
                  layoutId="skill-tab"
                  className="absolute inset-0 rounded-xl bg-accent/10"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                />
              )}
              <span className="relative">{tab}</span>
            </button>
          ))}
        </div>

        {/* ── Skill cards ──────────────────────────────────────── */}
        <div className="mt-8">
          {activeTab === 'Frontend' && (
            <motion.div
              key="frontend"
              variants={staggerContainer(0.07, 0)}
              initial="hidden"
              animate="visible"
              className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {skills.frontend.map((skill, i) => (
                <SkillCard key={skill.name} skill={skill} index={i} />
              ))}
            </motion.div>
          )}

          {activeTab === 'Tools' && (
            <motion.div
              key="tools"
              variants={staggerContainer(0.07, 0)}
              initial="hidden"
              animate="visible"
              className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {skills.tools.map((tool, i) => (
                <ToolChip key={tool.name} tool={tool} index={i} />
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* ── Infinite marquee ticker ───────────────────────────── */}
      <div className="mt-16 overflow-hidden border-y border-white/5 bg-white/[0.02] py-4">
        <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={`${item}-${i}`} className="flex items-center gap-3 text-sm text-zinc-600">
              <span className="h-1.5 w-1.5 rounded-full bg-accent/60" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
