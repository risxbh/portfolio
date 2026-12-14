import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { LuBriefcase, LuDownload, LuMail, LuRocket, LuServer, LuSmartphone, LuZap } from 'react-icons/lu'
import { Mark } from '../components/Mark'
import { profile } from '../data'
import { useStage } from './stage'

const GLYPHS = '01<>/{}[]=+*#$%&;:ABCDEFXYZ'

/** Text that decodes from scrambled code characters into the real words, left to right. */
function Decode({ text, delay = 0, onDone }: { text: string; delay?: number; onDone?: () => void }) {
  const [out, setOut] = useState<{ ch: string; live: boolean }[]>(() => text.split('').map(() => ({ ch: ' ', live: false })))
  useEffect(() => {
    let raf = 0
    const start = performance.now() + delay
    const D = 1100
    const tick = (now: number) => {
      const t = (now - start) / D
      const n = text.length
      const next = text.split('').map((c, i) => {
        if (c === ' ') return { ch: ' ', live: false }
        const at = i / n
        if (t >= at + 0.22) return { ch: c, live: false }
        if (t >= at - 0.08) return { ch: GLYPHS[Math.floor(Math.random() * GLYPHS.length)], live: true }
        return { ch: ' ', live: false }
      })
      setOut(next)
      if (t < 1.25) raf = requestAnimationFrame(tick)
      else { setOut(text.split('').map((c) => ({ ch: c, live: false }))); onDone?.() }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  return (
    <span className="decode" aria-hidden>
      {out.map((o, i) => <span key={i} className={o.live ? 'g' : undefined}>{o.ch}</span>)}
    </span>
  )
}

type Wire = { d: string; a: { x: number; y: number }; b: { x: number; y: number } }

/**
 * Opening scene. On arrival the headline decodes, a cable draws in from the
 * edge of the drawing, plugs into the socket and loops down to the screen,
 * and packets keep flowing along it. Scrolling pulls the two lines apart
 * and fills the gap with who Risabh is.
 */
export function IntroScene() {
  const ref = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const sockRef = useRef<HTMLSpanElement>(null)
  const screenRef = useRef<HTMLSpanElement>(null)
  const { mv } = useStage(ref)
  const [wire, setWire] = useState<Wire | null>(null)
  const [decoded, setDecoded] = useState(false)

  // scroll choreography
  const topY = useTransform(mv, [0, 0.45], ['0vh', '-28vh'])
  const botY = useTransform(mv, [0, 0.45], ['0vh', '30vh'])
  const lineScale = useTransform(mv, [0, 0.45], [1, 0.5])
  const midOpacity = useTransform(mv, [0.2, 0.42], [0, 1])
  const midScale = useTransform(mv, [0.2, 0.45], [0.9, 1])
  const midBlur = useTransform(mv, [0.2, 0.42], ['blur(8px)', 'blur(0px)'])
  const connector = useTransform(mv, [0.15, 0.45], [0, 1])
  const packet = useTransform(mv, [0.45, 0.95], ['0%', '100%'])
  const packetOpacity = useTransform(mv, [0.42, 0.48, 0.92, 0.98], [0, 1, 1, 0])
  const landing = useTransform(mv, [0, 0.09], [1, 0])

  // a little depth: the two lines drift apart with the cursor
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 60, damping: 18 })
  const sy = useSpring(py, { stiffness: 60, damping: 18 })
  const x1 = useTransform(sx, (v) => v * -14)
  const y1 = useTransform(sy, (v) => v * -8)
  const x2 = useTransform(sx, (v) => v * 14)
  const y2 = useTransform(sy, (v) => v * 8)
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      px.set(e.clientX / window.innerWidth - 0.5)
      py.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [px, py])

  // route the cable from the edge of the drawing, into the socket, down to the screen
  useEffect(() => {
    const route = () => {
      const st = stageRef.current?.getBoundingClientRect()
      const s = sockRef.current?.getBoundingClientRect()
      const k = screenRef.current?.getBoundingClientRect()
      if (!st || !s || !k || window.scrollY > window.innerHeight * 0.3) return
      const a = { x: s.left + s.width / 2 - st.left, y: s.top + s.height / 2 - st.top }
      const b = { x: k.left + k.width / 2 - st.left, y: k.top + k.height / 2 - st.top }
      const lift = Math.max(60, s.height * 1.4)
      const out = Math.max(90, (st.width - a.x) * 0.55)
      const d = [
        `M -20 ${a.y - lift}`,
        `L ${a.x - lift} ${a.y - lift}`,
        `Q ${a.x} ${a.y - lift} ${a.x} ${a.y - s.height / 2 - 6}`,
        `M ${a.x} ${a.y + s.height / 2 + 6}`,
        `C ${a.x + out} ${a.y + s.height * 1.2}, ${b.x + out} ${b.y - k.height * 1.2}, ${b.x} ${b.y - k.height / 2 - 6}`,
      ].join(' ')
      setWire({ d, a, b })
    }
    route()
    const t = window.setTimeout(route, 1500)
    document.fonts?.ready.then(route)
    window.addEventListener('resize', route)
    return () => { window.clearTimeout(t); window.removeEventListener('resize', route) }
  }, [decoded])

  return (
    <section ref={ref} className="scene intro" id="top" data-jump="0" style={{ height: '280vh' }}>
      <div className="stage intro-stage" ref={stageRef}>
        <span className="scan" aria-hidden />

        {/* the drawing around the headline, only on the landing view */}
        <motion.div className="intro-draft" style={{ opacity: landing }} aria-hidden>
          {wire && (
            <svg className="intro-cable" width="100%" height="100%">
              <path id="cable" d={wire.d} pathLength={1} className="cable-line" />
              <path d={wire.d} pathLength={1} className="cable-glow" />
              {[0, 0.8, 1.6].map((b) => (
                <circle key={b} r="5" className="cable-packet">
                  <animateMotion dur="2.4s" begin={`${2.2 + b}s`} repeatCount="indefinite" rotate="auto">
                    <mpath href="#cable" />
                  </animateMotion>
                </circle>
              ))}
            </svg>
          )}
          {wire && (
            <>
              <span className="note n-sock" style={{ left: wire.a.x, top: wire.a.y }}>socket.on('booking')</span>
              <span className="note n-screen" style={{ left: wire.b.x, top: wire.b.y }}>render(&lt;Live /&gt;)</span>
            </>
          )}
          <span className="crop c1" /><span className="crop c2" /><span className="crop c3" /><span className="crop c4" />
          <span className="fig">Fig. 01: one request, socket to screen</span>
        </motion.div>

        <motion.h1 className="intro-line l1" style={{ y: topY, scale: lineScale }} aria-label="From the socket to the screen.">
          <motion.span className="intro-inner" style={{ x: x1, y: y1 }}>
            <Decode text="From the socket" onDone={() => setDecoded(true)} />
            <span className="intro-icon sock" ref={sockRef} aria-hidden><LuServer /></span>
          </motion.span>
        </motion.h1>

        <motion.div className="intro-mid" style={{ opacity: midOpacity, scale: midScale, filter: midBlur }}>
          {[0, 1].map((side) => (
            <span key={side} className={`intro-wire w${side}`} aria-hidden>
              <motion.span className="intro-wire-fill" style={{ scaleY: connector }} />
              <motion.span className="intro-packet" style={{ top: packet, opacity: packetOpacity }} />
            </span>
          ))}
          <p className="intro-lead">
            I'm Risabh. I build both halves of an app: the <Mark c="#6FA8FF">servers</Mark> you never see and
            the <Mark c="#FF7A3D">screens</Mark> you tap.
          </p>
          <ul className="hero-facts intro-facts">
            <li><span className="hf-icon" style={{ ['--c' as string]: '#6FA8FF' }}><LuBriefcase aria-hidden /></span><span><b>3+ years</b> full-stack</span></li>
            <li><span className="hf-icon" style={{ ['--c' as string]: '#FF7A3D' }}><LuZap aria-hidden /></span><span><b>Real-time</b> and <b>AI</b></span></li>
            <li><span className="hf-icon" style={{ ['--c' as string]: '#EAF1F8' }}><LuRocket aria-hidden /></span><span>Now at <b>Broomees</b>, New Delhi</span></li>
          </ul>
          <div className="hero-cta">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}><LuMail aria-hidden /> Email me</a>
            <a className="btn btn-ghost" href={profile.resume} download><LuDownload aria-hidden /> Download résumé</a>
          </div>
        </motion.div>

        <motion.p className="intro-line l2" style={{ y: botY, scale: lineScale }} aria-hidden>
          <motion.span className="intro-inner" style={{ x: x2, y: y2 }}>
            <Decode text="to the screen." delay={350} />
            <span className={`intro-icon screen${decoded ? ' on' : ''}`} ref={screenRef}><LuSmartphone /></span>
          </motion.span>
        </motion.p>

        <motion.div className="scroll-cue" style={{ opacity: landing }} aria-hidden>
          <span className="wheel"><i /></span>
          Scroll to follow a request
        </motion.div>
      </div>
    </section>
  )
}
