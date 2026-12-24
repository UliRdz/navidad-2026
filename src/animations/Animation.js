export const titleLine = {
  hidden: from => ({ opacity: 0, x: from }),
  show: from => ({ opacity: 1, x: 0, transition: { duration: 1.2, delay: from < 0 ? 0.2 : 0.6, ease: 'easeOut' } }),
}
