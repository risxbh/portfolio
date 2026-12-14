import { motion } from 'motion/react'
import type { ReactNode } from 'react'

/** A highlighter stroke that sweeps in behind a key phrase when it scrolls into view. */
export function Mark({ children, c = '#2b44ff', delay = 0 }: { children: ReactNode; c?: string; delay?: number }) {
  return (
    <motion.mark
      className="hl"
      style={{ ['--c' as string]: c }}
      initial={{ backgroundSize: '0% 42%' }}
      whileInView={{ backgroundSize: '100% 42%' }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.mark>
  )
}
