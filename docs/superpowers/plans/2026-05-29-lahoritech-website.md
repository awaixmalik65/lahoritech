# Lahori Tech Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a full-production single-page luxury digital agency website for Lahori Tech at `d:\Awais\websites\lahoritech`.

**Architecture:** Next.js 14 App Router, TypeScript, Tailwind CSS v3. Three.js hero via @react-three/fiber. GSAP+ScrollTrigger for scroll animations synced with Lenis smooth scroll. Framer Motion for component transitions. Contact form POSTs to `/api/contact` which uses Resend. All on a single `/` route with Radix Dialog modals for service details.

**Tech Stack:** Next.js 14, TypeScript, Tailwind CSS v3, Three.js, @react-three/fiber, @react-three/drei, GSAP, Framer Motion, Lenis, React Hook Form, Zod, Resend, @radix-ui/react-dialog, @radix-ui/react-select

---

## File Map

| File | Purpose |
|------|---------|
| `app/layout.tsx` | Google Fonts, metadata, LenisProvider, CustomCursor, ScrollProgressBar |
| `app/page.tsx` | All sections assembled, preloader gate |
| `app/globals.css` | CSS vars, Tailwind base, marquee keyframes, grid-overlay, shimmer |
| `app/api/contact/route.ts` | Resend email API route |
| `lib/services-data.ts` | Service definitions (9 services) |
| `components/providers/LenisProvider.tsx` | Lenis smooth scroll + GSAP ticker sync |
| `components/ui/ScrollProgressBar.tsx` | Fixed top gold progress bar |
| `components/ui/CustomCursor.tsx` | Gold dot + lagging ring cursor |
| `components/ui/GoldButton.tsx` | Reusable gold shimmer button |
| `components/ui/ServiceModal.tsx` | Radix Dialog service detail popup |
| `components/three/HeroScene.tsx` | Three.js 200-particle gold field |
| `components/sections/Preloader.tsx` | 2.5s fullscreen preloader |
| `components/sections/Nav.tsx` | Fixed nav, glassmorphism on scroll, hamburger |
| `components/sections/Hero.tsx` | HeroScene + headline + CTAs + stats |
| `components/sections/MarqueeSection.tsx` | CSS infinite ticker |
| `components/sections/About.tsx` | Two-col GSAP reveal |
| `components/sections/Services.tsx` | GSAP horizontal pin desktop, ServiceModal |
| `components/sections/Stats.tsx` | Count-up on scroll into view |
| `components/sections/Process.tsx` | 5-step horizontal timeline |
| `components/sections/Testimonials.tsx` | 3 quote cards |
| `components/sections/CtaBanner.tsx` | Centered CTA panel |
| `components/sections/Contact.tsx` | RHF+Zod form + Resend |
| `components/sections/Footer.tsx` | Logo, links, socials |
| `tailwind.config.ts` | Gold colors, font families |
| `.env.local` | RESEND_API_KEY placeholder |

---

### Task 1: Scaffold Next.js 14 project + init git

**Files:**
- Creates: entire Next.js project structure

- [ ] **Step 1: Scaffold in the existing empty directory**

```powershell
cd "d:\Awais\websites\lahoritech"
npx create-next-app@14 . --typescript --tailwind --eslint --app --import-alias="@/*" --no-src-dir --no-turbopack
```

When prompted:
- Would you like to use `src/` directory? → **No**
- Would you like to use App Router? → **Yes**
- Would you like to customize the default import alias? → **Yes**, enter `@/*`

- [ ] **Step 2: Create required directories**

```powershell
New-Item -ItemType Directory -Force -Path "components/providers","components/ui","components/three","components/sections","lib","public/images","docs/superpowers/plans","docs/superpowers/specs"
```

- [ ] **Step 3: Init git and first commit**

```powershell
git init
git add .
git commit -m "chore: scaffold Next.js 14 project"
```

---

### Task 2: Install all dependencies

**Files:**
- Modifies: `package.json`, `node_modules/`

- [ ] **Step 1: Install all packages**

```powershell
npm install framer-motion gsap @gsap/react three @react-three/fiber @react-three/drei react-hook-form @hookform/resolvers zod resend @radix-ui/react-select @radix-ui/react-dialog lenis
```

- [ ] **Step 2: Install type definitions**

```powershell
npm install --save-dev @types/three
```

- [ ] **Step 3: Verify install and commit**

```powershell
npx tsc --noEmit
git add package.json package-lock.json
git commit -m "chore: install all dependencies"
```

Expected: TypeScript reports no errors (or only project-structure errors, no missing module errors).

---

### Task 3: Tailwind config + globals.css

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `app/globals.css`

