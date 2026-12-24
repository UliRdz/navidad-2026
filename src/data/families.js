import assets from './assets.json'

export const asset = path => path ? import.meta.env.BASE_URL + path.split('/').map(encodeURIComponent).join('/') : undefined
export const background = asset(assets.background)
export const families = [
  ['garcia-alcantar', 'Familia Garcia Alcantar'],
  ['alcantar-ramirez', 'Familia Alcantar Ramirez'],
  ['alcantar-lopez', 'Familia Alcantar Lopez'],
  ['zavala-alcantar', 'Familia Zavala Alcantar'],
].map(([id, name]) => ({ id, name, avatar: asset(assets.avatars[id]) }))
