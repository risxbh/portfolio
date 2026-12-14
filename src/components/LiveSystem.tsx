import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { IconType } from 'react-icons'
import {
  LuBrainCircuit, LuCalendarCheck, LuCheck, LuDatabase, LuLayoutDashboard, LuMessageCircle, LuPointer, LuRadio,
  LuReceipt, LuServer, LuSmartphone, LuTerminal, LuUserSearch, LuListOrdered,
} from 'react-icons/lu'
import { SiWhatsapp } from 'react-icons/si'

/**
 * A working, self-explaining model of the kind of system Risabh builds.
 * A request travels node to node; each node shows a speech bubble as the
 * request reaches it, and a narration panel explains every step in plain
 * English. Visitors can start a scenario themselves.
 */

type NodeId = 'app' | 'wa' | 'web' | 'ws' | 'api' | 'ai' | 'mongo' | 'sql'

const NODES: Record<NodeId, { x: number; y: number; label: string; tech: string; icon: IconType; color: string }> = {
  app: { x: 92, y: 62, label: 'Customer app', tech: 'React Native', icon: LuSmartphone, color: '#f07a1a' },
  wa: { x: 92, y: 190, label: 'WhatsApp', tech: 'Meta Cloud API', icon: SiWhatsapp, color: '#25d366' },
  web: { x: 92, y: 318, label: 'Admin dashboard', tech: 'React, Next.js', icon: LuLayoutDashboard, color: '#8ea0ff' },
  ws: { x: 330, y: 62, label: 'Live updates', tech: 'WebSockets', icon: LuRadio, color: '#ff8fb1' },
  api: { x: 330, y: 230, label: 'Server', tech: 'Node.js, NestJS', icon: LuServer, color: '#ffffff' },
  ai: { x: 568, y: 62, label: 'AI brain', tech: 'OpenAI, LangChain', icon: LuBrainCircuit, color: '#c9a7ff' },
  mongo: { x: 568, y: 190, label: 'Database', tech: 'MongoDB', icon: LuDatabase, color: '#7ee2b0' },
  sql: { x: 568, y: 318, label: 'Worker database', tech: 'PostgreSQL, MySQL', icon: LuDatabase, color: '#7ec8ff' },
}

const EDGES: [NodeId, NodeId][] = [
  ['app', 'api'], ['wa', 'api'], ['web', 'api'],
  ['app', 'ws'], ['web', 'ws'], ['api', 'ws'],
  ['api', 'ai'], ['api', 'mongo'], ['api', 'sql'],
]

const edgeKey = (a: NodeId, b: NodeId) => [a, b].sort().join('-')

type Pt = { x: number; y: number }
function curve(a: NodeId, b: NodeId) {
  const p0 = NODES[a], p3 = NODES[b]
  const mx = (p0.x + p3.x) / 2
  return { p0, p1: { x: mx, y: p0.y }, p2: { x: mx, y: p3.y }, p3 }
}
function bezier(c: ReturnType<typeof curve>, t: number): Pt {
  const u = 1 - t
  const a = u * u * u, b = 3 * u * u * t, d = 3 * u * t * t, e = t * t * t
  return { x: a * c.p0.x + b * c.p1.x + d * c.p2.x + e * c.p3.x, y: a * c.p0.y + b * c.p1.y + d * c.p2.y + e * c.p3.y }
}
function pathD(a: NodeId, b: NodeId) {
  const c = curve(a, b)
  return `M${c.p0.x} ${c.p0.y} C${c.p1.x} ${c.p1.y} ${c.p2.x} ${c.p2.y} ${c.p3.x} ${c.p3.y}`
}

type Kind = 'booking' | 'message' | 'worker' | 'refund'
type Step = { node: NodeId; bubble: string; say: string }
type Flow = { title: string; button: string; icon: IconType; steps: Step[]; log: (n: number) => [string, string] }

