import { Link, Navigate, useParams } from 'react-router-dom'
import FamilyGallery from '../components/FamilyGallery'
import { families, asset } from '../data/families'
import photos from '../data/photos.json'

export default function Gallery() {
  const { id } = useParams()
  const family = families.find(f => f.id === id)
  if (!family) return <Navigate to="/" replace />
  const urls = (photos[id] || []).map(name => ({ name, src: asset(`photos/${id}/${encodeURIComponent(name)}`) }))
  return (
    <main className="gallery">
      <Link to="/" className="back">Volver al inicio</Link>
      <h1>{family.name}</h1>
      {urls.length ? <FamilyGallery key={id} photos={urls} /> : <p>Pronto habrá fotos aquí.</p>}
    </main>
  )
}
