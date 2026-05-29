'use client'
import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(hover: none)').matches) return

    let mouseX = 0, mouseY = 0
    let ringX  = 0, ringY  = 0
    let growing = false
    let raf: number

    const onMove = (e: MouseEvent) => { mouseX = e.clientX; mouseY = e.clientY }

    const onOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement
      const isInteractive = !!el.closest('a, button, [data-cursor-grow]')
      if (isInteractive !== growing) {
        growing = isInteractive
        if (ringRef.current) {
          ringRef.current.style.width  = growing ? '56px' : '32px'
          ringRef.current.style.height = growing ? '56px' : '32px'
        }
      }
    }

    const loop = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`
      }
      ringX += (mouseX - ringX) * 0.12
      ringY += (mouseY - ringY) * 0.12
      if (ringRef.current) {
        const offset = growing ? 28 : 16
        ringRef.current.style.transform = `translate(${ringX - offset}px, ${ringY - offset}px)`
      }
      raf = requestAnimationFrame(loop)
    }

    loop()
    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-gold-bright rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{ transition: 'none' }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 border border-gold-bright rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{ transition: 'width 0.3s, height 0.3s' }}
      />
    </>
  )
}
