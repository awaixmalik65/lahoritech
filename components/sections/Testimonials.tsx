'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const testimonials = [
  {
    quote: 'Lahori Tech transformed our digital presence completely. Their team delivered a world-class website that exceeded every expectation.',
    name: 'Sarah Mitchell',
    title: 'CEO, TechVentures Inc.',
    initials: 'SM',
  },
  {
    quote: 'The cybersecurity solution they implemented gave us complete peace of mind. Professional, thorough, and genuinely invested in our success.',
    name: 'James Rodriguez',
    title: 'CTO, GlobalSoft Solutions',
    initials: 'JR',
  },
  {
    quote: 'From concept to launch in record time. Their UI/UX design work is breathtaking — our conversion rate doubled within the first month.',
    name: 'Aisha Khan',
    title: 'Founder, EcomPro',
    initials: 'AK',
  },
]

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      gsap.from('.testimonial-card', {
        y: 50, opacity: 0, stagger: 0.2, duration: 0.9,
        scrollTrigger: { trigger: '#testimonials', start: 'top 80%', toggleActions: 'play none none reverse' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="testimonials" ref={ref} className="py-32 bg-dark-surface/30">
      <div className="max-w-7xl mx-auto px-6">
        <p className="section-label mb-4 text-center">Client Stories</p>
        <h2 className="font-cinzel text-4xl md:text-5xl text-text-primary text-center mb-16">
          What Our <span className="text-gold-mid">Clients Say</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="testimonial-card border border-[rgba(197,163,76,0.2)] bg-dark-surface/60 p-8 flex flex-col justify-between hover:border-gold-mid/40 transition-colors duration-300"
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-gold-mid text-sm">★</span>
                ))}
              </div>

              <blockquote className="font-cormorant italic text-xl text-text-primary leading-relaxed mb-8 flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-dark to-gold-mid flex items-center justify-center">
                  <span className="font-cinzel text-dark-bg text-sm font-bold">{t.initials}</span>
                </div>
                <div>
                  <p className="font-cinzel text-sm text-text-primary">{t.name}</p>
                  <p className="font-rajdhani text-xs text-text-muted tracking-wider mt-0.5">{t.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
