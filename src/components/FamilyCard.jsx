import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { item } from '../animations/Animation'

export default function FamilyCard({ family }) {
  return (
    <motion.li variants={item} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
      <Link to={`/galeria/${family.id}`}>
        <span className="avatar">
          <img src={family.avatar} alt="" onError={e => (e.currentTarget.style.display = 'none')} />
        </span>
        {family.name}
      </Link>
    </motion.li>
  )
}
