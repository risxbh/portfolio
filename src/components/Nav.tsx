import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'
import type { IconType } from 'react-icons'
import { LuBriefcase, LuDownload, LuLayers, LuMail, LuMenu, LuRocket, LuUserRound, LuX } from 'react-icons/lu'
import { profile } from '../data'

const LINKS: { id: string; label: string; icon: IconType }[] = [
  { id: 'about', label: 'About', icon: LuUserRound },
  { id: 'work', label: 'Work', icon: LuRocket },
  { id: 'experience', label: 'Experience', icon: LuBriefcase },
  { id: 'stack', label: 'Stack', icon: LuLayers },
  { id: 'contact', label: 'Contact', icon: LuMail },
]

/** The header link for whatever sits a little above the middle of the screen. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    let raf = 0
    const check = () => {
      const line = window.innerHeight * 0.4
      let found: string | null = null
      document.querySelectorAll<HTMLElement>('[data-nav]').forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.top <= line && r.bottom > line) found = el.dataset.nav ?? null
      })
      setActive(found)
    }
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(check) }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [])
  return active
}

export function Nav() {
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection()

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40))

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <motion.header
        className={`nav${scrolled ? ' is-scrolled' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 18, delay: 0.1 }}
      >
        <div className="nav-pill">
          <a href="#top" className="nav-name" aria-label="Risabh Kumar Singh, back to top">
            <span className="nav-mark" aria-hidden>
              <svg viewBox="0 0 40 40">
                <defs>
                  <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#6FA8FF" />
                    <stop offset="0.5" stopColor="#6FA8FF" />
                    <stop offset="1" stopColor="#FF7A3D" />
                  </linearGradient>
                </defs>
                <circle cx="20" cy="20" r="17" className="ring-track" />
                <motion.circle cx="20" cy="20" r="17" className="ring-fill" style={{ pathLength: progress }} />
              </svg>
              <span className="nav-initial">R</span>
            </span>
            <span className="nav-who">
              <b>Risabh Kumar Singh</b>
              <small>Full-stack developer</small>
            </span>
          </a>

          <nav aria-label="Sections" className="nav-links-wrap">
            <ul className="nav-links">
              {LINKS.map(({ id, label, icon: Icon }) => (
                <li key={id}>
                  <a href={`#${id}`} className={active === id ? 'on' : ''} aria-current={active === id ? 'true' : undefined}>
                    {active === id && (
                      <motion.span layoutId="nav-active" className="nav-active" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                    )}
                    <Icon aria-hidden /> {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-right">
            <span className="status"><span className="live-dot" aria-hidden />Open to interviews</span>
            <a className="nav-cta" href={profile.resume} download>
              <LuDownload aria-hidden /> <span>Résumé</span>
            </a>
            <button type="button" className="nav-burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
              <LuMenu aria-hidden />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <button type="button" className="menu-close" aria-label="Close menu" onClick={() => setOpen(false)}>
              <LuX aria-hidden />
            </button>
            <ul>
              {LINKS.map(({ id, label, icon: Icon }, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06 }}
                >
                  <a href={`#${id}`} onClick={() => setOpen(false)}>
                    <Icon aria-hidden /> {label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div className="menu-foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              <span className="status"><span className="live-dot" aria-hidden />Open to interviews</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
