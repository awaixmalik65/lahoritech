'use client'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import GoldButton from '@/components/ui/GoldButton'

const HeroScene = dynamic(() => import('@/components/three/HeroScene'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-dark-bg" />,
})

const stats = [
  { value: '14+',  label: 'Years Experience' },
  { value: '500+', label: 'Projects Delivered' },
  { value: '98%',  label: 'Client Retention' },
]

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>
      <div className="absolute inset-0 z-[1] grid-overlay pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-40 z-[2] bg-gradient-to-t from-dark-bg to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-32 pb-20 grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12 items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="section-label mb-6"
          >
            Digital Agency — Catonsville, MD
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.9 }}
            className="font-cinzel font-bold leading-none mb-2 text-[clamp(3rem,10vw,7rem)] gold-shimmer"
          >
            LAHORI
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9 }}
            className="font-cinzel font-bold leading-none mb-8 text-[clamp(3rem,10vw,7rem)] gold-shimmer"
          >
            TECH
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="font-rajdhani text-text-muted text-lg tracking-widest mb-10 max-w-xl"
          >
            Your Growth, Our Mission — Full-service digital solutions that elevate your brand and drive measurable results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <GoldButton href="#contact" variant="filled">Start Your Project</GoldButton>
            <GoldButton href="#services" variant="outline">View Our Work</GoldButton>
          </motion.div>
        </div>

        <div className="hidden lg:flex flex-col gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1 + i * 0.18 }}
              className="border border-[rgba(197,163,76,0.2)] bg-dark-surface/60 backdrop-blur-sm p-6 text-right"
            >
              <div className="font-cinzel text-3xl text-gold-mid">{s.value}</div>
              <div className="section-label mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="section-label text-[10px]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-10 bg-gradient-to-b from-gold-mid to-transparent"
        />
      </motion.div>
    </section>
  )
}
