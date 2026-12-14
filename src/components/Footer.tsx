import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { LuArrowUp, LuClock } from 'react-icons/lu'
import { FaLinkedinIn } from 'react-icons/fa6'
import { SiGithub } from 'react-icons/si'
import { profile } from '../data'

const WORD = 'RISABH'
const COLORS = ['#5b6cff', '#7b5cff', '#a14cf0', '#e0336f', '#ff5a36', '#ff9b3d']

function useDelhiTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date())
  const hour = () => Number(new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', hour12: false }).format(new Date()))
  const [t, setT] = useState(fmt)
  const [h, setH] = useState(hour)
  useEffect(() => {
    const id = window.setInterval(() => { setT(fmt()); setH(hour()) }, 1000)
    return () => window.clearInterval(id)
  }, [])
  const part = h < 5 ? 'late night' : h < 12 ? 'morning' : h < 17 ? 'afternoon' : h < 21 ? 'evening' : 'night'
  return { t, part }
}

export function Footer() {
  const { t, part } = useDelhiTime()
  const reduce = useReducedMotion()

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="ft-clock">
          <LuClock aria-hidden />
          <div>
            <b><time>{t}</time> IST</b>
            <small>It's {part} in New Delhi. I usually reply within a day.</small>
          </div>
        </div>

        <ul className="ft-links">
          <li><a href="#about">About</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#stack">Stack</a></li>
          <li><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><SiGithub aria-hidden /></a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn aria-hidden /></a></li>
        </ul>

        <a href="#top" className="to-top" aria-label="Back to top">
          <svg viewBox="0 0 100 100" aria-hidden className="to-top-ring">
            <defs><path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
            <text><textPath href="#circ">back to top • back to top • back to top •</textPath></text>
          </svg>
          <LuArrowUp aria-hidden className="to-top-arrow" />
        </a>
      </div>

      <div className="wordmark" aria-hidden>
        {WORD.split('').map((ch, i) => (
          <motion.span
            key={i}
            style={{ color: COLORS[i] }}
            initial={reduce ? false : { y: '70%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, margin: '0px 0px -5% 0px' }}
            transition={{ type: 'spring', stiffness: 90, damping: 14, delay: i * 0.07 }}
          >
            {ch}
          </motion.span>
        ))}
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Risabh Kumar Singh</span>
        <span>Designed and built from scratch with React, TypeScript and Motion. <a href={`${profile.github}/portfolio`} target="_blank" rel="noreferrer">Read the source</a></span>
      </div>
    </footer>
  )
}
