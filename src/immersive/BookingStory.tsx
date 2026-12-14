import { AnimatePresence, motion } from 'motion/react'
import { useRef } from 'react'
import type { IconType } from 'react-icons'
import { LuBrainCircuit, LuDatabase, LuLayoutDashboard, LuRadio, LuServer, LuSmartphone } from 'react-icons/lu'
import { SiWhatsapp } from 'react-icons/si'
import { TechTag } from '../components/TechTag'
import { clamp, ease, seg, useStage } from './stage'

type Id = 'app' | 'wa' | 'web' | 'ws' | 'api' | 'ai' | 'mongo' | 'sql'

const NODES: Record<Id, { x: number; y: number; label: string; tech: string; icon: IconType; color: string }> = {
  app: { x: 100, y: 70, label: 'Customer app', tech: 'React Native', icon: LuSmartphone, color: '#ffb27a' },
  wa: { x: 100, y: 200, label: 'WhatsApp', tech: 'Meta Cloud API', icon: SiWhatsapp, color: '#25d366' },
  web: { x: 100, y: 330, label: 'Ops dashboard', tech: 'React, Next.js', icon: LuLayoutDashboard, color: '#8ec0ff' },
  ws: { x: 340, y: 70, label: 'Live updates', tech: 'Socket.IO', icon: LuRadio, color: '#ff9f7a' },
  api: { x: 340, y: 250, label: 'Server', tech: 'Node.js, Express', icon: LuServer, color: '#eaf1f8' },
  ai: { x: 580, y: 70, label: 'AI brain', tech: 'OpenAI, LangChain', icon: LuBrainCircuit, color: '#c9b8ff' },
  mongo: { x: 580, y: 200, label: 'Database', tech: 'MongoDB', icon: LuDatabase, color: '#7ee2b0' },
  sql: { x: 580, y: 330, label: 'Worker database', tech: 'MySQL', icon: LuDatabase, color: '#7ec8ff' },
}
const EDGES: [Id, Id][] = [
  ['app', 'api'], ['wa', 'api'], ['web', 'api'], ['app', 'ws'], ['web', 'ws'], ['api', 'ws'],
  ['api', 'ai'], ['api', 'mongo'], ['api', 'sql'],
]
const key = (a: Id, b: Id) => [a, b].sort().join('-')
function curve(a: Id, b: Id) {
  const p0 = NODES[a], p3 = NODES[b], mx = (p0.x + p3.x) / 2
  return { p0, p1: { x: mx, y: p0.y }, p2: { x: mx, y: p3.y }, p3 }
}
function at(c: ReturnType<typeof curve>, t: number) {
  const u = 1 - t, a = u * u * u, b = 3 * u * u * t, d = 3 * u * t * t, e = t * t * t
  return { x: a * c.p0.x + b * c.p1.x + d * c.p2.x + e * c.p3.x, y: a * c.p0.y + b * c.p1.y + d * c.p2.y + e * c.p3.y }
}
const pathD = (a: Id, b: Id) => {
  const c = curve(a, b)
  return `M${c.p0.x} ${c.p0.y} C${c.p1.x} ${c.p1.y} ${c.p2.x} ${c.p2.y} ${c.p3.x} ${c.p3.y}`
}

const STEPS: { node: Id; title: string; detail: string; tech: string; bubble: string }[] = [
  { node: 'app', title: 'A customer taps Book.', detail: 'One tap in the React Native app. Redux already has their address and the service they want.', tech: 'React Native', bubble: 'Book tapped' },
  { node: 'api', title: 'My server checks it.', detail: 'The Express API checks who they are, validates the request and works out the price.', tech: 'Node.js', bubble: 'Checking…' },
  { node: 'mongo', title: 'The booking is saved.', detail: 'It is written to MongoDB with its status, so nothing gets lost.', tech: 'MongoDB', bubble: 'Saved' },
  { node: 'api', title: 'The server confirms.', detail: '201 Created goes back to the app, and a job is queued to find a worker.', tech: 'REST APIs', bubble: '201 Created' },
  { node: 'ws', title: 'Everyone is told, instantly.', detail: 'A WebSocket event pushes the news out. Nobody has to refresh anything.', tech: 'Socket.IO', bubble: 'booking.created' },
  { node: 'web', title: 'The team sees it live.', detail: 'It appears on the ops dashboard the moment it exists. From the socket to the screen.', tech: 'Next.js', bubble: 'New booking!' },
]
const N = STEPS.length

