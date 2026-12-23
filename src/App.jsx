import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import Home from './pages/Home'
import Gallery from './pages/Gallery'

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/galeria/:id" element={<Gallery />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </MotionConfig>
  )
}