- [ ] **Step 1: Replace tailwind.config.ts**

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'gold-bright': '#F5C842',
        'gold-mid':    '#C9A84C',
        'gold-dark':   '#7A5C00',
        'dark-bg':     '#060608',
        'dark-surface':'#111118',
        'text-primary':'#F0E6C8',
        'text-muted':  '#A89060',
      },
      fontFamily: {
        cinzel:    ['var(--font-cinzel)', 'serif'],
        rajdhani:  ['var(--font-rajdhani)', 'sans-serif'],
        cormorant: ['var(--font-cormorant)', 'serif'],
      },
    },
  },
  plugins: [],
}
export default config
```

- [ ] **Step 2: Replace app/globals.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --gold-bright: #F5C842;
  --gold-mid:    #C9A84C;
  --gold-dark:   #7A5C00;
  --dark-bg:     #060608;
  --dark-surface:#111118;
  --text-primary:#F0E6C8;
  --text-muted:  #A89060;
  --border-gold: rgba(197,163,76,0.2);
}

* { cursor: none; box-sizing: border-box; }
html { scroll-behavior: auto; }

body {
  background-color: #060608;
  color: #F0E6C8;
  font-family: var(--font-rajdhani), sans-serif;
  overflow-x: hidden;
}

/* Marquee */
@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
.marquee-track { animation: marquee 40s linear infinite; }

/* Gold shimmer text */
@keyframes shimmer {
  0%   { background-position: -200% center; }
  100% { background-position:  200% center; }
}
.gold-shimmer {
  background: linear-gradient(
    90deg,
    #C9A84C 0%, #F5C842 25%, #F0E6C8 50%, #F5C842 75%, #C9A84C 100%
  );
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: shimmer 3s linear infinite;
}

/* Animated grid overlay for hero */
.grid-overlay {
  background-image:
    linear-gradient(rgba(197,163,76,0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(197,163,76,0.04) 1px, transparent 1px);
  background-size: 80px 80px;
  mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
}

/* Scrollbar */
::-webkit-scrollbar { width: 3px; }
::-webkit-scrollbar-track { background: #060608; }
::-webkit-scrollbar-thumb { background: #C9A84C; border-radius: 2px; }

/* Section label style */
.section-label {
  font-family: var(--font-rajdhani), sans-serif;
  font-size: 0.75rem;
  letter-spacing: 0.4em;
  text-transform: uppercase;
  color: #A89060;
}

/* Touch devices: restore cursor */
@media (hover: none) { * { cursor: auto; } }
```

- [ ] **Step 3: Commit**

```bash
git add tailwind.config.ts app/globals.css
git commit -m "feat: configure tailwind design tokens and global styles"
```

---

### Task 4: app/layout.tsx

**Files:**
- Modify: `app/layout.tsx`

- [ ] **Step 1: Write layout.tsx**

```typescript
// app/layout.tsx
import type { Metadata } from 'next'
import { Cinzel, Rajdhani, Cormorant_Garamond } from 'next/font/google'
import './globals.css'
import LenisProvider from '@/components/providers/LenisProvider'
import CustomCursor from '@/components/ui/CustomCursor'
import ScrollProgressBar from '@/components/ui/ScrollProgressBar'

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  display: 'swap',
})

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-rajdhani',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Lahori Tech | Your Growth, Our Mission',
  description:
    'Lahori Tech is a full-service digital agency in Catonsville, MD. We deliver website development, UI/UX design, digital marketing, cybersecurity, SaaS, and ecommerce solutions.',
  openGraph: {
    title: 'Lahori Tech | Your Growth, Our Mission',
    description: 'Full-service digital agency based in Catonsville, MD.',
    url: 'https://lahoritech.com',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lahori Tech | Your Growth, Our Mission',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${rajdhani.variable} ${cormorant.variable}`}
    >
      <body>
        <LenisProvider>
          <ScrollProgressBar />
          <CustomCursor />
          {children}
        </LenisProvider>
      </body>
    </html>
  )
}
```

- [ ] **Step 2: Verify TypeScript**

```powershell
npx tsc --noEmit
```

Expected: Errors only about missing component files (not yet created) — no font or metadata errors.

- [ ] **Step 3: Commit**

```bash
git add app/layout.tsx
git commit -m "feat: add layout with Google Fonts and SEO metadata"
```

---

### Task 5: LenisProvider

**Files:**
- Create: `components/providers/LenisProvider.tsx`

- [ ] **Step 1: Create LenisProvider.tsx**

```typescript
// components/providers/LenisProvider.tsx
'use client'
import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const rafLoop = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(rafLoop)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(rafLoop)
    }
  }, [])

  return <>{children}</>
}
```

- [ ] **Step 2: Commit**

```bash
git add components/providers/LenisProvider.tsx
git commit -m "feat: add Lenis smooth scroll provider synced with GSAP ticker"
```

---

### Task 6: ScrollProgressBar + CustomCursor

**Files:**
- Create: `components/ui/ScrollProgressBar.tsx`
- Create: `components/ui/CustomCursor.tsx`

- [ ] **Step 1: Create ScrollProgressBar.tsx**

```typescript
// components/ui/ScrollProgressBar.tsx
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
```

- [ ] **Step 2: Create CustomCursor.tsx**

```typescript
// components/ui/CustomCursor.tsx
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
```

- [ ] **Step 3: Commit**

```bash
git add components/ui/ScrollProgressBar.tsx components/ui/CustomCursor.tsx
git commit -m "feat: add scroll progress bar and custom gold cursor"
```

---

### Task 7: GoldButton + ServiceModal + services data

**Files:**
- Create: `lib/services-data.ts`
- Create: `components/ui/GoldButton.tsx`
- Create: `components/ui/ServiceModal.tsx`

- [ ] **Step 1: Create lib/services-data.ts**

```typescript
// lib/services-data.ts
export interface Service {
  id: string
  title: string
  shortDesc: string
  icon: string
  fullDesc: string
  features: string[]
}

