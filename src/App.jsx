import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import FloatingHearts from './components/FloatingHearts'
import PetalRain from './components/PetalRain'
import EnvelopeOpener from './components/EnvelopeOpener'
import LoveLetter from './components/LoveLetter'
import MusicPlayer from './components/MusicPlayer'

function SparkleEffect() {
  const [sparkles, setSparkles] = useState([])

  useEffect(() => {
    const handleClick = (e) => {
      const emojis = ['✨', '💖', '🌸', '💫', '⭐', '🩷']
      const count = 4
      const newSparkles = Array.from({ length: count }, (_, i) => ({
        id: Date.now() + i,
        x: e.clientX + (Math.random() - 0.5) * 60,
        y: e.clientY + (Math.random() - 0.5) * 60,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
      }))
      setSparkles(prev => [...prev, ...newSparkles])
      setTimeout(() => {
        setSparkles(prev => prev.filter(s => !newSparkles.find(n => n.id === s.id)))
      }, 900)
    }
    window.addEventListener('click', handleClick)
    return () => window.removeEventListener('click', handleClick)
  }, [])

  return (
    <>
      {sparkles.map(s => (
        <span
          key={s.id}
          className="sparkle"
          style={{ left: s.x, top: s.y }}
        >
          {s.emoji}
        </span>
      ))}
    </>
  )
}

export default function App() {
  const [letterOpen, setLetterOpen] = useState(false)

  return (
    <div className="app-wrapper">
      {/* Background layer */}
      <FloatingHearts />
      <PetalRain />
      <SparkleEffect />

      {/* Main */}
      <main className="main-content">
        {/* Header */}
        <header className="page-header">
          <h1>💌 Surat Cintaku</h1>
          <div className="header-divider">🌸 🤍 🌸</div>
        </header>

        {/* Envelope → Letter flow */}
        <AnimatePresence mode="wait">
          {!letterOpen ? (
            <motion.div
              key="envelope"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: -30 }}
              transition={{ duration: 0.5 }}
            >
              <EnvelopeOpener onOpen={() => setLetterOpen(true)} />
            </motion.div>
          ) : (
            <motion.div
              key="letter"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <LoveLetter />
              <MusicPlayer />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="page-footer">
          Made with ❤️ & lots of pink &bull; Untuk Kamu Seorang
        </footer>
      </main>
    </div>
  )
}