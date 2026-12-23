export const titleLine = {
  hidden: from => ({ opacity: 0, x: from }),
  show: from => ({ opacity: 1, x: 0, transition: { duration: 1.2, delay: from < 0 ? 0.2 : 0.6, ease: 'easeOut' } }),
}
export const list = { hidden: {}, show: { transition: { staggerChildren: 0.18 } } }
export const item = {
  hidden: { opacity: 0, y: 40, rotateX: -60 },
  show: { opacity: 1, y: 0, rotateX: 0, transition: { type: 'spring', stiffness: 110 } },
}
