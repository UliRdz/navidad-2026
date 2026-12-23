import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import './styles/global.css'
import './styles/christmas.css'
import './styles/gallery.css'

new FontFace('Centralwell', `url(${import.meta.env.BASE_URL}assets/fonts/centralwell.woff2)`)
  .load().then(f => document.fonts.add(f)).catch(() => {})

createRoot(document.getElementById('root')).render(<HashRouter><App /></HashRouter>)
