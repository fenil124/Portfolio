import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

/**
 * Reusable frosted-glass card component.
 * Accepts className for customization and optional hover glow.
 */
export default function GlassCard({
  children,
  className = '',
  glow = false,
  hover = true,
  as = 'div',
  ...props
}) {
  const Tag = motion[as] ?? motion.div

  return (
    <Tag
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'relative rounded-2xl glass overflow-hidden',
        glow && 'neon-border',
        className
      )}
      {...props}
    >
      {/* Subtle inner gradient shine */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-glass-gradient opacity-50" />
      <div className="relative z-10">{children}</div>
    </Tag>
  )
}
