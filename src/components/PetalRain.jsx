import { useEffect, useState, useRef } from 'react'

const PETALS = ['🌸', '🌺', '🏵️', '✿', '❀']

function createPetal(id) {
  return {
    id,
    char: PETALS[Math.floor(Math.random() * PETALS.length)],
    left:     Math.random() * 100 + '%',
    fontSize: (Math.random() * 0.8 + 0.7) + 'rem',
    duration: (Math.random() * 6 + 7) + 's',
    delay:    (Math.random() * 8) + 's',
    opacity:  (Math.random() * 0.4 + 0.4),
  }
}

export default function PetalRain() {
  const [petals, setPetals] = useState(() =>
    Array.from({ length: 14 }, (_, i) => createPetal(i))
  )
  const counterRef = useRef(14)

  useEffect(() => {
    const interval = setInterval(() => {
      const id = counterRef.current++
      setPetals(prev => {
        const next = [...prev, createPetal(id)]
        return next.length > 20 ? next.slice(1) : next
      })
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div aria-hidden="true">
      {petals.map(p => (
        <div
          key={p.id}
          className="petal"
          style={{
            left: p.left,
            fontSize: p.fontSize,
            animationDuration: p.duration,
            animationDelay: p.delay,
            opacity: p.opacity,
          }}
        >
          {p.char}
        </div>
      ))}
    </div>
  )
}