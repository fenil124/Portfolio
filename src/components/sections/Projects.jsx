import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const GH = 'https://cdn.simpleicons.org/github/ffffff'

const PROJECTS = [
  {
    num: '01',
    stripe: '#4F7EFF',
    name: 'JobSeek',
    sub: 'Online Job Portal',
    desc: 'A responsive multi-page job portal with search, filters, and polished form flows.',
    tech: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
    highlights: ['Multi-page responsive layout', 'Search & filter flows', 'Form validation'],
    github: 'https://github.com/fenil124',
    icon: 'https://img.icons8.com/fluency/48/briefcase.png',
  },
  {
    num: '02',
    stripe: '#34D399',
    name: 'K2F Secure Bank',
    sub: 'Banking Web Application',
    desc: 'A modern dashboard experience with account views, transfers, and responsive dark UI.',
    tech: ['React', 'Vite', 'Bootstrap', 'JavaScript'],
    highlights: ['React component structure', 'Dynamic dashboard UI', 'Responsive across screens'],
    github: 'https://github.com/fenil124',
    icon: 'https://img.icons8.com/fluency/48/bank-building.png',
  },
]

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/70 shadow-2xl shadow-black/20"
    >
      <div className="absolute inset-y-0 left-0 w-1" style={{ backgroundColor: project.stripe }} />
      <div className="p-6 sm:p-7">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-zinc-200">
              <img src={project.icon} alt="" className="h-6 w-6 object-contain" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-zinc-100">{project.name}</h3>
              <p className="text-sm text-zinc-500">{project.sub}</p>
            </div>
          </div>
          <a href={project.github} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 p-2 text-zinc-200 transition hover:text-white">
            <img src={GH} alt="GitHub" className="h-4 w-4 object-contain" />
          </a>
        </div>

        <p className="mt-6 text-base leading-7 text-zinc-400">{project.desc}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.highlights.map((item) => (
            <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-300">
              {item}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span key={tech} className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-blue-300">
                {tech}
              </span>
            ))}
          </div>
          <a href={project.github} target="_blank" rel="noreferrer" className="text-sm font-medium text-zinc-200 transition hover:text-white">
            View on GitHub →
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const headingRef = useRef(null)
  const isHeadingVisible = useInView(headingRef, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <motion.div ref={headingRef} initial={{ opacity: 0, y: 20 }} animate={isHeadingVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55 }} className="max-w-2xl">
          <p className="mb-4 text-sm font-mono uppercase tracking-[0.25em] text-zinc-500">Featured Work</p>
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
            My <span className="text-blue-400">Projects</span>
          </h2>
          <p className="mt-4 text-lg leading-8 text-zinc-400">
            Things I&apos;ve built — turning ideas into functional web experiences.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.num} project={project} index={index} />
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <div className="h-px w-20 bg-white/10" />
          <a href="https://github.com/fenil124" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-300 transition hover:border-white/20 hover:text-white">
            More on GitHub
          </a>
          <div className="h-px w-20 bg-white/10" />
        </motion.div>
      </div>
    </section>
  )
}
