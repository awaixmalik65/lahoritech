'use client'
import { useEffect, useRef } from 'react'
import { useInView, animate } from 'framer-motion'

interface StatConfig { end: number; suffix: string; label: string; prefix?: string }

const stats: StatConfig[] = [
  { end: 14,  suffix: '+', label: 'Years in Business' },
  { end: 500, suffix: '+', label: 'Projects Delivered' },
  { end: 98,  suffix: '%', label: 'Client Retention' },
  { end: 9,   suffix: '',  label: 'Core Services' },
]

function Counter({ end, suffix, prefix = '' }: Omit<StatConfig, 'label'> & { label?: string }) {
  const ref    = useRef<HTMLSpanElement>(null)
  const isView = useInView(ref, { once: true, margin: '-80px' })

  useEffect(() => {
    if (!isView || !ref.current) return
    const node = ref.current
    const ctrl = animate(0, end, {
      duration: 2,
      ease: [0.25, 0.1, 0.25, 1],
      onUpdate: (v) => { node.textContent = `${prefix}${Math.round(v)}${suffix}` },
    })
    return () => ctrl.stop()
  }, [isView, end, suffix, prefix])

  return <span ref={ref}>{prefix}0{suffix}</span>
}

export default function Stats() {
  return (
    <section className="py-24 bg-dark-surface/50 border-y border-[rgba(197,163,76,0.1)]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-cinzel text-4xl md:text-5xl text-gold-mid mb-3">
              <Counter {...s} />
            </div>
            <p className="section-label">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
