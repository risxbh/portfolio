import { motion, useTransform } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import { FaApple, FaGooglePlay } from 'react-icons/fa6'
import { LuArrowUpRight, LuBot, LuGlobe, LuUserRoundCheck } from 'react-icons/lu'
import { moreProjects, work, type Work as W } from '../data'
import { ui } from '../icons'
import { CallMock, ChatMock, PhoneFan } from '../components/mocks'
import { Reveal, rise, stagger } from '../components/Reveal'
import { BroomitTracker, SiteMock } from '../components/ServiceMocks'
import { TechList, TechTag } from '../components/TechTag'
import { ease, seg, useStage } from './stage'

const LOGOS: Partial<Record<W['id'], string>> = {
  chat: './work/chat-logo.png',
  broomit: './work/broomit-color.svg',
  web: './work/broomees-icon-alt.png',
  app: './work/broomees-icon.png',
}

function visual(id: W['id'], p: number): ReactNode {
  switch (id) {
    case 'chat': return <ChatMock progress={p} />
    case 'calling': return <CallMock progress={p} />
    case 'app': return <PhoneFan progress={p} />
    case 'broomit': return <BroomitTracker progress={p} />
    case 'web': return <SiteMock progress={p} />
  }
}

/** "Things I've built": the title assembles word by word, then the five products line up. */
function WorkIntro() {
  const ref = useRef<HTMLElement>(null)
  const { p, mv } = useStage(ref)
  const words = ["Things", "I've", 'built', 'and', 'shipped.']
  const lift = useTransform(mv, [0.7, 1], ['0vh', '-6vh'])
  return (
    <section ref={ref} className="scene work-intro" id="work" data-jump="0.78" data-nav="work" style={{ height: '200vh' }}>
      <motion.div className="stage wi-stage" style={{ y: lift }}>
        <h2 className="wi-title" aria-label="Things I've built and shipped.">
          {words.map((w, k) => {
            const v = ease(seg(p, 0.05 + k * 0.08, 0.2 + k * 0.08))
            return (
              <span key={w} aria-hidden style={{ opacity: v, transform: `translateY(${(1 - v) * 60}px) rotate(${(1 - v) * 4}deg)`, color: k === 4 ? 'var(--signal)' : undefined }}>
                {w}
              </span>
            )
          })}
        </h2>
        <p className="wi-sub" style={{ opacity: seg(p, 0.45, 0.6) }}>
          Five products at Broomees, used by real customers and workers every day. Keep scrolling: each one plays out as you go.
        </p>
        <ul className="wi-list">
          {work.map((w, k) => {
            const v = ease(seg(p, 0.5 + k * 0.06, 0.65 + k * 0.06))
            return (
              <li key={w.id} style={{ opacity: v, transform: `translateY(${(1 - v) * 30}px)`, ['--c' as string]: w.color }}>
                <a href={`#work-${w.id}`}><i aria-hidden /> {w.name} <small>{w.kind}</small></a>
              </li>
            )
          })}
        </ul>
      </motion.div>
    </section>
  )
}

function Chapter({ w, index }: { w: W; index: number }) {
  const ref = useRef<HTMLElement>(null)
  const { p, mv } = useStage(ref)
  const giantX = useTransform(mv, [0, 1], ['18%', '-42%'])
  const intro = ease(seg(p, 0, 0.14))
  const visP = seg(p, 0.14, 0.9)
  const flip = index % 2 === 1

  return (
    <section ref={ref} className={`scene chapter${flip ? ' flip' : ''}`} id={`work-${w.id}`} data-jump="0.5" data-nav="work" style={{ height: '340vh', ['--c' as string]: w.color }} aria-labelledby={`ch-${w.id}`}>
      <div className="stage ch-stage">
        <span className="ch-glow" style={{ opacity: 0.25 + intro * 0.5 }} aria-hidden />
        <motion.div className="ch-giant" style={{ x: giantX }} aria-hidden>{w.name}</motion.div>

        <div className="ch-count" aria-hidden>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <i><b style={{ height: `${p * 100}%` }} /></i>
          <span>{String(work.length).padStart(2, '0')}</span>
        </div>

        <div className="ch-copy" style={{ opacity: intro, transform: `translateX(${(1 - intro) * (flip ? 60 : -60)}px)` }}>
          <div className="case-kicker">
            {LOGOS[w.id] ? <img src={LOGOS[w.id]} alt="" className="case-logo" /> : <span className="case-logo case-logo-icon"><LuBot /></span>}
            <span className="case-kind">{w.kind}</span>
            <span className="case-date">{w.date}</span>
          </div>
          <h3 className="ch-name" id={`ch-${w.id}`}>{w.name}</h3>
          <p className="ch-pitch">{w.pitch}</p>
          <p className="case-role"><LuUserRoundCheck aria-hidden /> <span><b>My part:</b> {w.role}</span></p>

          <ul className="ch-features">
            {w.features.map((f, k) => {
              const Icon = ui[f.icon]
              const v = ease(seg(p, 0.2 + k * 0.1, 0.3 + k * 0.1))
              return (
                <li key={f.title} className={v > 0.99 ? 'in' : ''} style={{ opacity: 0.12 + v * 0.88, transform: `translateY(${(1 - v) * 14}px)` }}>
                  <span className="feature-icon"><Icon aria-hidden /></span>
                  <span><b>{f.title}</b><small>{f.text}</small></span>
                </li>
              )
            })}
          </ul>

          <div className="ch-foot" style={{ opacity: seg(p, 0.6, 0.75) }}>
            <div className="ch-tech">{w.stack.slice(0, 6).map((s) => <TechTag key={s} name={s} />)}</div>
            {w.links && (
              <div className="case-links">
                {w.links.map((l) => {
                  const Icon = l.kind === 'play' ? FaGooglePlay : l.kind === 'apple' ? FaApple : LuGlobe
                  return (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={`store store-${l.kind}`} aria-label={`${w.name} on ${l.label} (opens in a new tab)`}>
                      <Icon aria-hidden className="store-icon" />
                      <span><small>{l.sub}</small><b>{l.label}</b></span>
                      {l.kind === 'web' && <LuArrowUpRight aria-hidden className="store-go" />}
                    </a>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        <div className="ch-visual" style={{ opacity: intro, transform: `translateY(${(1 - intro) * 80}px) scale(${0.92 + intro * 0.08})` }}>
          {visual(w.id, visP)}
        </div>

        <span className="ch-bar" style={{ transform: `scaleX(${p})` }} aria-hidden />
      </div>
    </section>
  )
}

export function WorkChapters() {
  return (
    <>
      <WorkIntro />
      {work.map((w, i) => <Chapter key={w.id} w={w} index={i} />)}
      <section className="section more-section" aria-labelledby="more-title" data-nav="work">
        <Reveal className="more-head"><h3 id="more-title">Also built</h3></Reveal>
        <motion.ul className="more" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-10% 0px' }}>
          {moreProjects.map((m) => {
            const Icon = ui[m.icon]
            return (
              <motion.li key={m.name} variants={rise} className="more-card">
                <span className="more-icon"><Icon aria-hidden /></span>
                <h4>{m.name}</h4>
                <span className="more-date">{m.date}</span>
                <p>{m.text}</p>
                <TechList items={m.stack} />
              </motion.li>
            )
          })}
        </motion.ul>
      </section>
    </>
  )
}
