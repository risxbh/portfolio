import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { LuBot, LuCheck, LuCheckCheck, LuPhone, LuSearch, LuMapPin, LuCalendarClock, LuCreditCard, LuNavigation } from 'react-icons/lu'
import { SiWhatsapp } from 'react-icons/si'

/** Steps through `total` frames while the element is on screen, then loops. */
function useTicker(total: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-15% 0px' })
  const reduce = useReducedMotion()
  const [step, setStep] = useState(reduce ? total : 0)
  useEffect(() => {
    if (!inView || reduce) return
    const t = window.setInterval(() => setStep((s) => (s >= total + 3 ? 0 : s + 1)), ms)
    return () => window.clearInterval(t)
  }, [inView, reduce, total, ms])
  return { ref, step: Math.min(step, total) }
}

/* ---------------- Broomees Chat ---------------- */

const THREADS = [
  { name: 'Priya Sharma', last: 'Cook aaj nahi aayi', color: '#f07a1a', wa: true, unread: 2 },
  { name: 'Rahul Verma', last: 'Payment done ✓', color: '#0f9b8e', wa: false, unread: 0 },
  { name: 'Anita (worker)', last: 'Kal se join karungi', color: '#e0336f', wa: true, unread: 0 },
  { name: 'Mehta family', last: 'Need a babysitter', color: '#5b45f0', wa: false, unread: 1 },
]

const CHAT = [
  { from: 'them', text: 'Hi, my cook did not come today 😕' },
  { from: 'them', text: 'Booking #BRM-4821' },
  { from: 'ai', text: 'Booking found. Backup cook Sunita is 2 km away and free till 1 pm.' },
  { from: 'me', text: "Sorry about that! Sunita will reach you by 11:30. I've sent her details on WhatsApp." },
  { from: 'them', text: 'Thank you so much 🙏' },
]

