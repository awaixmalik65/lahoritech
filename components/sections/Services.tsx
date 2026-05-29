'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { services } from '@/lib/services-data'
import type { Service } from '@/lib/services-data'
import ServiceModal from '@/components/ui/ServiceModal'

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef   = useRef<HTMLDivElement>(null)
  const [selectedService, setSelectedService] = useState<Service | null>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (typeof window === 'undefined' || window.innerWidth < 1024) return

    const ctx = gsap.context(() => {
      const totalWidth = trackRef.current!.scrollWidth - window.innerWidth
      gsap.to(trackRef.current, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          end: `+=${totalWidth}`,
          invalidateOnRefresh: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <>
      <section id="services" ref={sectionRef} className="bg-dark-bg overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 pt-32 pb-12">
          <p className="section-label mb-4">What We Do</p>
          <h2 className="font-cinzel text-4xl md:text-5xl text-text-primary">
            Our <span className="text-gold-mid">Services</span>
          </h2>
        </div>

        <div ref={trackRef} className="flex gap-0 lg:w-max w-full flex-col lg:flex-row">
          {services.map((service, i) => (
            <div
              key={service.id}
              className="flex-shrink-0 w-full lg:w-[380px] border-b lg:border-b-0 lg:border-r border-[rgba(197,163,76,0.15)] p-10 flex flex-col justify-between min-h-[320px] group hover:bg-dark-surface/60 transition-colors duration-300"
            >
              <div>
                <div className="text-3xl mb-6 text-gold-mid">{service.icon}</div>
                <p className="section-label mb-3">0{i + 1}</p>
                <h3 className="font-cinzel text-xl text-text-primary mb-4 group-hover:text-gold-mid transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="font-rajdhani text-text-muted text-sm leading-relaxed">
                  {service.shortDesc}
                </p>
              </div>
              <div className="mt-8">
                <div className="relative inline-block">
                  <button
                    onClick={() => setSelectedService(service)}
                    className="font-rajdhani text-sm tracking-[0.2em] uppercase text-gold-mid hover:text-gold-bright transition-colors duration-300"
                  >
                    Explore →
                  </button>
                  <span className="absolute bottom-0 left-0 w-0 group-hover:w-full h-px bg-gold-mid transition-all duration-500" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ServiceModal
        service={selectedService}
        open={selectedService !== null}
        onClose={() => setSelectedService(null)}
      />
    </>
  )
}
