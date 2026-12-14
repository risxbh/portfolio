import { tech } from '../icons'

const ITEMS = ['React Native', 'Node.js', 'Next.js', 'MongoDB', 'TypeScript', 'NestJS', 'PostgreSQL', 'Socket.IO',
  'OpenAI', 'LangChain', 'Python', 'FastAPI', 'Redis', 'Redux', 'Gemini', 'MySQL', 'Angular', 'Tailwind CSS', 'WhatsApp API']

export function Marquee() {
  const row = ITEMS.map((n) => {
    const { icon: Icon, color } = tech(n)
    return (
      <span className="mq-item" key={n} style={{ ['--tc' as string]: color }}>
        <Icon aria-hidden /> {n}
      </span>
    )
  })
  return (
    <div className="marquee" aria-label="Technologies I use">
      <div className="mq-track">
        <div className="mq-group">{row}</div>
        <div className="mq-group" aria-hidden>{row}</div>
      </div>
    </div>
  )
}
