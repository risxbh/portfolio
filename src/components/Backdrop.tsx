import { motion, useMotionTemplate, useScroll, useSpring, useTransform } from 'motion/react'

/** A quiet site-wide backdrop: soft colour fields that shift hue as you scroll, plus a fine grain. */
export function Backdrop() {
  const { scrollYProgress } = useScroll()
  const p = useSpring(scrollYProgress, { stiffness: 60, damping: 20 })
  const c1 = useTransform(p, [0, 0.3, 0.55, 0.8, 1], ['#9aa8ff', '#c9a7ff', '#ffb199', '#8fe3d1', '#9aa8ff'])
  const c2 = useTransform(p, [0, 0.3, 0.55, 0.8, 1], ['#ffb9a6', '#8fe3d1', '#c9a7ff', '#ffd27a', '#c9a7ff'])
  const c3 = useTransform(p, [0, 0.3, 0.55, 0.8, 1], ['#c9a7ff', '#ffd6a6', '#9aa8ff', '#ff9cc0', '#ffb199'])
  const y1 = useTransform(p, [0, 1], ['-10vh', '40vh'])
  const y2 = useTransform(p, [0, 1], ['30vh', '-10vh'])
  const x3 = useTransform(p, [0, 1], ['-10vw', '30vw'])
  const g1 = useMotionTemplate`radial-gradient(closest-side, ${c1}, transparent)`
  const g2 = useMotionTemplate`radial-gradient(closest-side, ${c2}, transparent)`
  const g3 = useMotionTemplate`radial-gradient(closest-side, ${c3}, transparent)`

  return (
    <div className="backdrop" aria-hidden>
      <motion.span className="aura a1" style={{ background: g1, y: y1 }} />
      <motion.span className="aura a2" style={{ background: g2, y: y2 }} />
      <motion.span className="aura a3" style={{ background: g3, x: x3 }} />
      <span className="bg-grain" />
    </div>
  )
}
