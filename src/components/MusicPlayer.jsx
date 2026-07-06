import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const TRACK = {
  title: 'Melodi Cinta',
  artist: 'Untukmu',
  src: '/music/love-song.mp3',
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.72)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleLoadedMetadata = () => setDuration(audio.duration)
    const handleTimeUpdate = () => setCurrentTime(audio.currentTime)
    const handleEnded = () => setIsPlaying(false)

    audio.volume = volume
    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [volume])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      const playPromise = audio.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => setIsPlaying(false))
      }
    } else {
      audio.pause()
    }
  }, [isPlaying])

  const togglePlay = () => setIsPlaying(prev => !prev)

  const handleProgressChange = (event) => {
    const nextTime = Number(event.target.value)
    const audio = audioRef.current
    if (audio) audio.currentTime = nextTime
    setCurrentTime(nextTime)
  }

  const skipTime = (offset) => {
    const audio = audioRef.current
    if (!audio) return
    const nextTime = Math.max(0, Math.min((audio.currentTime || 0) + offset, duration || audio.duration || 0))
    audio.currentTime = nextTime
    setCurrentTime(nextTime)
  }

  const handleVolumeChange = (event) => {
    const nextVolume = Number(event.target.value)
    setVolume(nextVolume)
  }

  const progressPercent = duration ? Math.min((currentTime / duration) * 100, 100) : 0

  return (
    <section className="music-player" aria-label="Pemutar musik surat cinta">
      <div className="player-header">
        <motion.div
          className={`vinyl-disc ${isPlaying ? 'spinning' : ''}`}
          animate={{ rotate: isPlaying ? 360 : 0 }}
          transition={{ repeat: isPlaying ? Infinity : 0, duration: 6, ease: 'linear' }}
          aria-hidden="true"
        />
        <div className="player-info">
          <p className="player-title">{TRACK.title}</p>
          <p className="player-subtitle">{TRACK.artist}</p>
        </div>
      </div>

      <div className="progress-container" aria-hidden="true">
        <div className="progress-bar-wrapper">
          <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      <div className="time-labels">
        <span>{formatTime(currentTime)}</span>
        <span>{duration ? formatTime(duration) : '0:00'}</span>
      </div>

      <div className="player-controls">
        <button
          type="button"
          className="ctrl-btn"
          onClick={() => skipTime(-10)}
          aria-label="Mundur 10 detik"
        >
          ⏪
        </button>
        <button
          type="button"
          className="play-btn"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Jeda musik' : 'Putar musik'}
        >
          {isPlaying ? '⏸️' : '▶️'}
        </button>
        <button
          type="button"
          className="ctrl-btn"
          onClick={() => skipTime(10)}
          aria-label="Maju 10 detik"
        >
          ⏩
        </button>
      </div>

      <div className="volume-row">
        <span className="volume-icon" aria-hidden="true">🔊</span>
        <input
          className="volume-slider"
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
          aria-label="Volume musik"
        />
      </div>

      <div className="progress-bar-wrapper" style={{ marginTop: '1rem' }}>
        <input
          className="progress-slider"
          type="range"
          min="0"
          max={duration || 0}
          step="0.1"
          value={currentTime}
          onChange={handleProgressChange}
          aria-label="Bar pemutaran musik"
          style={{ width: '100%' }}
        />
      </div>

      <audio ref={audioRef} src={TRACK.src} preload="metadata" />
    </section>
  )
}
