import { motion, useScroll, useTransform } from 'motion/react'

/**
 * Blueprint paper: a fine drafting grid with heavier major lines, a soft
 * vignette and a little grain. The grid drifts a touch slower than the
 * page, so it feels like a sheet under the content.
 */
export function Backdrop() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, (v) => -(v * 0.15) % 120)

  return (
    <div className="backdrop" aria-hidden>
      <motion.span className="bp-grid" style={{ y }} />
      <span className="bp-vignette" />
      <span className="bg-grain" />
    </div>
  )
}
