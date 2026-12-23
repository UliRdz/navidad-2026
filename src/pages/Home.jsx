import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import AnimatedTitle from '../components/AnimatedTitle'
import ChristmasTree from '../components/ChristmasTree'
import FamilyCard from '../components/FamilyCard'
import { families, asset } from '../data/families'
import { list } from '../animations/Animation'

export default function Home() {
  const [ready, setReady] = useState(document.readyState === 'complete')
  useEffect(() => {
    const done = () => setReady(true)
    window.addEventListener('load', done)
    return () => window.removeEventListener('load', done)
  }, [])
  return (
    <main className="home">
      <div className="backdrop" style={{ backgroundImage: `url(${asset('assets/christmas-background.webp')})` }} />
      <section className="hero">
        <ChristmasTree ready={ready} />
        <AnimatedTitle ready={ready} />
      </section>
      <motion.ul className="families" variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
        {families.map(f => <FamilyCard key={f.id} family={f} />)}
      </motion.ul>
    </main>
  )
}
