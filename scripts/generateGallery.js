import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, statSync, rmSync } from 'node:fs'
import convert from 'heic-convert'

const IMAGE = /\.(heic|heif|jpe?g|png|webp)$/i
const HEIC = /\.(heic|heif)$/i

// After the build: remove HEIC originals from the site, the JPG copies replace them
if (process.argv.includes('--clean')) {
  for (const f of readdirSync('dist', { recursive: true })) if (HEIC.test(f)) rmSync(`dist/${f}`)
  process.exit()
}

const list = dir => existsSync(`public/${dir}`)
  ? readdirSync(`public/${dir}`).filter(f => IMAGE.test(f)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  : []

async function prepare(dir, file) {
  const source = `public/${dir}/${file}`
  if (!HEIC.test(file)) return { name: file, path: `${dir}/${file}` }
  const name = file.replace(HEIC, '-heic.jpg')
  const path = `generated/${dir}/${name}`
  const target = `public/${path}`
  if (!existsSync(target) || statSync(target).mtimeMs < statSync(source).mtimeMs) {
    try {
      const jpg = await convert({ buffer: readFileSync(source), format: 'JPEG', quality: 0.92 })
      mkdirSync(`public/generated/${dir}`, { recursive: true })
      writeFileSync(target, Buffer.from(jpg))
    } catch (error) {
      console.warn(`Skipped ${source}: ${error.message}`)
      return null
    }
  }
  return { name, path }
}

const photos = {}
for (const entry of readdirSync('public/photos', { withFileTypes: true })) {
  if (!entry.isDirectory()) continue
  photos[entry.name] = []
  for (const file of list(`photos/${entry.name}`)) {
    const photo = await prepare(`photos/${entry.name}`, file)
    if (photo) photos[entry.name].push(photo)
  }
}

const assets = { background: null, avatars: {} }
const background = list('assets').find(f => f.startsWith('christmas-background.'))
if (background) assets.background = (await prepare('assets', background))?.path
for (const file of list('assets/families')) {
  assets.avatars[file.replace(IMAGE, '')] = (await prepare('assets/families', file))?.path
}

mkdirSync('src/data', { recursive: true })
writeFileSync('src/data/photos.json', JSON.stringify(photos, null, 2))
writeFileSync('src/data/assets.json', JSON.stringify(assets, null, 2))
console.log('Images ready')
