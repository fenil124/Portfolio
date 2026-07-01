import { motion } from 'framer-motion'

/**
 * Animated gradient blobs used as decorative background elements.
 */
export default function FloatingBlobs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Top-left large cyan blob */}
      <motion.div
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-32 -top-32 h-96 w-96 rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(56,189,248,0.6) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      {/* Bottom-right purple blob */}
      <motion.div
        animate={{ y: [0, 25, 0], x: [0, -20, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.6) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      {/* Centre subtle glow */}
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10"
        style={{
          background: 'radial-gradient(circle, rgba(56,189,248,0.4) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
    </div>
  )
}