const FLOWS: Record<Kind, Flow> = {
  booking: {
    title: 'A customer books a cook',
    button: 'Book a cook',
    icon: LuCalendarCheck,
    steps: [
      { node: 'app', bubble: 'Book tapped', say: 'A customer taps Book in the mobile app.' },
      { node: 'api', bubble: 'Checking…', say: 'My server checks the request and the price.' },
      { node: 'mongo', bubble: 'Saved', say: 'The booking is saved in the database.' },
      { node: 'api', bubble: 'Confirmed', say: 'The server confirms the save.' },
      { node: 'ws', bubble: 'Pushing live', say: 'The live-update hub is told straight away.' },
      { node: 'web', bubble: 'New booking!', say: 'The team sees it on their dashboard instantly, no refresh.' },
    ],
    log: (n) => [`POST /v1/bookings 201  booking #${n}`, `dashboard live with #${n}`],
  },
  message: {
    title: 'A customer asks on WhatsApp',
    button: 'Ask on WhatsApp',
    icon: LuMessageCircle,
    steps: [
      { node: 'wa', bubble: '"Is my cook coming?"', say: 'A customer sends a question on WhatsApp.' },
      { node: 'api', bubble: 'Received', say: 'My server receives it and opens a ticket.' },
      { node: 'ai', bubble: 'Drafting reply…', say: 'The AI reads the booking and drafts an answer.' },
      { node: 'api', bubble: 'Draft ready', say: 'The server attaches the draft to the ticket.' },
      { node: 'ws', bubble: 'Pushing live', say: 'The live-update hub sends it out.' },
      { node: 'web', bubble: 'Reply suggested', say: 'A support agent sees the message with the AI reply ready to send.' },
    ],
    log: (n) => [`whatsapp.inbound  ticket #${n}`, `ai reply drafted, ticket #${n} routed`],
  },
  worker: {
    title: 'A worker is assigned',
    button: 'Find a worker',
    icon: LuUserSearch,
    steps: [
      { node: 'api', bubble: 'Searching…', say: 'My server looks for a free worker nearby.' },
      { node: 'sql', bubble: 'Match found', say: 'The worker database returns the best match within 3 km.' },
      { node: 'api', bubble: 'Assigned', say: 'The server assigns the worker to the booking.' },
      { node: 'ws', bubble: 'Pushing live', say: 'The live-update hub sends the news out.' },
      { node: 'app', bubble: 'Sunita is coming', say: "The customer's app shows who is coming and when." },
    ],
    log: (n) => [`worker.match  booking #${n}, radius 3 km`, 'worker assigned, push sent'],
  },
  refund: {
    title: 'The team checks a refund',
    button: 'Predict a refund',
    icon: LuReceipt,
    steps: [
      { node: 'web', bubble: 'Refund?', say: 'An agent asks for a refund estimate on the dashboard.' },
      { node: 'api', bubble: 'Collecting data', say: 'My server gathers the booking and payment history.' },
      { node: 'ai', bubble: 'Predicting…', say: 'The AI model predicts a fair refund.' },
      { node: 'api', bubble: '₹640', say: 'The server checks the number against the rules.' },
      { node: 'web', bubble: '92% confident', say: 'The agent sees the estimate and how confident the model is.' },
    ],
    log: (n) => [`refund.predict  booking #${n}`, 'refund estimate ready, 92% confidence'],
  },
}

type LogLine = { id: number; time: string; text: string; done?: boolean; kind: Kind }
type Packet = { c: ReturnType<typeof curve>; t0: number; dur: number; done: () => void }
type Story = { run: number; kind: Kind; at: number; ms?: number }
type Bubble = { id: number; node: NodeId; text: string }

const POOL = 14
const HOP_MS = 680
const AUTO_MS = 5600
const stamp = () => new Date().toTimeString().slice(0, 8)