export function BookingStory() {
  const ref = useRef<HTMLElement>(null)
  const { p } = useStage(ref)

  // each step: read the caption, then the request travels to the next part
  const raw = clamp(p * 1.06) * N
  const i = Math.min(N - 1, Math.floor(raw))
  const f = raw - i
  const travel = i < N - 1 ? ease(seg(f, 0.5, 0.95)) : 0
  const from = STEPS[i].node
  const to = STEPS[Math.min(N - 1, i + 1)].node
  const pos = travel > 0 ? at(curve(from, to), travel) : NODES[from]
  const visited = new Set(STEPS.slice(0, i + 1).map((s) => s.node))
  const doneEdges = new Set<string>()
  for (let k = 0; k < i; k++) doneEdges.add(key(STEPS[k].node, STEPS[k + 1].node))
  const live = i < N - 1 && travel > 0 ? key(from, to) : ''
  const enter = seg(p, 0, 0.08)

  return (
    <section ref={ref} className="scene story-scene" id="story" data-jump="0.02" style={{ height: '560vh' }} aria-label="Follow one booking through a system I built">
      <div className="stage story-stage">
        <motion.div className="story-copy" style={{ opacity: enter, x: (1 - enter) * -40 }}>
          <p className="story-kicker">Follow one booking through a system I built</p>
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -24, filter: 'blur(6px)' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="story-title">{STEPS[i].title}</h2>
              <p className="story-detail">{STEPS[i].detail}</p>
              <TechTag name={STEPS[i].tech} />
            </motion.div>
          </AnimatePresence>
          <ol className="story-rail" aria-hidden>
            {STEPS.map((_, k) => (
              <li key={k} className={k < i ? 'done' : k === i ? 'now' : ''}>
                <span style={k === i ? { ['--f' as string]: `${f * 100}%` } : undefined} />
              </li>
            ))}
          </ol>
        </motion.div>

        <motion.div className="story-map" style={{ opacity: enter, scale: 0.9 + enter * 0.1 }}>
          <svg viewBox="0 0 680 400" role="img" aria-label="Diagram of the customer app, WhatsApp and ops dashboard talking to a server, live updates, an AI brain and two databases.">
            <text className="sz" x="100" y="20" textAnchor="middle">What people use</text>
            <text className="sz" x="340" y="20" textAnchor="middle">What I build behind it</text>
            <text className="sz" x="580" y="20" textAnchor="middle">Data and AI</text>
            {EDGES.map(([a, b]) => {
              const k = key(a, b)
              return <path key={k} d={pathD(a, b)} className={`sedge${doneEdges.has(k) ? ' done' : ''}${live === k ? ' live' : ''}`} />
            })}
            {(Object.keys(NODES) as Id[]).map((id) => {
              const n = NODES[id]
              const Icon = n.icon
              const now = STEPS[i].node === id && travel === 0
              return (
                <g key={id} className={`snode${visited.has(id) ? ' seen' : ''}${now ? ' now' : ''}`} transform={`translate(${n.x} ${n.y})`}>
                  <rect className="snode-ring" x="-84" y="-30" width="168" height="60" rx="14" />
                  <rect className="snode-box" x="-78" y="-24" width="156" height="48" rx="11" />
                  <Icon x={-68} y={-10} size={20} color={n.color} />
                  <text className="snode-label" x="-40" y="-2">{n.label}</text>
                  <text className="snode-tech" x="-40" y="14">{n.tech}</text>
                </g>
              )
            })}
            <g transform={`translate(${pos.x} ${pos.y})`} className="spacket">
              <circle r="16" className="spacket-glow" />
              <circle r="7" className="spacket-dot" />
            </g>
            {travel === 0 && (
              <g transform={`translate(${NODES[from].x} ${NODES[from].y - 50})`} className="sbubble">
                <rect x={-(STEPS[i].bubble.length * 4.2 + 14)} y="-13" width={STEPS[i].bubble.length * 8.4 + 28} height="26" rx="13" />
                <text textAnchor="middle" y="5">{STEPS[i].bubble}</text>
              </g>
            )}
          </svg>
        </motion.div>
      </div>
    </section>
  )
}
