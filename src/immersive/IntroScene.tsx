import { motion, useTransform } from 'motion/react'
import { useRef } from 'react'
import { LuBriefcase, LuDownload, LuMail, LuMouse, LuRocket, LuServer, LuSmartphone, LuZap } from 'react-icons/lu'
import { Mark } from '../components/Mark'
import { profile } from '../data'
import { useStage } from './stage'

/**
 * Opening scene. The headline fills the screen; scrolling pulls its two
 * lines apart (the socket rises, the screen sinks) and the space between
 * them fills with who Risabh is. Packets run down the connectors from the
 * socket to the screen.
 */
export function IntroScene() {
  const ref = useRef<HTMLElement>(null)
  const { mv } = useStage(ref)

  const topY = useTransform(mv, [0, 0.45], ['0vh', '-28vh'])
  const botY = useTransform(mv, [0, 0.45], ['0vh', '30vh'])
  const lineScale = useTransform(mv, [0, 0.45], [1, 0.5])
  const midOpacity = useTransform(mv, [0.2, 0.42], [0, 1])
  const midScale = useTransform(mv, [0.2, 0.45], [0.9, 1])
  const midBlur = useTransform(mv, [0.2, 0.42], ['blur(8px)', 'blur(0px)'])
  const wire = useTransform(mv, [0.15, 0.45], [0, 1])
  const packet = useTransform(mv, [0.45, 0.95], ['0%', '100%'])
  const packetOpacity = useTransform(mv, [0.42, 0.48, 0.92, 0.98], [0, 1, 1, 0])
  const cue = useTransform(mv, [0, 0.06], [1, 0])
  const iconOpacity = useTransform(mv, [0.3, 0.45], [0, 1])

  return (
    <section ref={ref} className="scene intro" id="top" data-jump="0" style={{ height: '280vh' }}>
      <div className="stage intro-stage">
        <motion.h1 className="intro-line l1" style={{ y: topY, scale: lineScale }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          <motion.span className="intro-icon" style={{ opacity: iconOpacity }}><LuServer /></motion.span>
          From the socket
        </motion.h1>

        <motion.div className="intro-mid" style={{ opacity: midOpacity, scale: midScale, filter: midBlur }}>
          {[0, 1].map((side) => (
            <span key={side} className={`intro-wire w${side}`} aria-hidden>
              <motion.span className="intro-wire-fill" style={{ scaleY: wire }} />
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

        <motion.p className="intro-line l2" style={{ y: botY, scale: lineScale }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
          to the screen.
          <motion.span className="intro-icon" style={{ opacity: iconOpacity }}><LuSmartphone /></motion.span>
        </motion.p>

        <motion.div className="scroll-cue" style={{ opacity: cue }} aria-hidden>
          <LuMouse /> Scroll to follow a request
        </motion.div>
      </div>
    </section>
  )
}
