import { motion } from 'framer-motion'
import { fadeInUp } from '../../utils/animations'

/**
 * Consistent section label + heading + subtitle.
 * Animates on scroll via Framer Motion whileInView.
 */
export default function SectionHeader({ label, title, subtitle, accent = true, className = '' }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={fadeInUp}
      className={`max-w-2xl ${className}`}
    >
      {label && (
        <p className="mb-3 font-mono text-sm uppercase tracking-[0.3em] text-accent/70">
          {label}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {typeof title === 'string' && accent ? (
          <>
            {title.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="gradient-text">{title.split(' ').slice(-1)[0]}</span>
          </>
        ) : (
          title
        )}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg leading-8 text-muted">{subtitle}</p>
      )}
    </motion.div>
  )
}
