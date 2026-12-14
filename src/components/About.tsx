import { animate, motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { LuArrowUpRight, LuBriefcase, LuGraduationCap, LuHouse, LuMapPin, LuSparkles, LuBot } from 'react-icons/lu'
import { about, profile, work } from '../data'
import { ui } from '../icons'
import { Mark } from './Mark'
import { Reveal, rise, stagger } from './Reveal'

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? to : 0)
  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, to, reduce])
  return <span ref={ref}>{n}{suffix}</span>
}

const STAT_COLORS = ['#6FA8FF', '#FF7A3D', '#6FA8FF', '#FF7A3D']
const LOGOS: Record<string, string | null> = {
  chat: './work/chat-logo.png',
  calling: null,
  app: './work/broomees-icon.png',
  broomit: './work/broomit-color.svg',
  web: './work/broomees-icon-alt.png',
}

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title" data-nav="about">
      <div className="about-grid">
        <div className="about-copy">
          <Reveal>
            <h2 id="about-title" className="about-lead">
              I make products feel <Mark c="#FF7A3D">instant</Mark>. Mostly backend, always{' '}
              <Mark c="#6FA8FF" delay={0.2}>end to end</Mark>.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="about-p">
              Interfaces in 2021, <b>Node.js and NestJS</b> by 2023, and now <b>AI agents</b> that talk to real
              customers every day.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="built-label">At Broomees I built</p>
          </Reveal>
          <motion.ul className="built" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-10% 0px' }}>
            {work.map((w) => (
              <motion.li key={w.id} variants={rise}>
                <a href={`#work-${w.id}`} className="built-chip" style={{ ['--c' as string]: w.color }}>
                  {LOGOS[w.id] ? <img src={LOGOS[w.id]!} alt="" /> : <span className="built-icon"><LuBot /></span>}
                  <span>
                    <b>{w.name}</b>
                    <small>{w.kind}</small>
                  </span>
                  <LuArrowUpRight aria-hidden className="built-go" />
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <Reveal delay={0.1} className="id-card">
          <div className="id-top">
            <div className="avatar" aria-hidden><span>RS</span></div>
            <div>
              <div className="id-name">{profile.name}</div>
              <div className="id-role">{profile.role}</div>
            </div>
          </div>
          <ul className="id-facts">
            <li><LuBriefcase aria-hidden /> Full Stack Developer, Broomees</li>
            <li><LuMapPin aria-hidden /> {profile.location}</li>
            <li><LuHouse aria-hidden /> From {profile.hometown}</li>
            <li><LuGraduationCap aria-hidden /> B.Tech, Sharda University</li>
            <li><LuSparkles aria-hidden /> Full-stack or backend roles</li>
          </ul>
          <div className="id-status"><span className="live-dot" aria-hidden /> Available for interviews</div>
        </Reveal>
      </div>

      <motion.ul className="stats" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-10% 0px' }}>
        {about.stats.map((s, i) => (
          <motion.li key={s.label} variants={rise} className="stat" style={{ ['--c' as string]: STAT_COLORS[i] }}>
            <span className="stat-value"><CountUp to={s.value} suffix={s.suffix} /></span>
            <span className="stat-label">{s.label}</span>
          </motion.li>
        ))}
      </motion.ul>

      <motion.ul className="traits" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-10% 0px' }}>
        {about.traits.map((t, i) => {
          const Icon = ui[t.icon]
          return (
            <motion.li key={t.title} variants={rise} className="trait" style={{ ['--c' as string]: STAT_COLORS[i] }}>
              <span className="trait-icon"><Icon aria-hidden /></span>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </motion.li>
          )
        })}
      </motion.ul>
    </section>
  )
}
