// Position of a card relative to the one in front (offset 0)
export const coverflow = offset => ({
  x: `${offset * 62}%`,
  z: -Math.abs(offset) * 160,
  rotateY: offset === 0 ? 0 : offset > 0 ? -45 : 45,
  opacity: 1 - Math.abs(offset) * 0.25,
})
export const viewerSlide = {
  enter: dir => ({ x: dir * 300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: dir => ({ x: dir * -300, opacity: 0 }),
}
