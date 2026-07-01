import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

/**
 * Primary and outline button variants with glow + ripple effect.
 */
export default function AnimatedButton({
  children,
  variant = 'primary', // 'primary' | 'outline' | 'ghost'
  href,
  onClick,
  className = '',
  external = false,
  disabled = false,
  type = 'button',
  ...props
}) {
  const baseClasses =
    'relative inline-flex items-center gap-2 rounded-full font-semibold text-sm transition-all duration-300 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg'

  const variants = {
    primary:
      'bg-gradient-to-r from-accent to-cyan-400 text-bg px-6 py-3 shadow-neon-blue hover:shadow-[0_0_40px_rgba(56,189,248,0.6)] hover:scale-105 active:scale-95',
    outline:
      'border border-accent/40 bg-white/5 text-white px-6 py-3 hover:border-accent hover:bg-accent/10 hover:shadow-neon-blue hover:scale-105 active:scale-95',
    ghost:
      'text-muted hover:text-white px-4 py-2 hover:bg-white/5',
  }

  const Comp = href ? motion.a : motion.button

  const linkProps = href
    ? { href, ...(external ? { target: '_blank', rel: 'noreferrer' } : {}) }
    : { type, onClick, disabled }

  return (
    <Comp
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className={cn(baseClasses, variants[variant], disabled && 'opacity-50 cursor-not-allowed', className)}
      {...linkProps}
      {...props}
    >
      {/* Shimmer overlay for primary */}
      {variant === 'primary' && (
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
      )}
      {children}
    </Comp>
  )
}
