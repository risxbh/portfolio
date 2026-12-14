import { motion } from 'motion/react'
import { tech } from '../icons'
import { rise, stagger } from './Reveal'

export function TechTag({ name }: { name: string }) {
  const { icon: Icon, color } = tech(name)
  return (
    <span className="tech" style={{ ['--tc' as string]: color }}>
      <Icon aria-hidden className="tech-icon" />
      {name}
    </span>
  )
}

export function TechList({ items, label = 'Tech used' }: { items: string[]; label?: string }) {
  return (
    <motion.ul
      className="tags"
      aria-label={label}
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
    >
      {items.map((s) => (
        <motion.li key={s} variants={rise}><TechTag name={s} /></motion.li>
      ))}
    </motion.ul>
  )
}