export const services: Service[] = [
  {
    id: 'web-dev',
    title: 'Website Development',
    icon: '⚡',
    shortDesc: 'Custom, high-performance websites built for conversions.',
    fullDesc: 'We craft bespoke websites that drive real business results. From landing pages to complex web applications, our team leverages Next.js, React, and modern architecture to deliver scalable, secure, and lightning-fast digital experiences.',
    features: ['Custom CMS Integration', 'SEO-Optimized Architecture', 'Performance Tuned (Core Web Vitals)', 'Mobile-First Responsive Design'],
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    icon: '✦',
    shortDesc: 'Pixel-perfect interfaces that users love.',
    fullDesc: 'Our design team creates intuitive, visually stunning interfaces grounded in user research. Every pixel is intentional — from wireframes to high-fidelity prototypes, we design experiences that convert visitors into loyal customers.',
    features: ['User Research & Personas', 'Wireframing & Prototyping', 'Design Systems', 'Usability Testing'],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    icon: '◈',
    shortDesc: 'Data-driven campaigns that grow your reach.',
    fullDesc: 'From SEO to paid advertising, we build and execute full-funnel digital marketing strategies tailored to your industry. We measure everything and optimize relentlessly to maximize your ROI.',
    features: ['SEO & Content Strategy', 'Google & Meta Ads', 'Social Media Management', 'Analytics & Reporting'],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity as a Service',
    icon: '⬡',
    shortDesc: 'Enterprise-grade security for your digital assets.',
    fullDesc: 'Our CaaS offering provides continuous monitoring, vulnerability assessments, and incident response. We protect your business with the same tools used by Fortune 500 companies, at a fraction of the cost.',
    features: ['24/7 Threat Monitoring', 'Penetration Testing', 'Compliance Audits (SOC2, HIPAA)', 'Incident Response'],
  },
  {
    id: 'saas',
    title: 'Software as a Service',
    icon: '◎',
    shortDesc: 'Custom SaaS platforms built to scale.',
    fullDesc: 'We design, develop, and launch SaaS products from the ground up — including multi-tenancy architecture, subscription billing, user dashboards, and API integrations. Your idea, our execution.',
    features: ['Multi-Tenant Architecture', 'Stripe/Payment Integration', 'Admin Dashboards', 'API Development'],
  },
  {
    id: 'ecommerce',
    title: 'Ecommerce Solutions',
    icon: '◇',
    shortDesc: 'Online stores that drive sales around the clock.',
    fullDesc: 'From Shopify customization to fully custom ecommerce platforms, we build stores that convert. We handle UX optimization, payment gateways, inventory systems, and everything in between.',
    features: ['Shopify & WooCommerce', 'Custom Checkout Flows', 'Inventory Management', 'Conversion Optimization'],
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    icon: '✧',
    shortDesc: 'Brand identities that command attention.',
    fullDesc: 'From logo design to full brand identity systems, our designers create visuals that are instantly recognizable and consistently applied across all touchpoints — digital and print.',
    features: ['Logo & Brand Identity', 'Print & Digital Collateral', 'Social Media Graphics', 'Brand Guidelines'],
  },
  {
    id: 'remote-work',
    title: 'Remote Work Infrastructure',
    icon: '⬢',
    shortDesc: 'Seamless remote operations for modern teams.',
    fullDesc: 'We design and implement complete remote work ecosystems — secure VPNs, cloud workspaces, collaboration tools, and IT support. Your team works efficiently from anywhere in the world.',
    features: ['Cloud Workspace Setup', 'VPN & Security', 'Collaboration Tools (Slack, Teams)', '24/7 IT Support'],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    icon: '◉',
    shortDesc: 'Turn your data into competitive advantage.',
    fullDesc: 'We build data pipelines, dashboards, and analytics platforms that give you real-time visibility into your business. From Google Analytics to custom BI tools, we make your data actionable.',
    features: ['BI Dashboards', 'Data Pipeline Engineering', 'Predictive Analytics', 'Google Analytics & GA4 Setup'],
  },
]
```

- [ ] **Step 2: Create components/ui/GoldButton.tsx**

```typescript
// components/ui/GoldButton.tsx
import React from 'react'

interface GoldButtonProps {
  children: React.ReactNode
  variant?: 'filled' | 'outline'
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  className?: string
  href?: string
  target?: string
  disabled?: boolean
}

