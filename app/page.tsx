'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import Preloader      from '@/components/sections/Preloader'
import Nav            from '@/components/sections/Nav'
import Hero           from '@/components/sections/Hero'
import MarqueeSection from '@/components/sections/MarqueeSection'
import About          from '@/components/sections/About'
import Services       from '@/components/sections/Services'
import Stats          from '@/components/sections/Stats'
import Process        from '@/components/sections/Process'
import Testimonials   from '@/components/sections/Testimonials'
import CtaBanner      from '@/components/sections/CtaBanner'
import Contact        from '@/components/sections/Contact'
import Footer         from '@/components/sections/Footer'

export default function Home() {
  const [ready, setReady] = useState(false)

  return (
    <main className="bg-dark-bg min-h-screen">
      <Preloader onComplete={() => setReady(true)} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Nav />
        <Hero />
        <MarqueeSection />
        <About />
        <Services />
        <Stats />
        <Process />
        <Testimonials />
        <CtaBanner />
        <Contact />
        <Footer />
      </motion.div>
    </main>
  )
}
