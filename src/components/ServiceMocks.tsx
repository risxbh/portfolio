import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import {
  LuBadgeCheck, LuCalendarClock, LuCheck, LuChevronDown, LuCreditCard, LuLock, LuMapPin, LuPhone, LuSearch,
  LuShieldCheck, LuStar, LuWallet,
} from 'react-icons/lu'

/** Milliseconds into a repeating loop, ticking only while the element is on screen. */
function useLoop(period: number, settle: number, progress?: number, span = period) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-10% 0px' })
  const reduce = useReducedMotion()
  const [t, setT] = useState(reduce ? settle : 0)
  useEffect(() => {
    if (!inView || reduce || progress !== undefined) return
    const start = performance.now() - t
    const id = window.setInterval(() => setT((performance.now() - start) % period), 50)
    return () => window.clearInterval(id)
  }, [inView, reduce, period, progress])
  if (progress !== undefined) return { ref, t: Math.max(0, Math.min(1, progress)) * span }
  return { ref, t }
}

/* ======================= BroomIT: live job tracker ======================= */

const TASKS = ['Brooming + Mopping', 'Dishes', 'Dusting', 'Bathroom cleaning']
const PICKED = [0, 1, 2]
const STEPS = ['Booked', 'Helper assigned', 'On the way', 'Here']

// timeline (ms)
const PICK_END = 2600, SEARCH_END = 4600, ASSIGN_END = 5600, TRAVEL_END = 11600, LOOP = 14000

// route from the helper to the customer's home, on a little street grid
const ROUTE: [number, number][] = [[14, 250], [44, 250], [44, 160], [116, 160], [116, 70], [172, 70]]
const SEGS = ROUTE.slice(1).map((p, i) => Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1]))
const TOTAL = SEGS.reduce((a, b) => a + b, 0)
function along(f: number): [number, number] {
  let d = f * TOTAL
  for (let i = 0; i < SEGS.length; i++) {
    if (d <= SEGS[i]) {
      const k = d / SEGS[i]
      return [ROUTE[i][0] + (ROUTE[i + 1][0] - ROUTE[i][0]) * k, ROUTE[i][1] + (ROUTE[i + 1][1] - ROUTE[i][1]) * k]
    }
    d -= SEGS[i]
  }
  return ROUTE[ROUTE.length - 1]
}
const ROUTE_D = 'M' + ROUTE.map((p) => p.join(' ')).join(' L')

