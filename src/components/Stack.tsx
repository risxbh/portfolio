import { motion } from 'motion/react'
import { LuGraduationCap, LuSchool } from 'react-icons/lu'
import { education, stack } from '../data'
import { Reveal } from './Reveal'
import { TechTag } from './TechTag'

export function Stack() {
  return (
    <section className="section" id="stack" aria-labelledby="stack-title" data-nav="stack">
      <Reveal className="section-head">
        <h2 id="stack-title">The tools, by the layer they live in.</h2>
      </Reveal>

      <dl className="stack">
        {stack.map((s) => (
          <Reveal className="stack-row" key={s.layer}>
            <dt>
              <span className="stack-layer">{s.layer}</span>
              <span className="stack-note">{s.note}</span>
            </dt>
            <dd>
              <ul>
                {s.items.map((i, k) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: k * 0.04 }}
                  >
                    <TechTag name={i} />
                  </motion.li>
                ))}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>

      <div className="edu">
        <h3>Education</h3>
        <ul>
          {education.map((e, i) => (
            <li key={e.school}>
              <span className="edu-icon">{i === 0 ? <LuGraduationCap aria-hidden /> : <LuSchool aria-hidden />}</span>
              <span className="edu-school">{e.school}</span>
              <span className="edu-detail">{e.detail}</span>
              <span className="edu-meta">{e.place}, {e.years}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
