import { useState } from 'react'
import { motion } from 'motion/react'
import { spin } from '../animations/treeAnimation'
import { asset } from '../data/families'

export default function ChristmasTree({ ready }) {
  const [missing, setMissing] = useState(false)
  const motionProps = { className: 'tree', animate: ready ? spin.animate : undefined, transition: spin.transition }
  return missing
    ? <motion.div {...motionProps} aria-hidden="true">🎄</motion.div>
    : <motion.img {...motionProps} src={asset('assets/christmas-tree.webp')} alt="Árbol de Navidad" onError={() => setMissing(true)} />
}
