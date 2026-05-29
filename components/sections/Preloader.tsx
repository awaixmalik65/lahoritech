'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible]   = useState(true)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const step = () => {
      setProgress((p) => {
        if (p >= 100) return 100
        return p + 2
      })
    }
    const id = setInterval(step, 48)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (progress < 100) return
    const t = setTimeout(() => {
      setVisible(false)
      document.body.style.overflow = ''
      onComplete()
    }, 400)
    return () => clearTimeout(t)
  }, [progress, onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[10000] bg-dark-bg flex flex-col items-center justify-center"
        >
          <span className="absolute top-8 left-8 w-8 h-8 border-t border-l border-gold-mid opacity-60" />
          <span className="absolute top-8 right-8 w-8 h-8 border-t border-r border-gold-mid opacity-60" />
          <span className="absolute bottom-8 left-8 w-8 h-8 border-b border-l border-gold-mid opacity-60" />
          <span className="absolute bottom-8 right-8 w-8 h-8 border-b border-r border-gold-mid opacity-60" />

          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.2em' }}
            animate={{ opacity: 1, letterSpacing: '0.4em' }}
            transition={{ duration: 0.8 }}
            className="section-label text-gold-dark mb-4"
          >
            Digital Agency
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-cinzel text-4xl md:text-6xl tracking-[0.35em] text-gold-mid mb-12"
          >
            LAHORI TECH
          </motion.h1>

          <div className="w-56 md:w-72 h-px bg-[rgba(197,163,76,0.2)] relative overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-gold-dark via-gold-mid to-gold-bright"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.05 }}
            />
          </div>

          <p className="mt-5 font-rajdhani text-text-muted text-xs tracking-[0.3em] uppercase">
            {progress}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
