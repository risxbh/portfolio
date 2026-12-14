import { useEffect, useRef, useState } from 'react'
import { LuArrowRight, LuBuilding2, LuGraduationCap, LuMail, LuSchool } from 'react-icons/lu'
import { education, profile, roles, stack, type Layer } from '../data'
import { TechTag } from '../components/TechTag'
import { ease, seg, useStage } from './stage'

const LAYERS: Layer[] = ['Interface', 'Services', 'Intelligence']

/** Experience: vertical scroll drives a horizontal walk through three roles, oldest first. */
export function ExperienceScene() {
  const ref = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const { p } = useStage(ref)
  const [dist, setDist] = useState(0)
  useEffect(() => {
    // How far the track must slide so its last card ends inside the screen.
    // Re-measured whenever the track, the window or the fonts change size.
    const el = track.current
    if (!el) return
    const measure = () => setDist(Math.max(0, el.scrollWidth - window.innerWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    Array.from(el.children).forEach((c) => ro.observe(c))
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    return () => { ro.disconnect(); window.removeEventListener('resize', measure) }
  }, [])
  // hold on the intro for the first 10% of the scroll, finish by 90% so the last card rests in view
  const shift = -seg(p, 0.1, 0.9) * dist
  const ordered = [...roles].reverse()

  return (
    <section ref={ref} className="scene exp" id="experience" data-jump="0.04" data-nav="experience" style={{ height: '420vh' }} aria-labelledby="exp-title">
      <div className="stage exp-stage">
        <div className="exp-line" aria-hidden><b style={{ transform: `scaleX(${p})` }} /></div>
        <div className="exp-track" ref={track} style={{ transform: `translate3d(${shift}px, 0, 0)` }}>
          <article className="exp-card exp-intro">
            <h2 id="exp-title">Three roles, each one further down the stack.</h2>
            <p>Interfaces first, then the APIs and databases behind them, now the AI on top. Keep scrolling to walk through it.</p>
            <div className="exp-legend">
              {LAYERS.map((l, k) => <span key={l} className={`lg lg${k}`}><i />{l}</span>)}
            </div>
          </article>

          {ordered.map((r, k) => (
            <article key={r.company} className="exp-card">
              <div className="exp-when">{r.start} – {r.end}</div>
              <h3>{r.title}</h3>
              <p className="exp-co"><LuBuilding2 aria-hidden /> {r.company}, {r.place}</p>
              <div className="exp-layers" aria-label={`Layers: ${r.layers.join(', ')}`}>
                {LAYERS.map((l, j) => (
                  <span key={l} className={r.layers.includes(l) ? `on lg${j}` : ''}>{l}</span>
                ))}
              </div>
              <p className="exp-sum">{r.summary}</p>
              <ul className="points">
                {r.points.slice(0, k === 2 ? 5 : 4).map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              <div className="exp-tech">{r.stack.slice(0, 7).map((s) => <TechTag key={s} name={s} />)}</div>
            </article>
          ))}

          <article className="exp-card exp-next">
            <span className="exp-when">Next</span>
            <h3>Your team?</h3>
            <p>I'm looking for a full-stack or backend role where real-time systems and AI matter.</p>
            <a className="btn btn-primary" href={`mailto:${profile.email}`}><LuMail aria-hidden /> Email me <LuArrowRight aria-hidden /></a>
          </article>
        </div>
      </div>
    </section>
  )
}

/** Stack: each layer flies in from alternating sides and settles into a stack. */
export function StackScene() {
  const ref = useRef<HTMLElement>(null)
  const { p } = useStage(ref)
  return (
    <section ref={ref} className="scene stack-scene" id="stack" data-jump="0.9" data-nav="stack" style={{ height: '260vh' }} aria-labelledby="stack-title">
      <div className="stage ss-stage">
        <h2 id="stack-title" className="ss-title" style={{ opacity: ease(seg(p, 0, 0.1)) }}>The tools, by the layer they live in.</h2>
        <div className="ss-rows">
          {stack.map((s, k) => {
            const v = ease(seg(p, 0.08 + k * 0.1, 0.26 + k * 0.1))
            const from = k % 2 ? 1 : -1
            return (
              <div key={s.layer} className="ss-row" style={{ opacity: v, transform: `translateX(${(1 - v) * from * 50}vw) rotate(${(1 - v) * from * 3}deg)` }}>
                <div className="ss-label">
                  <b>{s.layer}</b>
                  <small>{s.note}</small>
                </div>
                <div className="ss-tags">
                  {s.items.map((it, j) => {
                    const t = ease(seg(p, 0.2 + k * 0.1 + j * 0.012, 0.3 + k * 0.1 + j * 0.012))
                    return <span key={it} style={{ opacity: t, transform: `scale(${0.7 + t * 0.3})` }}><TechTag name={it} /></span>
                  })}
                </div>
              </div>
            )
          })}
        </div>
        <div className="ss-edu" style={{ opacity: ease(seg(p, 0.72, 0.85)) }}>
          {education.map((e, i) => (
            <div key={e.school}>
              {i === 0 ? <LuGraduationCap aria-hidden /> : <LuSchool aria-hidden />}
              <span><b>{e.school}</b><small>{e.detail} · {e.place}, {e.years}</small></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
