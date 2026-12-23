import { readdirSync, writeFileSync, mkdirSync } from 'node:fs'
const root = 'public/photos'
const out = {}
for (const dir of readdirSync(root, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue
  out[dir.name] = readdirSync(`${root}/${dir.name}`)
    .filter(f => /\.(jpe?g|png|webp)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
}
mkdirSync('src/data', { recursive: true })
writeFileSync('src/data/photos.json', JSON.stringify(out, null, 2))
console.log('Photo list updated')
