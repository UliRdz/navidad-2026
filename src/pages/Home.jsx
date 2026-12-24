import { useEffect, useState } from 'react'
import AnimatedTitle from '../components/AnimatedTitle'
import ChristmasTree from '../components/ChristmasTree'
import FamilyCard from '../components/FamilyCard'
import { families, background } from '../data/families'

export default function Home() {
  const [ready, setReady] = useState(document.readyState === 'complete')
  useEffect(() => {
    const done = () => setReady(true)
    window.addEventListener('load', done)
    return () => window.removeEventListener('load', done)
  }, [])
  return (
    <main className="home">
      <div className="backdrop" style={{ backgroundImage: background && `url("${background}")` }} />
      <section className="hero">
        <div className="stick">
          <ChristmasTree ready={ready} />
          <AnimatedTitle ready={ready} />
        </div>
      </section>
      <ul className="families">
        {families.map((f, i) => <FamilyCard key={f.id} family={f} side={i % 2 ? 1 : -1} />)}
      </ul>
      <footer className="notice">Imagenes disponibles a partir del 30 de Diciembre 2026</footer>
    </main>
  )
}
