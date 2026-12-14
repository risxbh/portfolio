import { useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useState, type RefObject } from 'react'

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v))
/** Progress of p through the window [a, b], as 0..1. */
export const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a))
export const ease = (t: number) => 1 - Math.pow(1 - t, 3)

/** Scroll progress (0..1) through a tall section whose stage is pinned. */
export function useStage(ref: RefObject<HTMLElement | null>) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [p, setP] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setP(v))
  return { mv: scrollYProgress, p }
}

/** Immersive scroll scenes on roomy screens, unless the visitor prefers reduced motion. */
export function useImmersive() {
  const query = '(min-width: 1000px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)'
  const [on, setOn] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const fn = () => setOn(mq.matches)
    mq.addEventListener('change', fn)
    return () => mq.removeEventListener('change', fn)
  }, [])
  return on
}
