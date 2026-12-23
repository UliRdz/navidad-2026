import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import PhotoViewer from './PhotoViewer'
import { coverflow } from '../animations/galleryAnimation'

export default function FamilyGallery({ photos }) {
  const [front, setFront] = useState(0)
  const [open, setOpen] = useState(null)
  const go = d => setFront(i => Math.min(photos.length - 1, Math.max(0, i + d)))
  return (
    <>
      <motion.div className="stage" onPanEnd={(_, info) => Math.abs(info.offset.x) > 40 && go(info.offset.x < 0 ? 1 : -1)}>
        {photos.map((p, i) => Math.abs(i - front) <= 2 && (
          <motion.button key={p.name} className="card" style={{ zIndex: 10 - Math.abs(i - front) }}
            initial={{ opacity: 0 }} animate={coverflow(i - front)}
            onClick={() => (i === front ? setOpen(i) : setFront(i))}>
            <img src={p.src} alt={`Foto ${i + 1}`} draggable="false" />
          </motion.button>
        ))}
      </motion.div>
      <nav className="controls">
        <button onClick={() => go(-1)} aria-label="Anterior">‹</button>
        <span>{front + 1} / {photos.length}</span>
        <button onClick={() => go(1)} aria-label="Siguiente">›</button>
      </nav>
      <div className="grid">
        {photos.map((p, i) => (
          <motion.button key={p.name} whileHover={{ scale: 1.06, rotateY: 10 }} onClick={() => setOpen(i)}>
            <img src={p.src} alt={`Foto ${i + 1}`} loading="lazy" />
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {open !== null && <PhotoViewer photos={photos} start={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </>
  )
}
