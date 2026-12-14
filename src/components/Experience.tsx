import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { useRef, useState } from 'react'
import { roles, type Layer } from '../data'
import { Reveal } from './Reveal'
import { TechList } from './TechTag'
import { LuBuilding2, LuChevronDown } from 'react-icons/lu'

const LAYERS: Layer[] = ['Interface', 'Services', 'Intelligence']

export function Experience() {
  const [open, setOpen] = useState<number | null>(0)
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })

  return (
    <section className="section" id="experience" aria-labelledby="exp-title" data-nav="experience">
      <Reveal className="section-head">
        <h2 id="exp-title">Three roles, each one further down the stack.</h2>
        <p className="section-lede">
          I started with interfaces, moved into the APIs and databases behind them, and now build the AI that sits on
          top. The grid beside each role shows which layers I owned there.
        </p>
      </Reveal>

      <div className="layer-key" aria-hidden>
        {LAYERS.map((l) => <span key={l}>{l}</span>)}
      </div>

      <ol className="timeline" ref={listRef}>
        <motion.span className="timeline-fill" style={{ scaleY: fill }} aria-hidden />
        {roles.map((r, i) => {
          const isOpen = open === i
          return (
            <Reveal as="li" key={r.company} delay={i * 0.08} className={`role${isOpen ? ' is-open' : ''}`}>
              <span className="role-dot" aria-hidden />
              <div className="role-when">
                {r.start} – {r.end}
              </div>
              <div className="role-body">
                <button
                  type="button"
                  className="role-toggle"
                  aria-expanded={isOpen}
                  aria-controls={`role-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="role-title">{r.title}</span>
                  <span className="role-company"><LuBuilding2 aria-hidden /> {r.company}, {r.place}</span>
                  <span className="role-summary">{r.summary}</span>
                  <span className="role-more">{isOpen ? 'Hide details' : 'Show details'} <LuChevronDown aria-hidden className="chev" /></span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`role-${i}`}
                      className="role-detail"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <ul className="points">
                        {r.points.map((p) => <li key={p}>{p}</li>)}
                      </ul>
                      <TechList items={r.stack} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div className="role-layers" aria-label={`Layers: ${r.layers.join(', ')}`}>
                {LAYERS.map((l) => (
                  <span key={l} className={r.layers.includes(l) ? 'on' : ''} title={l} />
                ))}
              </div>
            </Reveal>
          )
        })}
      </ol>
    </section>
  )
}
