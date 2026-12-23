export const asset = path => `${import.meta.env.BASE_URL}${path}`
export const families = [
  ['garcia-alcantar', 'Familia Garcia Alcantar'],
  ['alcantar-ramirez', 'Familia Alcantar Ramirez'],
  ['alcantar-lopez', 'Familia Alcantar Lopez'],
  ['zavala-alcantar', 'Familia Zavala Alcantar'],
].map(([id, name]) => ({ id, name, avatar: asset(`assets/families/${id}.webp`) }))
