import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'

export default function FamilyCard({ family, side }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end 0.92'] })
  const x = useTransform(scrollYProgress, [0, 1], [`${side * 100}vw`, '0vw'])
  return (
    <motion.li ref={ref} style={{ x: reduced ? 0 : x }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
      <Link to={`/galeria/${family.id}`}>
        <span className="avatar">
          {family.avatar && <img src={family.avatar} alt="" />}
        </span>
        {family.name}
      </Link>
    </motion.li>
  )
}
