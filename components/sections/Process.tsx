'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const steps = [
  { num: '01', title: 'Discovery',   desc: 'Deep-dive into your goals, audience, and competitive landscape.' },
  { num: '02', title: 'Strategy',    desc: 'Data-driven roadmap tailored to your business objectives.' },
  { num: '03', title: 'Design',      desc: 'Stunning visuals and UX that reflect your brand identity.' },
  { num: '04', title: 'Development', desc: 'Robust, scalable solutions built with cutting-edge technology.' },
  { num: '05', title: 'Launch',      desc: 'Precision deployment with ongoing support and optimization.' },
]

export default function Process() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      gsap.from('.process-step', {
        y: 40, opacity: 0, stagger: 0.2, duration: 0.8,
        scrollTrigger: { trigger: '#process', start: 'top 75%', toggleActions: 'play none none reverse' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="process" ref={ref} className="py-32 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-6">
        <p className="section-label mb-4 text-center">How We Work</p>
        <h2 className="font-cinzel text-4xl md:text-5xl text-text-primary text-center mb-20">
          Our <span className="text-gold-mid">Process</span>
        </h2>

        <div className="relative">
          <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-px bg-[rgba(197,163,76,0.2)]" />
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {steps.map((step) => (
              <div key={step.num} className="process-step flex flex-col items-center text-center group">
                <div className="relative w-20 h-20 rounded-full border-2 border-[rgba(197,163,76,0.3)] bg-dark-surface flex items-center justify-center mb-6 z-10 group-hover:border-gold-mid group-hover:shadow-[0_0_24px_rgba(197,163,76,0.3)] transition-all duration-300">
                  <span className="font-cinzel text-gold-mid text-lg">{step.num}</span>
                </div>
                <h3 className="font-cinzel text-base tracking-wider text-text-primary mb-3 group-hover:text-gold-mid transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="font-rajdhani text-text-muted text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
