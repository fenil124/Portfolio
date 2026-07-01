import { cn } from '../../utils/cn'

/**
 * Small tech/tag badge pill used in Skills and Projects sections.
 */
export default function Badge({ children, color = 'accent', className = '' }) {
  const colors = {
    accent: 'border-accent/25 bg-accent/10 text-accent',
    purple: 'border-secondary/25 bg-secondary/10 text-purple-300',
    green:  'border-emerald-400/25 bg-emerald-400/10 text-emerald-300',
    muted:  'border-white/10 bg-white/5 text-muted',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wide',
        colors[color] ?? colors.muted,
        className
      )}
    >
      {children}
    </span>
  )
}