export default function GoldButton({
  children,
  variant = 'filled',
  onClick,
  type = 'button',
  className = '',
  href,
  target,
  disabled,
}: GoldButtonProps) {
  const base =
    'relative inline-flex items-center justify-center px-8 py-3.5 font-cinzel text-xs tracking-[0.25em] uppercase overflow-hidden transition-all duration-300 group'

  const filled =
    'bg-gradient-to-r from-gold-dark via-gold-mid to-gold-bright text-dark-bg font-bold hover:brightness-110'

  const outline =
    'border border-gold-mid text-gold-mid hover:text-dark-bg'

  const inner = (
    <>
      {variant === 'outline' && (
        <span className="absolute inset-0 bg-gradient-to-r from-gold-dark via-gold-mid to-gold-bright transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        target={target}
        onClick={onClick}
        className={`${base} ${variant === 'filled' ? filled : outline} ${className}`}
      >
        {inner}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variant === 'filled' ? filled : outline} ${className} disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      {inner}
    </button>
  )
}
```

- [ ] **Step 3: Create components/ui/ServiceModal.tsx**

```typescript
// components/ui/ServiceModal.tsx
'use client'
import * as Dialog from '@radix-ui/react-dialog'
import { motion, AnimatePresence } from 'framer-motion'
import type { Service } from '@/lib/services-data'

interface ServiceModalProps {
  service: Service | null
  open: boolean
  onClose: () => void
}

export default function ServiceModal({ service, open, onClose }: ServiceModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={(v) => !v && onClose()}>
      <AnimatePresence>
        {open && service && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[1000] bg-dark-bg/90 backdrop-blur-sm"
              />
            </Dialog.Overlay>

            <Dialog.Content asChild>
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                className="fixed inset-0 z-[1001] flex items-center justify-center p-6"
              >
                <div className="relative w-full max-w-2xl bg-dark-surface border border-[rgba(197,163,76,0.3)] p-10">
                  {/* Corner decorations */}
                  <span className="absolute top-0 left-0 w-6 h-6 border-t border-l border-gold-mid" />
                  <span className="absolute top-0 right-0 w-6 h-6 border-t border-r border-gold-mid" />
                  <span className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-gold-mid" />
                  <span className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-gold-mid" />

                  <Dialog.Close
                    className="absolute top-4 right-4 text-text-muted hover:text-gold-mid transition-colors font-rajdhani text-xs tracking-widest uppercase"
                  >
                    ✕ Close
                  </Dialog.Close>

                  <div className="text-4xl mb-4">{service.icon}</div>
                  <Dialog.Title className="font-cinzel text-2xl text-text-primary tracking-wider mb-3">
                    {service.title}
                  </Dialog.Title>

                  <p className="font-rajdhani text-text-muted text-base leading-relaxed mb-6">
                    {service.fullDesc}
                  </p>

                  <div className="border-t border-[rgba(197,163,76,0.2)] pt-6">
                    <p className="section-label mb-4">What&apos;s included</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-center gap-3 font-rajdhani text-sm text-text-primary">
                          <span className="text-gold-mid">◆</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <a
                      href="#contact"
                      onClick={onClose}
                      className="inline-flex items-center gap-2 font-cinzel text-xs tracking-widest uppercase text-dark-bg bg-gradient-to-r from-gold-dark via-gold-mid to-gold-bright px-8 py-3.5 hover:brightness-110 transition-all"
                    >
                      Start This Project
                    </a>
                  </div>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add lib/services-data.ts components/ui/GoldButton.tsx components/ui/ServiceModal.tsx
git commit -m "feat: add services data, GoldButton, and ServiceModal"
```

---

### Task 8: HeroScene (Three.js)

**Files:**
- Create: `components/three/HeroScene.tsx`

- [ ] **Step 1: Create HeroScene.tsx**

```typescript
// components/three/HeroScene.tsx
'use client'
import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const PARTICLE_COUNT = 200
const CONNECT_DIST_SQ = 16   // 4 units²
const MAX_LINES = 800

function ParticleField() {
  const groupRef   = useRef<THREE.Group>(null)
  const lineGeoRef = useRef<THREE.BufferGeometry>(null)
  const mouse      = useRef({ x: 0, y: 0 })
  const { camera } = useThree()

  const positions = useMemo(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3)
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 20
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    return arr
  }, [])

  const lineBuf = useMemo(() => new Float32Array(MAX_LINES * 6), [])

  useEffect(() => {
    if (!lineGeoRef.current) return
    const attr = new THREE.BufferAttribute(lineBuf, 3)
    attr.setUsage(THREE.DynamicDrawUsage)
    lineGeoRef.current.setAttribute('position', attr)

    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth  - 0.5) * 2
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove)
    return () => window.removeEventListener('mousemove', onMouseMove)
  }, [lineBuf])

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.04
      groupRef.current.rotation.x += delta * 0.01
    }

    // Camera parallax
    camera.position.x += (mouse.current.x  * 1.5 - camera.position.x) * 0.04
    camera.position.y += (-mouse.current.y * 1.5 - camera.position.y) * 0.04
    camera.lookAt(0, 0, 0)

    // Update connecting lines
    if (!lineGeoRef.current?.attributes.position) return
    let lineIdx = 0
    for (let i = 0; i < PARTICLE_COUNT && lineIdx < MAX_LINES; i++) {
      for (let j = i + 1; j < PARTICLE_COUNT && lineIdx < MAX_LINES; j++) {
        const dx = positions[i*3]   - positions[j*3]
        const dy = positions[i*3+1] - positions[j*3+1]
        const dz = positions[i*3+2] - positions[j*3+2]
        if (dx*dx + dy*dy + dz*dz < CONNECT_DIST_SQ) {
          lineBuf[lineIdx*6]   = positions[i*3];   lineBuf[lineIdx*6+1] = positions[i*3+1]; lineBuf[lineIdx*6+2] = positions[i*3+2]
          lineBuf[lineIdx*6+3] = positions[j*3];   lineBuf[lineIdx*6+4] = positions[j*3+1]; lineBuf[lineIdx*6+5] = positions[j*3+2]
          lineIdx++
        }
      }
    }
    const posAttr = lineGeoRef.current.attributes.position as THREE.BufferAttribute
    posAttr.needsUpdate = true
    lineGeoRef.current.setDrawRange(0, lineIdx * 2)
  })

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" array={positions} count={PARTICLE_COUNT} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.06} color="#C9A84C" sizeAttenuation transparent opacity={0.85} />
      </points>
      <lineSegments>
        <bufferGeometry ref={lineGeoRef} />
        <lineBasicMaterial color="#C9A84C" transparent opacity={0.15} />
      </lineSegments>
    </group>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 12], fov: 60 }}
      style={{ background: 'transparent' }}
      gl={{ antialias: false, alpha: true }}
    >
      <ParticleField />
    </Canvas>
  )
}
```

- [ ] **Step 2: Verify TypeScript**

```powershell
npx tsc --noEmit
```

Expected: No errors on HeroScene.tsx (R3F JSX types resolved via @react-three/fiber).

- [ ] **Step 3: Commit**

```bash
git add components/three/HeroScene.tsx
git commit -m "feat: add Three.js particle field hero scene"
```

---

### Task 9: Preloader

**Files:**
- Create: `components/sections/Preloader.tsx`

- [ ] **Step 1: Create Preloader.tsx**

```typescript
// components/sections/Preloader.tsx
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
    const id = setInterval(step, 48) // 50 steps × 48ms ≈ 2.4s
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
          {/* Corner marks */}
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

          {/* Progress bar */}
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
```

- [ ] **Step 2: Commit**

```bash
git add components/sections/Preloader.tsx
git commit -m "feat: add fullscreen preloader with gold progress bar"
```

---

### Task 10: Nav

**Files:**
- Create: `components/sections/Nav.tsx`

- [ ] **Step 1: Create Nav.tsx**

```typescript
// components/sections/Nav.tsx
'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import GoldButton from '@/components/ui/GoldButton'

