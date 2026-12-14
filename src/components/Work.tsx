import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { FaApple, FaGooglePlay } from 'react-icons/fa6'
import { LuArrowUpRight, LuBot, LuCalendar, LuGlobe, LuUserRoundCheck } from 'react-icons/lu'
import { moreProjects, work, type Work as W } from '../data'
import { tech, ui } from '../icons'
import { CallMock, ChatMock, PhoneFan } from './mocks'
import { BroomitTracker, SiteMock } from './ServiceMocks'
import { Reveal, rise, stagger } from './Reveal'
import { TechList } from './TechTag'

const VISUALS: Record<W['id'], ReactNode> = {
  chat: <ChatMock />,
  calling: <CallMock />,
  app: <PhoneFan />,
  broomit: <BroomitTracker />,
  web: <SiteMock />,
}

const LOGOS: Partial<Record<W['id'], string>> = {
  chat: './work/chat-logo.png',
  broomit: './work/broomit-color.svg',
  web: './work/broomees-icon-alt.png',
  app: './work/broomees-icon.png',
}

function Flow({ steps }: { steps: string[] }) {
  return (
    <div className="flow" aria-label={`Data flow: ${steps.join(', then ')}`}>
      {steps.map((s, i) => {
        const { icon: Icon, color } = tech(s)
        return (
          <motion.div
            key={s}
            className="flow-step"
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
          >
            <span className="flow-node"><Icon aria-hidden style={{ color }} />{s}</span>
            {i < steps.length - 1 && (
              <span className="flow-wire" aria-hidden>
                <span className="flow-pulse" style={{ animationDelay: `${i * 0.25}s` }} />
              </span>
            )}
          </motion.div>
        )
      })}
    </div>
  )
}

function CaseStudy({ w, flip }: { w: W; flip: boolean }) {
  return (
    <article
      className={`case${flip ? ' flip' : ''}`}
      id={`work-${w.id}`}
      style={{ ['--c' as string]: w.color, ['--tint' as string]: w.tint }}
      aria-labelledby={`case-${w.id}`}
    >
      <span className="case-blob" aria-hidden />
      <div className="case-copy">
        <Reveal>
          <div className="case-kicker">
            {LOGOS[w.id] ? <img src={LOGOS[w.id]} alt="" className="case-logo" /> : <span className="case-logo case-logo-icon"><LuBot /></span>}
            <span className="case-kind">{w.kind}</span>
            <span className="case-date"><LuCalendar aria-hidden /> {w.date}</span>
          </div>
          <h3 className="case-name" id={`case-${w.id}`}>{w.name}</h3>
          <p className="case-pitch">{w.pitch}</p>
          <p className="case-role"><LuUserRoundCheck aria-hidden /> <span><b>My part:</b> {w.role}</span></p>
          {w.links && (
            <div className="case-links">
              {w.links.map((l) => {
                const Icon = l.kind === 'play' ? FaGooglePlay : l.kind === 'apple' ? FaApple : LuGlobe
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`store store-${l.kind}`}
                    aria-label={`${w.name} on ${l.label} (opens in a new tab)`}
                  >
                    <Icon aria-hidden className="store-icon" />
                    <span><small>{l.sub}</small><b>{l.label}</b></span>
                    {l.kind === 'web' && <LuArrowUpRight aria-hidden className="store-go" />}
                  </a>
                )
              })}
            </div>
          )}
        </Reveal>

        <motion.ul className="features" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-10% 0px' }}>
          {w.features.map((f) => {
            const Icon = ui[f.icon]
            return (
              <motion.li key={f.title} variants={rise} className="feature">
                <span className="feature-icon"><Icon aria-hidden /></span>
                <span>
                  <b>{f.title}</b>
                  <small>{f.text}</small>
                </span>
              </motion.li>
            )
          })}
        </motion.ul>

        <Flow steps={w.flow} />
        <TechList items={w.stack} />
      </div>

      <Reveal className="case-visual" delay={0.15} y={50}>
        {VISUALS[w.id]}
      </Reveal>
    </article>
  )
}

export function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title" data-nav="work">
      <Reveal className="section-head">
        <h2 id="work-title">Things I've built and shipped.</h2>
        <p className="section-lede">
          Five products I built at Broomees, all used by real customers and workers every day. Each one shows the
          screens and how data moves through it.
        </p>
      </Reveal>

      <nav className="work-jump" aria-label="Jump to a project">
        {work.map((w) => (
          <a key={w.id} href={`#work-${w.id}`} style={{ ['--c' as string]: w.color }}>
            <i aria-hidden /> {w.name}
          </a>
        ))}
      </nav>

      <div className="cases">
        {work.map((w, i) => <CaseStudy key={w.id} w={w} flip={i % 2 === 1} />)}
      </div>

      <Reveal className="more-head">
        <h3>Also built</h3>
      </Reveal>
      <motion.ul className="more" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-10% 0px' }}>
        {moreProjects.map((p) => {
          const Icon = ui[p.icon]
          return (
            <motion.li key={p.name} variants={rise} className="more-card">
              <span className="more-icon"><Icon aria-hidden /></span>
              <h4>{p.name}</h4>
              <span className="more-date">{p.date}</span>
              <p>{p.text}</p>
              <TechList items={p.stack} />
            </motion.li>
          )
        })}
      </motion.ul>
    </section>
  )
}
