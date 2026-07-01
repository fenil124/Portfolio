import { motion } from 'framer-motion'
import { Github, ExternalLink, Layers } from 'lucide-react'
import { projects } from '../../data/portfolioData'
import SectionHeader from '../ui/SectionHeader'
import Badge from '../ui/Badge'
import AnimatedButton from '../ui/AnimatedButton'
import { fadeInUp, fadeInLeft, fadeInRight } from '../../utils/animations'

function ProjectCard({ project, index }) {
  const isEven = index % 2 === 0

  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={isEven ? fadeInLeft : fadeInRight}
      className="group relative overflow-hidden rounded-3xl glass-strong shadow-card transition-all duration-500 hover:shadow-glass-hover"
      aria-label={`Project: ${project.name}`}
    >
      {/* Gradient top bar */}
      <div
        className="h-1.5 w-full"
        style={{ background: `linear-gradient(90deg, ${project.accent}, transparent)` }}
      />

      {/* Project image placeholder */}
      <div
        className={`relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br ${project.gradient} border-b border-white/5`}
      >
        {/* Corner accent blobs */}
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-20" style={{ background: `radial-gradient(circle, ${project.accent}, transparent)`, filter: 'blur(20px)' }} />
        <div className="absolute -bottom-8 -left-8 h-24 w-24 rounded-full opacity-10" style={{ background: `radial-gradient(circle, ${project.accent}, transparent)`, filter: 'blur(20px)' }} />

        {/* Project icon */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ duration: 0.3 }}
          className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur"
        >
          <img src={project.icon} alt={project.name} className="h-10 w-10 object-contain" loading="lazy" />
        </motion.div>

        {/* Project number */}
        <span className="absolute right-4 top-4 font-mono text-xs text-white/20">{project.id}</span>
      </div>

      {/* Card body */}
      <div className="p-6 sm:p-8">
        {/* Title row */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-white">{project.name}</h3>
            <p className="mt-0.5 text-sm text-muted">{project.tagline}</p>
          </div>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.name} GitHub repository`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl glass text-muted transition-colors hover:text-white"
          >
            <Github size={16} />
          </a>
        </div>

        {/* Description */}
        <p className="mt-4 text-sm leading-7 text-muted">{project.desc}</p>

        {/* Feature highlights */}
        <ul className="mt-5 space-y-1.5">
          {project.features.map((f) => (
            <li key={f} className="flex items-center gap-2.5 text-sm text-muted">
              <Layers size={12} className="shrink-0 text-accent/60" />
              {f}
            </li>
          ))}
        </ul>

        {/* Tech badges */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Badge key={t} color="accent">{t}</Badge>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-wrap gap-3">
          {/* <AnimatedButton
            variant="outline"
            href={project.demo}
            external
            className="flex-1 justify-center gap-2 sm:flex-none"
          >
            <ExternalLink size={14} />
            Live Demo
          </AnimatedButton> */}
          <AnimatedButton
            variant="ghost"
            href={project.github}
            external
            className="flex-1 justify-center gap-2 sm:flex-none border border-white/10 hover:bg-white/5"
          >
            <Github size={14} />
            GitHub
          </AnimatedButton>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section-pad relative" aria-label="Projects">
      {/* Background accent */}
      <div className="pointer-events-none absolute -right-32 top-1/3 h-72 w-72 rounded-full opacity-8" style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.3) 0%, transparent 70%)', filter: 'blur(80px)' }} />

      <div className="container-max">
        <SectionHeader
          label="Featured Work"
          title="My Projects"
          subtitle="Things I've built — turning ideas into functional, polished web experiences."
        />

        {/* Project grid */}
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* More on GitHub */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mt-14 flex items-center justify-center gap-4"
        >
          <div className="h-px w-24 bg-gradient-to-r from-transparent to-white/10" />
          <AnimatedButton
            variant="outline"
            href="https://github.com/fenil124"
            external
            className="gap-2"
          >
            <Github size={16} />
            More on GitHub
          </AnimatedButton>
          <div className="h-px w-24 bg-gradient-to-l from-transparent to-white/10" />
        </motion.div>
      </div>
    </section>
  )
}
