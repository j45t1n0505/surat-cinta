import { useEffect, useState, useRef } from 'react'

const HEART_EMOJIS = ['❤️', '🩷', '💕', '💗', '💖', '💝', '💓', '🌸']

function createHeart(id) {
  return {
    id,
    emoji: HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
    left: Math.random() * 95 + '%',
    size: (Math.random() * 1.2 + 0.6) + 'rem',
    duration: (Math.random() * 8 + 6) + 's',
    delay:    (Math.random() * 4) + 's',
    swayX:    (Math.random() * 60 - 30) + 'px',
  }
}

export default function FloatingHearts() {
  const [hearts, setHearts] = useState(() =>
    Array.from({ length: 18 }, (_, i) => createHeart(i))
  )
  const counterRef = useRef(18)

  useEffect(() => {
    const interval = setInterval(() => {
      const id = counterRef.current++
      setHearts(prev => {
        const next = [...prev, createHeart(id)]
        return next.length > 28 ? next.slice(next.length - 28) : next
      })
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="hearts-container" aria-hidden="true">
      {hearts.map(h => (
        <div
          key={h.id}
          className="floating-heart"
          style={{
            left: h.left,
            fontSize: h.size,
            animationDuration: h.duration,
            animationDelay: h.delay,
            '--sway-x': h.swayX,
          }}
        >
          {h.emoji}
        </div>
      ))}
    </div>
  )
}