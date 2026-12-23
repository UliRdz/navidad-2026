import { useCallback, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import DownloadButton from './DownloadButton'
import { viewerSlide } from '../animations/galleryAnimation'

export default function PhotoViewer({ photos, start, onClose }) {
  const [[index, dir], setState] = useState([start, 0])
  const go = useCallback(d => setState(([i]) => [(i + d + photos.length) % photos.length, d]), [photos.length])
  useEffect(() => {
    const key = e => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'ArrowRight') go(1)
    }
    window.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', key)
      document.body.style.overflow = ''
    }
  }, [go, onClose])
  const photo = photos[index]
  return (
    <motion.div className="viewer" role="dialog" aria-modal="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button className="close" onClick={onClose}>Cerrar</button>
      <DownloadButton photo={photo} />
      <AnimatePresence custom={dir} mode="popLayout">
        <motion.img key={photo.name} src={photo.src} alt={`Foto ${index + 1}`} custom={dir}
          variants={viewerSlide} initial="enter" animate="center" exit="exit"
          drag="x" dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(_, info) => Math.abs(info.offset.x) > 80 && go(info.offset.x < 0 ? 1 : -1)} />
      </AnimatePresence>
      <button className="arrow prev" onClick={() => go(-1)} aria-label="Anterior">‹</button>
      <button className="arrow next" onClick={() => go(1)} aria-label="Siguiente">›</button>
    </motion.div>
  )
}