const links = [
  { label: 'Home',     href: '#hero' },
  { label: 'About',    href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Process',  href: '#process' },
  { label: 'Contact',  href: '#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'backdrop-blur-md bg-[rgba(17,17,24,0.85)] border-b border-[rgba(197,163,76,0.15)] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="relative flex items-center h-10 w-36">
            <Image
              src="/images/logo.png"
              alt="Lahori Tech"
              fill
              style={{ objectFit: 'contain', objectPosition: 'left' }}
              priority
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
            />
            <span className="font-cinzel text-lg tracking-[0.2em] text-gold-mid absolute inset-0 flex items-center">
              LAHORI TECH
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-10">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="font-rajdhani text-sm tracking-[0.2em] uppercase text-text-muted hover:text-gold-mid transition-colors duration-300"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA + hamburger */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:block">
              <GoldButton href="#contact" variant="filled">Get Started</GoldButton>
            </div>
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              className="lg:hidden flex flex-col justify-center items-center w-8 h-8 gap-[5px]"
            >
              <motion.span animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }} transition={{ duration: 0.25 }} className="w-6 h-px bg-gold-mid block" />
              <motion.span animate={open ? { opacity: 0 } : { opacity: 1 }} transition={{ duration: 0.2 }} className="w-6 h-px bg-gold-mid block" />
              <motion.span animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} transition={{ duration: 0.25 }} className="w-6 h-px bg-gold-mid block" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-dark-bg/97 backdrop-blur-xl flex flex-col items-center justify-center lg:hidden"
          >
            <ul className="flex flex-col items-center gap-8">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-cinzel text-2xl tracking-[0.2em] text-text-primary hover:text-gold-mid transition-colors"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <motion.li initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: links.length * 0.08 }}>
                <GoldButton href="#contact" onClick={() => setOpen(false)}>Get Started</GoldButton>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add components/sections/Nav.tsx