export function LiveSystem({ running }: { running: boolean }) {
  const packets = useRef<Packet[]>([])
  const heads = useRef<(SVGCircleElement | null)[]>([])
  const halos = useRef<(SVGCircleElement | null)[]>([])
  const nodeEls = useRef<Partial<Record<NodeId, SVGGElement | null>>>({})
  const edgeEls = useRef<Record<string, SVGPathElement | null>>({})
  const edgeLoad = useRef<Record<string, number>>({})
  const counter = useRef(4810)
  const ids = useRef(0)
  const focus = useRef(0)
  const pausedUntil = useRef(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const visible = useRef(true)
  const reduced = useRef(typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  const [story, setStory] = useState<Story | null>(null)
  const [bubbles, setBubbles] = useState<Bubble[]>([])
  const [tab, setTab] = useState<'story' | 'log'>('story')
  const [log, setLog] = useState<LogLine[]>([])
  const [handled, setHandled] = useState(0)
  const [touched, setTouched] = useState(false)

  useEffect(() => {
    let raf = 0
    const tick = (now: number) => {
      const list = packets.current
      for (let i = list.length - 1; i >= 0; i--) {
        if (now - list[i].t0 >= list[i].dur) list.splice(i, 1)[0].done()
      }
      for (let i = 0; i < POOL; i++) {
        const head = heads.current[i], halo = halos.current[i]
        if (!head || !halo) continue
        const p = list[i]
        if (!p) { head.setAttribute('opacity', '0'); halo.setAttribute('opacity', '0'); continue }
        const raw = (now - p.t0) / p.dur
        const t = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2
        const pt = bezier(p.c, t)
        head.setAttribute('cx', String(pt.x)); head.setAttribute('cy', String(pt.y)); head.setAttribute('opacity', '1')
        halo.setAttribute('cx', String(pt.x)); halo.setAttribute('cy', String(pt.y)); halo.setAttribute('opacity', '0.4')
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const pulse = (id: NodeId) => {
    const el = nodeEls.current[id]
    if (!el) return
    el.classList.remove('hit'); el.getBoundingClientRect(); el.classList.add('hit')
  }
  const setEdge = (a: NodeId, b: NodeId, d: number) => {
    const k = edgeKey(a, b)
    edgeLoad.current[k] = Math.max(0, (edgeLoad.current[k] ?? 0) + d)
    edgeEls.current[k]?.classList.toggle('busy', edgeLoad.current[k] > 0)
  }
  const say = (node: NodeId, text: string) => {
    const id = ++ids.current
    setBubbles((b) => [...b.filter((x) => x.node !== node), { id, node, text }])
    window.setTimeout(() => setBubbles((b) => b.filter((x) => x.id !== id)), 1900)
  }

  const run = useCallback((kind: Kind, byUser = false) => {
    const flow = FLOWS[kind]
    const n = ++counter.current
    const runId = ++ids.current
    const began = performance.now()
    focus.current = runId
    if (byUser) { pausedUntil.current = Date.now() + 9000; setTouched(true) }
    setStory({ run: runId, kind, at: 0 })
    const [startLog, endLog] = flow.log(n)
    setLog((l) => [...l.slice(-5), { id: ++ids.current, time: stamp(), text: startLog, kind }])

    const arrive = (i: number) => {
      const step = flow.steps[i]
      pulse(step.node)
      say(step.node, step.bubble)
      if (focus.current === runId) setStory((s) => (s && s.run === runId ? { ...s, at: i } : s))
      if (i === flow.steps.length - 1) {
        const ms = reduced.current ? 64 : Math.round((performance.now() - began) / 24)
        if (focus.current === runId) setStory((s) => (s && s.run === runId ? { ...s, ms } : s))
        setLog((l) => [...l.slice(-5), { id: ++ids.current, time: stamp(), text: `${endLog} (${ms} ms)`, done: true, kind }])
        setHandled((h) => h + 1)
        return
      }
      const a = step.node, b = flow.steps[i + 1].node
      if (reduced.current) return arrive(i + 1)
      setEdge(a, b, 1)
      packets.current.push({ c: curve(a, b), t0: performance.now(), dur: HOP_MS, done: () => { setEdge(a, b, -1); arrive(i + 1) } })
    }
    arrive(0)
  }, [])

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.1 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!running) return
    if (reduced.current) { run('booking'); return }
    const order: Kind[] = ['booking', 'message', 'worker', 'refund']
    let i = 0
    run(order[i++])
    const t = window.setInterval(() => {
      if (!visible.current || document.hidden || Date.now() < pausedUntil.current) return
      run(order[i++ % order.length])
    }, AUTO_MS)
    return () => window.clearInterval(t)
  }, [running, run])

  const flow = story ? FLOWS[story.kind] : null
  const FlowIcon = flow?.icon

  return (
    <div className="console" ref={rootRef}>
      <div className="console-bar">
        <div>
          <span className="console-title"><span className="live-dot" aria-hidden /> How the apps I build work</span>
        </div>
        <span className="console-count">{handled} {handled === 1 ? 'request' : 'requests'}</span>
      </div>

      <svg className="system" viewBox="0 0 660 380" role="img" aria-label="Diagram: a customer app, WhatsApp and an admin dashboard talk to a server, which uses live updates, an AI and two databases. Animated dots show requests moving between them.">
        <defs>
          <pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.06)" />
          </pattern>
          <filter id="glow" x="-200%" y="-200%" width="400%" height="400%"><feGaussianBlur stdDeviation="5" /></filter>
        </defs>
        <rect width="660" height="380" fill="url(#grid)" />
        <text className="zone" x="92" y="18" textAnchor="middle">What people use</text>
        <text className="zone" x="330" y="18" textAnchor="middle">What I build behind it</text>
        <text className="zone" x="568" y="18" textAnchor="middle">Data and AI</text>

        {EDGES.map(([a, b]) => (
          <path key={edgeKey(a, b)} ref={(el) => { edgeEls.current[edgeKey(a, b)] = el }} className="edge" d={pathD(a, b)} />
        ))}

        {Array.from({ length: POOL }).map((_, i) => (
          <g key={i}>
            <circle ref={(el) => { halos.current[i] = el }} r="9" className="packet-halo" filter="url(#glow)" opacity="0" />
            <circle ref={(el) => { heads.current[i] = el }} r="4.5" className="packet" opacity="0" />
          </g>
        ))}

        {(Object.keys(NODES) as NodeId[]).map((id) => {
          const n = NODES[id]
          const Icon = n.icon
          const active = flow?.steps[story!.at]?.node === id
          return (
            <g key={id} ref={(el) => { nodeEls.current[id] = el }} className={`node node-${id}${active ? ' active' : ''}`} transform={`translate(${n.x} ${n.y})`}>
              <rect className="node-ring" x="-74" y="-25" width="148" height="50" rx="12" />
              <rect className="node-box" x="-70" y="-21" width="140" height="42" rx="9" />
              <Icon x={-62} y={-9} size={18} color={n.color} />
              <text className="node-label" x="-38" y="-2">{n.label}</text>
              <text className="node-tech" x="-38" y="13">{n.tech}</text>
            </g>
          )
        })}

        <AnimatePresence>
          {bubbles.map((b) => {
            const n = NODES[b.node]
            const w = Math.max(64, b.text.length * 6.6 + 20)
            const above = n.y > 40
            const y = above ? n.y - 44 : n.y + 30
            const x = Math.min(660 - w / 2 - 4, Math.max(w / 2 + 4, n.x))
            return (
              <motion.g
                key={b.id}
                initial={{ opacity: 0, y: 6, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                style={{ transformBox: 'fill-box', transformOrigin: 'center bottom' }}
              >
                <rect className="bubble-bg" x={x - w / 2} y={y - 12} width={w} height={22} rx={11} />
                <text className="bubble-text" x={x} y={y + 3} textAnchor="middle">{b.text}</text>
              </motion.g>
            )
          })}
        </AnimatePresence>
      </svg>

      <div className="story">
        <div className="story-tabs" role="tablist" aria-label="Explanation view">
          <button role="tab" aria-selected={tab === 'story'} className="story-tab" onClick={() => setTab('story')}><LuListOrdered aria-hidden /> What's happening</button>
          <button role="tab" aria-selected={tab === 'log'} className="story-tab" onClick={() => setTab('log')}><LuTerminal aria-hidden /> Server log</button>
        </div>

        {tab === 'story' ? (
          <div className="story-body" aria-live="polite">
            {flow && FlowIcon && (
              <>
                <div className="story-title"><FlowIcon aria-hidden /> {flow.title}</div>
                <ol className="story-steps">
                  {flow.steps.map((s, i) => {
                    const state = i < story!.at || story!.ms !== undefined ? 'done' : i === story!.at ? 'now' : 'next'
                    return (
                      <li key={i} className={`ss ss-${state}`}>
                        <span className="ss-dot">{state === 'done' ? <LuCheck aria-hidden /> : i + 1}</span>
                        <span>{s.say}</span>
                      </li>
                    )
                  })}
                </ol>
                <AnimatePresence>
                  {story!.ms !== undefined && (
                    <motion.div className="story-done" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      Done in {story!.ms} ms, end to end.
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}
          </div>
        ) : (
          <ol className="log" aria-label="Server log">
            {log.map((l) => (
              <li key={l.id} className={`log-line k-${l.kind}${l.done ? ' done' : ''}`}>
                <span className="log-time">{l.time}</span>
                <span className="log-text">{l.text}</span>
              </li>
            ))}
          </ol>
        )}
      </div>

      <div className="console-actions">
        <span className="try">
          <LuPointer aria-hidden className={touched ? '' : 'nudge'} /> Try it:
        </span>
        {(['booking', 'message', 'worker'] as Kind[]).map((k) => {
          const f = FLOWS[k]
          const Icon = f.icon
          return (
            <button key={k} type="button" className={`chip-btn${story?.kind === k ? ' on' : ''}`} onClick={() => run(k, true)}>
              <Icon aria-hidden /> {f.button}
            </button>
          )
        })}
      </div>
    </div>
  )
}
