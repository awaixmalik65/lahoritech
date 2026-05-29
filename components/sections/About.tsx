'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'

const features = [
  { icon: '⬡', title: 'Security First',  desc: 'Enterprise-grade protection on every project we deliver.' },
  { icon: '⚡', title: 'Rapid Delivery',  desc: 'Agile sprints and clear milestones, shipped on time.' },
  { icon: '◎', title: 'Client-Centered', desc: '98% retention because we treat your goals as our own.' },
  { icon: '◈', title: 'Data-Driven',      desc: 'Every decision backed by analytics and measurable outcomes.' },
]

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      gsap.from('.about-left', {
        x: -50, opacity: 0, duration: 1,
        scrollTrigger: { trigger: '#about', start: 'top 75%', toggleActions: 'play none none reverse' },
      })
      gsap.from('.about-right', {
        x: 50, opacity: 0, duration: 1,
        scrollTrigger: { trigger: '#about', start: 'top 75%', toggleActions: 'play none none reverse' },
      })
      gsap.from('.about-feature', {
        y: 30, opacity: 0, stagger: 0.15, duration: 0.7,
        scrollTrigger: { trigger: '.about-features', start: 'top 85%', toggleActions: 'play none none reverse' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-32 bg-dark-surface/30">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="about-left">
          <div className="relative border border-[rgba(197,163,76,0.2)] aspect-square max-w-sm mx-auto lg:mx-0 flex items-center justify-center bg-dark-surface/60">
            <span className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-gold-mid" />
            <span className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-gold-mid" />
            <span className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-gold-mid" />
            <span className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-gold-mid" />

            <div className="relative w-full h-full p-8 flex items-center justify-center">
              <Image
                src="/images/logo.png"
                alt="Lahori Tech"
                fill
                style={{ objectFit: 'contain', padding: '2rem' }}
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
              />
              <span className="font-cinzel text-2xl text-gold-mid tracking-widest">LAHORI TECH</span>
            </div>

            <div className="absolute -bottom-5 -right-5 bg-gold-mid text-dark-bg px-5 py-3 text-center">
              <div className="font-cinzel text-xl font-bold">14</div>
              <div className="font-rajdhani text-xs tracking-widest uppercase">Years</div>
            </div>
          </div>
        </div>

        <div className="about-right">
          <p className="section-label mb-4">Who We Are</p>
          <h2 className="font-cinzel text-4xl md:text-5xl text-text-primary leading-tight mb-6">
            Building Digital Excellence Since <span className="text-gold-mid">2010</span>
          </h2>
          <p className="font-rajdhani text-text-muted text-lg leading-relaxed mb-10">
            Lahori Tech is a full-service digital agency based in Catonsville, MD. We partner with businesses of all sizes to deliver world-class digital solutions — from stunning websites to enterprise cybersecurity. Your growth is our mission.
          </p>

          <div className="about-features grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((f) => (
              <div key={f.title} className="about-feature border border-[rgba(197,163,76,0.15)] p-5 hover:border-gold-mid/40 transition-colors duration-300">
                <div className="text-gold-mid text-xl mb-3">{f.icon}</div>
                <h3 className="font-cinzel text-sm tracking-widest text-text-primary mb-2">{f.title}</h3>
                <p className="font-rajdhani text-text-muted text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
