import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function EnvelopeOpener({ onOpen }) {
  const [isOpen, setIsOpen] = useState(false)
  const [showCta, setShowCta] = useState(true)

  const handleOpen = () => {
    if (isOpen) return
    setIsOpen(true)
    setShowCta(false)
    setTimeout(onOpen, 700)
  }

  return (
    <div className="envelope-scene" onClick={handleOpen} role="button"
         tabIndex={0} onKeyDown={e => e.key === 'Enter' && handleOpen()}
         aria-label="Buka surat cinta">

      <motion.div
        className="envelope-wrapper"
        whileHover={{ y: -6, scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {/* Flap */}
        <div className={`envelope-flap ${isOpen ? 'open' : ''}`} />

        {/* Body */}
        <div className="envelope-body">
          {/* Side flaps for V-shape interior */}
          <div className="envelope-left-flap" />
          <div className="envelope-right-flap" />

          {/* Seal */}
          <motion.div
            className={`envelope-seal ${isOpen ? 'hide' : ''}`}
            animate={!isOpen ? {
              scale: [1, 1.15, 1],
            } : { scale: 0 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            💌
          </motion.div>
        </div>

        {/* Letter peeking out */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ y: 0 }}
              animate={{ y: -50 }}
              exit={{ y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              style={{
                position: 'absolute',
                top: '20px',
                left: '20px',
                right: '20px',
                height: '80px',
                background: 'linear-gradient(to bottom, #fffbf5, #fff0f6)',
                borderRadius: '4px',
                zIndex: 2,
                border: '1px solid #fecdd3',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
              }}
            >
              💕
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {showCta && (
          <motion.p
            className="envelope-cta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            ✨ Klik untuk membuka suratmu ✨
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}