import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Github, Linkedin, Mail, Download, ArrowRight, MapPin, Circle } from 'lucide-react'
import { personal, typingRoles } from '../../data/portfolioData'
import { fadeInUp, fadeInRight, staggerContainer } from '../../utils/animations'
import AnimatedButton from '../ui/AnimatedButton'
import FloatingBlobs from '../ui/FloatingBlobs'

// Lazy-load heavy particles
const ParticlesBg = lazy(() => import('../ui/ParticlesBg'))

const CODE_LINES = [
  { n: 1,  t: 'comment',  v: '// developer.config.js' },
  { n: 2,  t: 'blank',    v: '' },
  { n: 3,  t: 'keyword',  v: 'const ', rest: [{ t: 'plain', v: 'developer = {' }] },
  { n: 4,  t: 'indent',   key: 'name',   val: '"Fenil Suhagiya"' },
  { n: 5,  t: 'indent',   key: 'role',   val: '"Frontend Developer"' },
  { n: 6,  t: 'indent',   key: 'status', val: '"Open to Internship ✓"' },
  { n: 7,  t: 'indent',   key: 'skills', val: '["React", "Tailwind", "JS"]' },
  { n: 8,  t: 'indent',   key: 'location', val: '"Surat, India"' },
  { n: 9,  t: 'close',    v: '}' },
]

function CodeLine({ line, delay }) {
  const colorMap = { comment: 'text-zinc-500', keyword: 'text-sky-400', plain: 'text-zinc-300', key: 'text-emerald-300', val: 'text-amber-300', close: 'text-zinc-300' }

  if (line.t === 'blank') return <div className="h-2" />

  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.3 }}
      className="flex items-start gap-3 font-mono text-sm"
    >
      <span className="min-w-[1.4rem] select-none text-right text-xs text-zinc-700">{line.n}</span>
      {line.t === 'indent' ? (
        <span>
          <span className="text-zinc-500">{'  '}</span>
          <span className={colorMap.key}>{line.key}</span>
          <span className="text-zinc-500">: </span>
          <span className={colorMap.val}>{line.val}</span>
          <span className="text-zinc-500">,</span>
        </span>
      ) : line.t === 'keyword' ? (
        <span>
          <span className={colorMap.keyword}>{line.v}</span>
          {line.rest?.map((r, i) => <span key={i} className={colorMap[r.t] ?? colorMap.plain}>{r.v}</span>)}
        </span>
      ) : (
        <span className={colorMap[line.t] ?? colorMap.plain}>{line.v}</span>
      )}
    </motion.div>
  )
}

const socialLinks = [
  { href: personal.github, label: 'GitHub', Icon: Github, external: true },
  { href: personal.linkedin, label: 'LinkedIn', Icon: Linkedin, external: true },
  { href: `mailto:${personal.email}`, label: 'Email', Icon: Mail },
]

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-bg pt-24"
      aria-label="Hero section"
    >
      {/* Animated gradient base */}
      <div className="absolute inset-0 animated-gradient-bg" />

      {/* Particle background */}
      <Suspense fallback={null}>
        <ParticlesBg />
      </Suspense>

      {/* Floating gradient blobs */}
      <FloatingBlobs />

      {/* Radial vignette overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(5,8,22,0.8)_100%)]" />

      <div className="container-max relative z-10 w-full py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* ── LEFT: Text content ────────────────────────────── */}
          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            animate="visible"
          >
            {/* Status badge */}
            <motion.div variants={fadeInUp} className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm">
              <Circle size={8} className="fill-emerald-400 text-emerald-400 animate-pulse" />
              <span className="text-muted">Available for work · {personal.location}</span>
            </motion.div>

            {/* Greeting */}
            <motion.p variants={fadeInUp} className="mb-2 font-mono text-sm text-accent/70 tracking-widest uppercase">
              Hello, I'm
            </motion.p>

            {/* Name */}
            <motion.h1
              variants={fadeInUp}
              className="text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              {personal.name.split(' ')[0]}{' '}
              <span className="gradient-text">{personal.name.split(' ')[1]}</span>
            </motion.h1>

            {/* Typing animation */}
            <motion.div variants={fadeInUp} className="mt-4 flex items-center gap-2 text-xl text-muted sm:text-2xl">
              <span className="text-accent font-mono">&gt;_</span>
              <TypeAnimation
                sequence={typingRoles}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-white font-medium"
              />
            </motion.div>

            {/* Bio */}
            <motion.p variants={fadeInUp} className="mt-6 max-w-lg text-base leading-8 text-muted sm:text-lg">
              {personal.bioShort}{' '}
              <span className="text-accent/80 font-medium">Currently looking for internship & entry-level opportunities.</span>
            </motion.p>

            {/* CTA buttons */}
            <motion.div variants={fadeInUp} className="mt-8 flex flex-wrap items-center gap-4">
              <AnimatedButton
                variant="primary"
                href={personal.resumeLink}
                external
                className="gap-2"
              >
                <Download size={16} />
                Download Resume
              </AnimatedButton>
              <AnimatedButton
                variant="outline"
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="gap-2"
              >
                Contact Me
                <ArrowRight size={16} />
              </AnimatedButton>
            </motion.div>

            {/* Social links */}
            <motion.div variants={fadeInUp} className="mt-8 flex items-center gap-3">
              {socialLinks.map(({ href, label, Icon, external }) => (
                <motion.a
                  key={label}
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  aria-label={label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl glass text-muted transition-colors duration-200 hover:text-accent hover:border-accent/30"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
              <span className="ml-1 text-sm text-zinc-600">Find me on</span>
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Glass code card + availability card ────── */}
          <motion.div
            variants={staggerContainer(0.12, 0.4)}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-5"
          >
            {/* Code editor card */}
            <motion.div
              variants={fadeInRight}
              className="overflow-hidden rounded-2xl glass-strong shadow-card"
            >
              {/* Editor header */}
              <div className="flex items-center gap-2 border-b border-white/5 bg-white/5 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                <span className="ml-4 flex-1 text-center font-mono text-xs text-zinc-500">developer.config.js</span>
              </div>
              {/* Code body */}
              <div className="space-y-1.5 p-5 sm:p-6">
                {CODE_LINES.map((line, i) => (
                  <CodeLine key={line.n} line={line} delay={0.6 + i * 0.08} />
                ))}
              </div>
            </motion.div>

            {/* Availability card */}
            <motion.div
              variants={fadeInRight}
              className="flex items-center gap-4 rounded-2xl border border-accent/20 bg-accent/5 p-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10">
                <MapPin size={20} className="text-accent" />
              </div>
              <div>
                <p className="font-semibold text-white">{personal.email}</p>
                <p className="mt-0.5 text-sm text-muted">Open to internships & entry-level roles · Remote / Surat</p>
              </div>
              <div className="ml-auto shrink-0">
                <span className="flex h-3 w-3">
                  <span className="absolute inline-flex h-3 w-3 animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
                </span>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-zinc-600 tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="h-6 w-px bg-gradient-to-b from-accent/50 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  )
}
