'use client'
import { useScroll, useSpring, motion } from 'framer-motion'

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-0.5 z-[9998] origin-left pointer-events-none"
      style={{ scaleX, background: 'linear-gradient(90deg, #7A5C00, #C9A84C, #F5C842)' }}
    />
  )
}