git commit -m "feat: add fixed nav with glassmorphism scroll effect and mobile menu"
```

---

### Task 11: Hero section

**Files:**
- Create: `components/sections/Hero.tsx`

- [ ] **Step 1: Create Hero.tsx**

```typescript
// components/sections/Hero.tsx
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
      {/* Three.js */}
      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>
      {/* Grid overlay */}
      <div className="absolute inset-0 z-[1] grid-overlay pointer-events-none" />
      {/* Dark gradient bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-40 z-[2] bg-gradient-to-t from-dark-bg to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-32 pb-20 grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12 items-center">
        {/* Left: headline */}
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

        {/* Right: floating stat cards */}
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

      {/* Scroll indicator */}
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
```

- [ ] **Step 2: Commit**

```bash
git add components/sections/Hero.tsx
git commit -m "feat: add hero section with Three.js background and gold headline"
```

---

### Task 12: Marquee + About

**Files:**
- Create: `components/sections/MarqueeSection.tsx`
- Create: `components/sections/About.tsx`

- [ ] **Step 1: Create MarqueeSection.tsx**

```typescript
// components/sections/MarqueeSection.tsx
export default function MarqueeSection() {
  const items = [
    'Website Development', 'UI/UX Design', 'Digital Marketing',
    'Cybersecurity as a Service', 'SaaS Development', 'Ecommerce Solutions',
    'Graphic Design', 'Remote Work Infrastructure', 'Data Analytics',
  ]
  const repeated = [...items, ...items] // double for seamless loop

  return (
    <div className="py-6 border-y border-[rgba(197,163,76,0.15)] overflow-hidden bg-dark-surface/40">
      <div className="marquee-track flex gap-0 whitespace-nowrap">
        {repeated.map((item, i) => (
          <span key={i} className="flex items-center font-rajdhani text-sm tracking-[0.2em] uppercase text-text-muted px-8">
            {item}
            <span className="ml-8 text-gold-dark">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Create About.tsx**

```typescript
// components/sections/About.tsx
'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'

const features = [
  { icon: '⬡', title: 'Security First',    desc: 'Enterprise-grade protection on every project we deliver.' },
  { icon: '⚡', title: 'Rapid Delivery',    desc: 'Agile sprints and clear milestones, shipped on time.' },
  { icon: '◎', title: 'Client-Centered',   desc: '98% retention because we treat your goals as our own.' },
  { icon: '◈', title: 'Data-Driven',        desc: 'Every decision backed by analytics and measurable outcomes.' },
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
        {/* Left */}
        <div className="about-left">
          <div className="relative border border-[rgba(197,163,76,0.2)] aspect-square max-w-sm mx-auto lg:mx-0 flex items-center justify-center bg-dark-surface/60">
            {/* Corner brackets */}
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

            {/* 14 Years badge */}
            <div className="absolute -bottom-5 -right-5 bg-gold-mid text-dark-bg px-5 py-3 text-center">
              <div className="font-cinzel text-xl font-bold">14</div>
              <div className="font-rajdhani text-xs tracking-widest uppercase">Years</div>
            </div>
          </div>
        </div>

        {/* Right */}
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
```

- [ ] **Step 3: Commit**

```bash
git add components/sections/MarqueeSection.tsx components/sections/About.tsx
git commit -m "feat: add marquee ticker and about section with GSAP reveal"
```

---

### Task 13: Services section (GSAP horizontal pin)

**Files:**
- Create: `components/sections/Services.tsx`

- [ ] **Step 1: Create Services.tsx**

```typescript
// components/sections/Services.tsx
'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { services } from '@/lib/services-data'
import type { Service } from '@/lib/services-data'
import ServiceModal from '@/components/ui/ServiceModal'

export default function Services() {
  const sectionRef  = useRef<HTMLElement>(null)
  const trackRef    = useRef<HTMLDivElement>(null)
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
        {/* Section header visible above the scroll track */}
        <div className="max-w-7xl mx-auto px-6 pt-32 pb-12">
          <p className="section-label mb-4">What We Do</p>
          <h2 className="font-cinzel text-4xl md:text-5xl text-text-primary">
            Our <span className="text-gold-mid">Services</span>
          </h2>
        </div>

        {/* Horizontal scroll track */}
        <div
          ref={trackRef}
          className="flex gap-0 lg:w-max w-full flex-col lg:flex-row"
        >
          {services.map((service, i) => (
            <div
              key={service.id}
              className={`
                flex-shrink-0 w-full lg:w-[380px] border-b lg:border-b-0 lg:border-r border-[rgba(197,163,76,0.15)]
                p-10 flex flex-col justify-between min-h-[320px] group
                hover:bg-dark-surface/60 transition-colors duration-300
              `}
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
                {/* Gold underline animation */}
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
```

- [ ] **Step 2: Commit**

```bash
git add components/sections/Services.tsx
git commit -m "feat: add services section with GSAP horizontal pin and modals"
```

---

### Task 14: Stats + Process + Testimonials

**Files:**
- Create: `components/sections/Stats.tsx`
- Create: `components/sections/Process.tsx`
- Create: `components/sections/Testimonials.tsx`

- [ ] **Step 1: Create Stats.tsx**

```typescript
// components/sections/Stats.tsx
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

function Counter({ end, suffix, label, prefix = '' }: StatConfig) {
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
```

- [ ] **Step 2: Create Process.tsx**

```typescript
// components/sections/Process.tsx
'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const steps = [
  { num: '01', title: 'Discovery',    desc: 'Deep-dive into your goals, audience, and competitive landscape.' },
  { num: '02', title: 'Strategy',     desc: 'Data-driven roadmap tailored to your business objectives.' },
  { num: '03', title: 'Design',       desc: 'Stunning visuals and UX that reflect your brand identity.' },
  { num: '04', title: 'Development',  desc: 'Robust, scalable solutions built with cutting-edge technology.' },
  { num: '05', title: 'Launch',       desc: 'Precision deployment with ongoing support and optimization.' },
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

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line — desktop only */}
          <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-px bg-[rgba(197,163,76,0.2)]" />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {steps.map((step) => (
              <div key={step.num} className="process-step flex flex-col items-center text-center group">
                {/* Circle */}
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
```

- [ ] **Step 3: Create Testimonials.tsx**

```typescript
// components/sections/Testimonials.tsx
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
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-gold-mid text-sm">★</span>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="font-cormorant italic text-xl text-text-primary leading-relaxed mb-8 flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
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
```

- [ ] **Step 4: Commit**

```bash
git add components/sections/Stats.tsx components/sections/Process.tsx components/sections/Testimonials.tsx
git commit -m "feat: add stats counter, process timeline, and testimonials sections"
```

---

### Task 15: CtaBanner + Contact + Footer

**Files:**
- Create: `components/sections/CtaBanner.tsx`
- Create: `components/sections/Contact.tsx`
- Create: `app/api/contact/route.ts`
- Create: `components/sections/Footer.tsx`

- [ ] **Step 1: Create CtaBanner.tsx**

```typescript
// components/sections/CtaBanner.tsx
import GoldButton from '@/components/ui/GoldButton'

export default function CtaBanner() {
  return (
    <section className="py-32 bg-dark-bg">
      <div className="max-w-4xl mx-auto px-6 text-center relative">
        {/* Corner decorations */}
        <span className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-gold-mid opacity-40" />
        <span className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-gold-mid opacity-40" />
        <span className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-gold-mid opacity-40" />
        <span className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-gold-mid opacity-40" />

        <div className="py-16 px-8 border border-[rgba(197,163,76,0.15)] bg-dark-surface/40">
          <p className="section-label mb-6">Ready to Begin?</p>
          <h2 className="font-cinzel text-4xl md:text-5xl lg:text-6xl text-text-primary leading-tight mb-6">
            Let&apos;s Build Something <span className="text-gold-mid">Extraordinary</span>
          </h2>
          <p className="font-rajdhani text-text-muted text-lg tracking-widest mb-10">
            Your Growth, Our Mission — Let&apos;s make it happen.
          </p>
          <GoldButton href="#contact" variant="filled" className="text-sm">
            Start Your Project Today
          </GoldButton>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Create Contact.tsx**

```typescript
// components/sections/Contact.tsx
'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import * as Select from '@radix-ui/react-select'
import GoldButton from '@/components/ui/GoldButton'
import { services } from '@/lib/services-data'

const schema = z.object({
  name:    z.string().min(2, 'Name must be at least 2 characters'),
  email:   z.string().email('Please enter a valid email'),
  service: z.string().min(1, 'Please select a service'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})
type FormData = z.infer<typeof schema>

const contactInfo = [
  { icon: '✉', label: 'Email',   value: 'info@lahoritech.com',  href: 'mailto:info@lahoritech.com' },
  { icon: '✆', label: 'Phone',   value: '+1 786-432-2221',       href: 'tel:+17864322221' },
  { icon: '◎', label: 'Address', value: 'Catonsville, MD 21228', href: '#' },
]

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const selectedService = watch('service')

  const onSubmit = async (data: FormData) => {
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error()
      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    }
  }

  const inputClass =
    'w-full bg-dark-surface/60 border border-[rgba(197,163,76,0.2)] text-text-primary font-rajdhani text-base px-4 py-3 focus:outline-none focus:border-gold-mid transition-colors duration-300 placeholder:text-text-muted/50'

  return (
    <section id="contact" className="py-32 bg-dark-surface/20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left: info */}
        <div>
          <p className="section-label mb-4">Get in Touch</p>
          <h2 className="font-cinzel text-4xl md:text-5xl text-text-primary mb-8">
            Let&apos;s <span className="text-gold-mid">Connect</span>
          </h2>
          <p className="font-rajdhani text-text-muted text-lg leading-relaxed mb-12">
            Ready to elevate your digital presence? Reach out and a member of our team will respond within 24 hours.
          </p>

          <div className="flex flex-col gap-6 mb-12">
            {contactInfo.map((c) => (
              <a
                key={c.label}
                href={c.href}
                className="flex items-center gap-5 group"
              >
                <div className="w-12 h-12 border border-[rgba(197,163,76,0.2)] flex items-center justify-center text-gold-mid group-hover:bg-gold-mid group-hover:text-dark-bg transition-all duration-300">
                  {c.icon}
                </div>
                <div>
                  <p className="section-label text-[10px] mb-0.5">{c.label}</p>
                  <p className="font-rajdhani text-text-primary group-hover:text-gold-mid transition-colors duration-300">
                    {c.value}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Cal.com placeholder */}
          <div className="border border-[rgba(197,163,76,0.15)] p-6 bg-dark-surface/40">
            <p className="section-label mb-2">Book a Call</p>
            <p className="font-rajdhani text-text-muted text-sm">
              Calendar booking integration coming soon.
            </p>
          </div>
        </div>

        {/* Right: form */}
        <div>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <div>
              <input {...register('name')} placeholder="Your Name" className={inputClass} />
              {errors.name && <p className="mt-1 text-gold-bright text-xs font-rajdhani">{errors.name.message}</p>}
            </div>
            <div>
              <input {...register('email')} type="email" placeholder="Email Address" className={inputClass} />
              {errors.email && <p className="mt-1 text-gold-bright text-xs font-rajdhani">{errors.email.message}</p>}
            </div>

            {/* Radix Select */}
            <div>
              <Select.Root value={selectedService} onValueChange={(v) => setValue('service', v, { shouldValidate: true })}>
                <Select.Trigger className={`${inputClass} flex items-center justify-between`}>
                  <Select.Value placeholder="Select a Service" />
                  <Select.Icon className="text-gold-mid">▾</Select.Icon>
                </Select.Trigger>
                <Select.Portal>
                  <Select.Content className="bg-dark-surface border border-[rgba(197,163,76,0.3)] z-[2000] max-h-72 overflow-auto">
                    <Select.Viewport>
                      {services.map((s) => (
                        <Select.Item
                          key={s.id}
                          value={s.id}
                          className="px-4 py-3 font-rajdhani text-sm text-text-muted hover:text-gold-mid hover:bg-dark-bg/60 cursor-pointer outline-none data-[highlighted]:text-gold-mid data-[highlighted]:bg-dark-bg/60"
                        >
                          <Select.ItemText>{s.title}</Select.ItemText>
                        </Select.Item>
                      ))}
                    </Select.Viewport>
                  </Select.Content>
                </Select.Portal>
              </Select.Root>
              {errors.service && <p className="mt-1 text-gold-bright text-xs font-rajdhani">{errors.service.message}</p>}
            </div>

            <div>
              <textarea
                {...register('message')}
                rows={5}
                placeholder="Tell us about your project..."
                className={`${inputClass} resize-none`}
              />
              {errors.message && <p className="mt-1 text-gold-bright text-xs font-rajdhani">{errors.message.message}</p>}
            </div>

            <GoldButton type="submit" variant="filled" disabled={status === 'loading'} className="w-full justify-center">
              {status === 'loading' ? 'Sending...' : 'Send Message'}
            </GoldButton>

            {status === 'success' && (
              <p className="font-rajdhani text-gold-mid text-sm tracking-wider text-center">
                ✓ Message sent! We&apos;ll be in touch within 24 hours.
              </p>
            )}
            {status === 'error' && (
              <p className="font-rajdhani text-gold-bright text-sm tracking-wider text-center">
                Something went wrong. Please email us directly at info@lahoritech.com
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Create app/api/contact/route.ts**

```typescript
// app/api/contact/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(req: NextRequest) {
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: 'Email service not configured' }, { status: 503 })
  }

  let body: { name?: string; email?: string; service?: string; message?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const { name, email, service, message } = body
  if (!name || !email || !service || !message) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const resend = new Resend(process.env.RESEND_API_KEY)

  try {
    await resend.emails.send({
      from: 'Lahori Tech Website <noreply@lahoritech.com>',
      to:   'info@lahoritech.com',
      replyTo: email,
      subject: `New Inquiry: ${service} — from ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px;">
          <h2 style="color: #C9A84C;">New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Service:</strong> ${service}</p>
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${message}</p>
        </div>
      `,
    })
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
  }
}
```

- [ ] **Step 4: Create Footer.tsx**

```typescript
// components/sections/Footer.tsx
import Image from 'next/image'

const navLinks  = ['Home', 'About', 'Services', 'Process', 'Contact']
const socials   = [
  { label: 'LinkedIn',  href: 'https://linkedin.com' },
  { label: 'Twitter',   href: 'https://twitter.com' },
  { label: 'Facebook',  href: 'https://facebook.com' },
  { label: 'Instagram', href: 'https://instagram.com' },
]

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(197,163,76,0.15)] bg-dark-bg py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="relative h-10 w-36 mb-4">
              <Image src="/images/logo.png" alt="Lahori Tech" fill style={{ objectFit: 'contain', objectPosition: 'left' }}
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
              />
            </div>
            <h3 className="font-cinzel text-lg tracking-[0.2em] text-gold-mid mb-3">LAHORI TECH</h3>
            <p className="font-rajdhani text-text-muted text-sm leading-relaxed">
              Your Growth, Our Mission.<br />
              Catonsville, MD 21228
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="section-label mb-5">Navigation</p>
            <ul className="flex flex-col gap-3">
              {navLinks.map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`} className="font-rajdhani text-sm text-text-muted hover:text-gold-mid transition-colors tracking-wider">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="section-label mb-5">Contact</p>
            <div className="flex flex-col gap-3 font-rajdhani text-sm text-text-muted">
              <a href="mailto:info@lahoritech.com" className="hover:text-gold-mid transition-colors">info@lahoritech.com</a>
              <a href="tel:+17864322221" className="hover:text-gold-mid transition-colors">+1 786-432-2221</a>
              <span>Catonsville, MD 21228</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[rgba(197,163,76,0.1)] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-rajdhani text-text-muted text-xs tracking-wider">
            © {new Date().getFullYear()} Lahori Tech. All rights reserved.
          </p>
          <div className="flex gap-6">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                className="font-rajdhani text-xs text-text-muted hover:text-gold-mid transition-colors tracking-wider">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
```

- [ ] **Step 5: Commit**

```bash
git add components/sections/CtaBanner.tsx components/sections/Contact.tsx app/api/contact/route.ts components/sections/Footer.tsx
git commit -m "feat: add CTA banner, contact form, API route, and footer"
```

---

### Task 16: Assemble app/page.tsx

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Write page.tsx**

```typescript
// app/page.tsx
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
```

- [ ] **Step 2: Commit**

```bash
git add app/page.tsx
git commit -m "feat: assemble all sections into page.tsx"
```

---

### Task 17: .env.local + final build verification

**Files:**
- Create: `.env.local`
- Modify: `.gitignore` (verify .env.local is ignored)

- [ ] **Step 1: Create .env.local**

```
RESEND_API_KEY=your_key_here
```

- [ ] **Step 2: Verify .env.local is in .gitignore**

Open `.gitignore` — confirm `.env.local` is listed. If not, add it:
```
.env.local
```

- [ ] **Step 3: Run TypeScript check**

```powershell
npx tsc --noEmit
```

Fix any type errors before proceeding.

- [ ] **Step 4: Run production build**

```powershell
npm run build
```

Expected output:
```
✓ Compiled successfully
✓ Collecting page data
✓ Generating static pages
Route (app)  Size
┌ ○ /        ...
└ ○ /api/contact ...
```

If build fails:
- Type errors → fix the specific file reported
- Missing module → verify all imports match file names exactly
- Image errors → ensure `public/images/` directory exists (even if empty)

- [ ] **Step 5: Smoke test dev server**

```powershell
npm run dev
```

Open `http://localhost:3000` and verify:
- Preloader appears and animates for ~2.5s
- Site fades in with nav, hero Three.js background
- Scroll through all sections
- Services horizontal scroll works on desktop
- Mobile: resize to 375px, verify hamburger menu works

- [ ] **Step 6: Final commit**

```bash
git add .gitignore
git commit -m "chore: add .env.local placeholder and verify production build"
```

---

## Post-Build Checklist

- [ ] Drop `public/images/logo.png` (provided by client) — fallback text wordmark is active until then
- [ ] Add `public/images/og-image.png` (1200×630) for social sharing
- [ ] Set real `RESEND_API_KEY` in `.env.local` when ready to test email
- [ ] Cal.com integration — future phase
