import { motion, useScroll, useTransform } from 'motion/react'
import { titleLine } from '../animations/Animation'

export default function AnimatedTitle({ ready }) {
  const { scrollY } = useScroll()
  const left = useTransform(scrollY, [0, 450], ['0vw', '-110vw'])
  const right = useTransform(scrollY, [0, 450], ['0vw', '110vw'])
  const line = (from, x, Tag, text) => (
    <motion.div style={{ x }}>
      <motion.div variants={titleLine} custom={from} initial="hidden" animate={ready ? 'show' : 'hidden'}>
        <Tag>{text}</Tag>
      </motion.div>
    </motion.div>
  )
  return (
    <header className="title">
      {line(-300, left, 'h1', 'Feliz Navidad')}
      {line(300, right, 'h2', 'Familia Alcantar 2026')}
    </header>
  )
}