export function BroomitTracker({ progress }: { progress?: number } = {}) {
  const { ref, t } = useLoop(LOOP, TRAVEL_END + 500, progress, TRAVEL_END + 1200)
  const phase = t < PICK_END ? 0 : t < SEARCH_END ? 1 : t < ASSIGN_END ? 2 : t < TRAVEL_END ? 3 : 4
  const travel = phase < 3 ? 0 : phase === 4 ? 1 : (t - ASSIGN_END) / (TRAVEL_END - ASSIGN_END)
  const eta = Math.max(1, Math.ceil(15 * (1 - travel)))
  const [wx, wy] = along(travel)
  const picked = (i: number) => PICKED.includes(i) && t > 400 + PICKED.indexOf(i) * 650
  const step = phase <= 1 ? 0 : phase === 2 ? 1 : phase === 3 ? 2 : 3

  const headline = ['Pick what you need', 'Finding the nearest helper…', 'Sunita is on it', `Arriving in ${eta} min`, 'Your helper is here'][phase]
  const sub = [
    'Book an hourly helper, now or later.',
    'Checking verified helpers within 2 km',
    'A verified helper close to you',
    'Live location, updated every few seconds',
    'Right on time. Pay as you go.',
  ][phase]

  return (
    <div className="mock bit" ref={ref} aria-hidden>
      <div className="bit-head">
        <img src="./work/broomit-color.svg" alt="" />
        <div>
          <b>BroomIT</b>
          <small>Help in 15 minutes, one tap away</small>
        </div>
        <span className="bit-pill"><LuWallet /> Pay as you go</span>
      </div>

      <div className="bit-body">
        <div className="bit-map">
          <svg viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice">
            <rect width="200" height="300" fill="#e9eef3" />
            <rect x="54" y="80" width="52" height="70" rx="6" fill="#dfe5ec" />
            <rect x="126" y="170" width="64" height="70" rx="6" fill="#d5ecd6" />
            <rect x="54" y="170" width="52" height="70" rx="6" fill="#dfe5ec" />
            <rect x="4" y="80" width="30" height="70" rx="6" fill="#dfe5ec" />
            <rect x="126" y="80" width="64" height="70" rx="6" fill="#dfe5ec" />
            <rect x="54" y="4" width="52" height="56" rx="6" fill="#dfe5ec" />
            {[70, 160, 250].map((y) => <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="#fff" strokeWidth="10" />)}
            {[44, 116, 172].map((x) => <line key={x} y1="0" y2="300" x1={x} x2={x} stroke="#fff" strokeWidth="10" />)}

            {/* other helpers nearby while searching */}
            {phase === 1 && [[44, 110], [116, 280], [172, 200], [80, 70], [150, 250]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="4" fill="#9aa6b8" opacity={0.5 + 0.5 * Math.sin(t / 200 + i)} />
            ))}

            <path d={ROUTE_D} fill="none" stroke="#f2a516" strokeWidth="3" strokeDasharray="4 5" opacity={phase >= 2 ? 0.55 : 0} />
            <path
              d={ROUTE_D} fill="none" stroke="#f07a1a" strokeWidth="3.5" strokeLinecap="round"
              strokeDasharray={TOTAL} strokeDashoffset={TOTAL * (1 - travel)} opacity={phase >= 3 ? 1 : 0}
            />

            {/* home pin + search radar */}
            <g transform="translate(172 70)">
              {phase === 1 && [0, 1, 2].map((i) => {
                const k = ((t / 1400 + i / 3) % 1)
                return <circle key={i} r={8 + k * 80} fill="none" stroke="#f07a1a" strokeWidth="1.5" opacity={0.6 * (1 - k)} />
              })}
              <circle r="11" fill="#0f1a2e" />
              <path d="M-5 1 L0 -4 L5 1 V6 H-5 Z" fill="#fff" />
            </g>

            {/* helper */}
            {phase >= 2 && (
              <g transform={`translate(${wx} ${wy})`}>
                <circle r="13" fill="#f07a1a" opacity="0.18" />
                <circle r="9" fill="#f07a1a" stroke="#fff" strokeWidth="2" />
                <text y="3.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">S</text>
              </g>
            )}
          </svg>
          <span className="bit-eta" data-on={phase === 3 || phase === 4}>
            {phase === 4 ? <><LuCheck /> Arrived</> : <>{eta} min</>}
          </span>
        </div>

        <div className="bit-panel">
          <div className="bit-status">
            <AnimatePresence mode="wait">
              <motion.div key={phase === 3 ? 'travel' : phase} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
                <b>{headline}</b>
                <small>{sub}</small>
              </motion.div>
            </AnimatePresence>
          </div>

          <ul className="bit-tasks">
            {TASKS.map((task, i) => (
              <li key={task} className={picked(i) ? 'on' : ''}>
                <span className="bit-tick">{picked(i) && <LuCheck />}</span>
                {task}
              </li>
            ))}
          </ul>

          <div className={`bit-helper${phase >= 2 ? ' on' : ''}`}>
            <span className="bit-av">S</span>
            <div>
              <b>Sunita <LuBadgeCheck /></b>
              <small><LuStar /> 4.8 · Police verified</small>
            </div>
            <span className="bit-call"><LuPhone /></span>
          </div>

          <ol className="bit-steps">
            {STEPS.map((s, i) => (
              <li key={s} className={i < step || phase === 4 ? 'done' : i === step ? 'now' : ''}>
                <span />{s}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

/* ======================= Broomees website ======================= */

const SCENES = [
  { svc: 'All-rounder', city: 'South Delhi', icon: 'allRounder-color' },
  { svc: 'Cook', city: 'Noida', icon: 'cooks-color' },
  { svc: 'Babysitter', city: 'Gurugram', icon: 'babysitter-color' },
]
const RAIL = [
  ['cooks-color', 'Cooks'], ['allRounder-color', 'All-rounder'], ['babysitter-color', 'Babysitter'],
  ['24hrs-color', '24 hr maid'], ['elderCare-color', 'Elderly care'], ['broomit-color', 'BroomIT'],
]
const FLOW = [
  { icon: LuMapPin, label: 'Address' },
  { icon: LuCalendarClock, label: 'Shift' },
  { icon: LuCreditCard, label: 'Pay' },
  { icon: LuCheck, label: 'Booked' },
]
const SCENE_MS = 5200

export function SiteMock({ progress }: { progress?: number } = {}) {
  const { ref, t } = useLoop(SCENE_MS * SCENES.length, SCENE_MS - 200, progress, SCENE_MS * SCENES.length - 1)
  const i = Math.floor(t / SCENE_MS) % SCENES.length
  const local = t % SCENE_MS
  const scene = SCENES[i]
  const typed = scene.svc.slice(0, Math.ceil(Math.min(1, local / 700) * scene.svc.length))
  const pressed = local > 1300 && local < 1650
  const flowStep = local < 1700 ? -1 : Math.min(FLOW.length - 1, Math.floor((local - 1700) / 750))

  return (
    <div className="mock site" ref={ref} aria-hidden>
      <div className="win-bar">
        <span /><span /><span />
        <em className="url"><LuLock /> broomees.com</em>
      </div>
      <div className="site-sale">Sale: booking fee waived</div>
      <div className="site-nav">
        <img src="./work/broomees-icon.png" alt="" />
        <b>Broomees</b>
        <span>Services <LuChevronDown /></span>
        <span>Pricing</span>
        <span className="hot">BroomIT</span>
        <span>Reviews</span>
        <em>Log in</em>
      </div>

      <div className="site-hero">
        <h4>India's <i>trusted</i> home makers.</h4>
        <p>The simplest way to get your life in order, with the right domestic help.</p>
        <div className="site-search">
          <span className="lbl">I need</span>
          <span className="sel">{typed}<b className="caret" /> <LuChevronDown /></span>
          <span className="lbl">in</span>
          <span className="sel"><LuMapPin /> {scene.city}</span>
          <span className={`go${pressed ? ' pressed' : ''}`}><LuSearch /> Find help</span>
        </div>
      </div>

      <div className="site-rail">
        {RAIL.map(([f, l]) => (
          <div key={f} className={`svc2${f === scene.icon ? ' on' : ''}`}>
            <img src={`./work/${f}.svg`} alt="" />
            <span>{l}</span>
          </div>
        ))}
      </div>

      <div className="site-flow">
        <div className="sf-steps">
          {FLOW.map((s, k) => {
            const Icon = s.icon
            return (
              <div key={s.label} className={`sf${k < flowStep ? ' done' : ''}${k === flowStep ? ' now' : ''}`}>
                <span className="sf-dot"><Icon /></span>
                <span>{s.label}</span>
              </div>
            )
          })}
          <span className="sf-bar" style={{ ['--p' as string]: `${(Math.max(0, flowStep) / (FLOW.length - 1)) * 100}%` }} />
        </div>
        <div className={`sf-price${flowStep >= 2 ? ' on' : ''}`}>
          <LuShieldCheck /> Price checked on the server
        </div>
      </div>
    </div>
  )
}
