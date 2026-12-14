import { motion, useReducedMotion } from 'motion/react'
import { Fragment, useState } from 'react'
import { LuBriefcase, LuDownload, LuMail, LuRocket, LuZap } from 'react-icons/lu'
import { Mark } from './Mark'
import { profile } from '../data'

import { LiveSystem } from './LiveSystem'

const LINES = ['From the socket', 'to the screen.']

export function Hero() {
  const reduce = useReducedMotion()
  const [ready, setReady] = useState(false)
  const ease = [0.22, 1, 0.36, 1] as const

  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <h1 className="hero-title" aria-label={LINES.join(' ')}>
          {LINES.map((line, li) => (
            <span className="hero-line" key={line} aria-hidden>
              {line.split(' ').map((word, wi, words) => {
                const offset = words.slice(0, wi).join(' ').length + (wi ? 1 : 0)
                return (
                  <Fragment key={wi}>
                  {wi > 0 && ' '}
                  <span className="hero-word">
                    {word.split('').map((ch, ci) => (
                      <motion.span
                        key={ci}
                        className="hero-char"
                        style={li === 1 ? { color: 'var(--signal)' } : undefined}
                        initial={reduce ? false : { y: '110%', rotate: 6 }}
                        animate={{ y: '0%', rotate: 0 }}
                        transition={{ duration: 0.8, ease, delay: 0.15 + li * 0.18 + (offset + ci) * 0.022 }}
                      >
                        {ch}
                      </motion.span>
                    ))}
                  </span>
                  </Fragment>
                )
              })}
            </span>
          ))}
        </h1>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.85 }}
        >
          <p className="hero-intro">
            I build both halves of an app: the <Mark c="#6FA8FF" delay={1.1}>servers</Mark> you never see and
            the <Mark c="#FF7A3D" delay={1.3}>screens</Mark> you tap.
          </p>
          <ul className="hero-facts">
            <li><span className="hf-icon" style={{ ['--c' as string]: '#6FA8FF' }}><LuBriefcase aria-hidden /></span><span><b>3+ years</b> full-stack</span></li>
            <li><span className="hf-icon" style={{ ['--c' as string]: '#FF7A3D' }}><LuZap aria-hidden /></span><span><b>Real-time</b> and <b>AI</b></span></li>
            <li><span className="hf-icon" style={{ ['--c' as string]: '#EAF1F8' }}><LuRocket aria-hidden /></span><span>Now at <b>Broomees</b></span></li>
          </ul>
          <div className="hero-cta">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}><LuMail aria-hidden /> Email me</a>
            <a className="btn btn-ghost" href={profile.resume} download><LuDownload aria-hidden /> Download résumé</a>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="hero-visual"
        initial={reduce ? false : { opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease, delay: 0.55 }}
        onAnimationComplete={() => setReady(true)}
      >
        <LiveSystem running={ready || !!reduce} />
      </motion.div>
    </section>
  )
}