export function ChatMock() {
  const { ref, step } = useTicker(CHAT.length, 1500)
  return (
    <div className="mock chat-mock" ref={ref} aria-hidden>
      <div className="win-bar">
        <span /><span /><span />
        <em>Broomees Chat · Live inbox</em>
      </div>
      <div className="chat-body">
        <aside className="chat-list">
          <div className="chat-search"><LuSearch /> Search chats</div>
          {THREADS.map((t, i) => (
            <div key={t.name} className={`chat-row${i === 0 ? ' active' : ''}`}>
              <span className="chat-av" style={{ background: t.color }}>{t.name[0]}</span>
              <span className="chat-meta">
                <b>{t.name}</b>
                <small>{t.last}</small>
              </span>
              {t.wa && <SiWhatsapp className="chat-wa" />}
              {t.unread > 0 && <span className="chat-unread">{t.unread}</span>}
            </div>
          ))}
        </aside>
        <div className="chat-thread">
          <div className="chat-head">
            <span className="chat-av" style={{ background: '#f07a1a' }}>P</span>
            <div><b>Priya Sharma</b><small><SiWhatsapp /> via WhatsApp · ticket #2291</small></div>
          </div>
          <div className="chat-msgs">
            <AnimatePresence initial={false}>
              {CHAT.slice(0, step).map((m, i) => (
                <motion.div
                  key={i}
                  layout
                  initial={{ opacity: 0, y: 14, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                  className={`bubble b-${m.from}`}
                >
                  {m.from === 'ai' && <span className="ai-tag"><LuBot /> AI suggestion</span>}
                  {m.text}
                  {m.from === 'me' && <LuCheckCheck className="ticks" />}
                </motion.div>
              ))}
            </AnimatePresence>
            {step < CHAT.length && (
              <div className="typing"><i /><i /><i /></div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------- AI Calling Bot ---------------- */

const CALL = [
  { who: 'bot', text: 'Namaste! Main Broomees se Simran bol rahi hoon. Kya abhi baat kar sakti hain?' },
  { who: 'worker', text: 'Haan ji, boliye.' },
  { who: 'tool', text: 'get_job_details(area="Saket")' },
  { who: 'bot', text: 'Saket mein cook ki job hai, ₹14,000 mahina, subah 7 se 11 baje tak.' },
  { who: 'worker', text: 'Theek hai, mujhe details bhej dijiye.' },
  { who: 'tool', text: 'send_whatsapp(job_id=7781)' },
  { who: 'bot', text: 'Bhej diya! WhatsApp check kar lijiye. Dhanyavaad!' },
]

export function CallMock() {
  const { ref, step } = useTicker(CALL.length, 1700)
  const [secs, setSecs] = useState(0)
  useEffect(() => setSecs(step * 6 + 3), [step])
  const mm = String(Math.floor(secs / 60)).padStart(2, '0')
  const ss = String(secs % 60).padStart(2, '0')
  const speaking = CALL[Math.max(0, step - 1)]?.who

  return (
    <div className="mock call-mock" ref={ref} aria-hidden>
      <div className="call-top">
        <div className="call-who">
          <span className="call-av"><LuBot /></span>
          <div>
            <b>Simran · AI agent</b>
            <small><LuPhone /> Outbound call · {mm}:{ss}</small>
          </div>
        </div>
        <span className="rec"><i /> REC</span>
      </div>

      <div className={`wave ${speaking === 'worker' ? 'w-worker' : 'w-bot'}`}>
        {Array.from({ length: 36 }).map((_, i) => (
          <span key={i} style={{ animationDelay: `${(i % 9) * -0.12}s`, animationDuration: `${0.7 + (i % 5) * 0.12}s` }} />
        ))}
      </div>

      <div className="transcript">
        <AnimatePresence initial={false}>
          {CALL.slice(0, step).slice(-4).map((l) => (
            <motion.div
              key={l.text}
              layout
              initial={{ opacity: 0, x: l.who === 'worker' ? 16 : -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className={`line l-${l.who}`}
            >
              {l.who === 'tool' ? <code>ƒ {l.text}</code> : (
                <><b>{l.who === 'bot' ? 'Simran' : 'Worker'}</b> {l.text}</>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="pipeline">
        {['Phone', 'VAD', 'Gemini STT', 'LLM + tools', 'Sarvam TTS'].map((p, i) => (
          <span key={p} className="pipe" style={{ animationDelay: `${i * 0.22}s` }}>{p}</span>
        ))}
      </div>
    </div>
  )
}

/* ---------------- Broomees App ---------------- */

export function PhoneFan() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60])
  const y2 = useTransform(scrollYProgress, [0, 1], [20, -20])
  const y3 = useTransform(scrollYProgress, [0, 1], [90, -40])
  return (
    <div className="phone-fan" ref={ref}>
      <motion.img style={{ y: y1 }} className="pf pf-l" src="./work/app-booking.webp" alt="Booking details screen showing a step-by-step booking progress tracker" loading="lazy" />
      <motion.img style={{ y: y3 }} className="pf pf-r" src="./work/app-attendance.webp" alt="Attendance screen in the Broomees app" loading="lazy" />
      <motion.img style={{ y: y2 }} className="pf pf-c" src="./work/app-home.webp" alt="Broomees app home screen with service categories and the Broomit banner" loading="lazy" />
    </div>
  )
}

/* ---------------- Broomit ---------------- */

export function BroomitVisual() {
  const { ref, step } = useTicker(15, 400)
  const left = 15 - step
  return (
    <div className="broomit-vis" ref={ref}>
      <img className="bm-banner" src="./work/broomit-banner.webp" alt="Broomit banner: get work done in 15 minutes" loading="lazy" />
      <motion.img
        className="bm-phone"
        src="./work/broomit-app.webp"
        alt="Broomit screen in the Broomees app"
        loading="lazy"
        initial={{ rotate: 8, y: 40, opacity: 0 }}
        whileInView={{ rotate: 4, y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 80, damping: 16 }}
      />
      <div className="bm-eta" aria-hidden>
        <LuNavigation />
        <div>
          <b>{left > 0 ? `Arriving in ${left} min` : 'Worker has arrived'}</b>
          <small>Sunita · verified · 1.2 km</small>
        </div>
        <span className="bm-ring" style={{ ['--p' as string]: `${(step / 15) * 100}%` }} />
      </div>
    </div>
  )
}

/* ---------------- Broomees website ---------------- */

const SERVICES = [
  ['cooks-color', 'Cooks'], ['allRounder-color', 'All rounder'], ['babysitter-color', 'Babysitter'],
  ['elderCare-color', 'Elderly care'], ['24hrs-color', '24 hr maid'], ['domesticHelp-color', 'Domestic help'],
  ['24hrsJapa-color', 'Japa'], ['broomit-color', 'Broomit'],
]
const STEPS = [
  { icon: LuMapPin, label: 'Address' },
  { icon: LuCalendarClock, label: 'Shift' },
  { icon: LuCreditCard, label: 'Pay' },
  { icon: LuCheck, label: 'Booked' },
]

export function BrowserMock() {
  const { ref, step } = useTicker(STEPS.length, 1100)
  return (
    <div className="mock browser-mock" ref={ref} aria-hidden>
      <div className="win-bar">
        <span /><span /><span />
        <em className="url">broomees.com/book</em>
      </div>
      <div className="bm-body">
        <div className="svc-grid">
          {SERVICES.map(([f, l], i) => (
            <motion.div
              key={f}
              className="svc"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * i }}
            >
              <img src={`./work/${f}.svg`} alt="" />
              <span>{l}</span>
            </motion.div>
          ))}
        </div>
        <div className="stepper">
          {STEPS.map((s, i) => {
            const Icon = s.icon
            return (
              <div key={s.label} className={`st${i < step ? ' done' : ''}${i === step ? ' now' : ''}`}>
                <span className="st-dot"><Icon /></span>
                <span>{s.label}</span>
              </div>
            )
          })}
          <span className="st-bar" style={{ ['--p' as string]: `${(Math.min(step, STEPS.length - 1) / (STEPS.length - 1)) * 100}%` }} />
        </div>
        <div className="seo-row">
          <span>✓ Structured data</span><span>✓ Sitemap</span><span>✓ Share cards</span><span>✓ Server pricing</span>
        </div>
      </div>
    </div>
  )
}
