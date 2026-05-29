# Lahori Tech Website — Design Spec
**Date:** 2026-05-29  
**Status:** Approved

---

## Overview

Single-page luxury digital agency website for Lahori Tech (lahoritech.com), Catonsville MD. Black and gold aesthetic. Feels premium ($1M agency tier). All sections on `/` with modal popups for service details.

**Tagline:** Your Growth, Our Mission  
**Contact:** info@lahoritech.com | +1 786-432-2221 | Catonsville, MD 21228

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v3 + CSS custom properties |
| 3D | Three.js via @react-three/fiber + @react-three/drei |
| Animations | Framer Motion + GSAP + ScrollTrigger |
| Smooth Scroll | Lenis |
| Forms | React Hook Form + Zod |
| Email | Resend (API key via .env.local) |
| UI Primitives | Radix UI (Dialog for modals, Select for dropdown) |

---

## Design System

### Colors
```
--gold-bright: #F5C842
--gold-mid:    #C9A84C
--gold-dark:   #7A5C00
--dark-bg:     #060608
--dark-surface:#111118
--text-primary:#F0E6C8
--text-muted:  #A89060
--border:      rgba(197,163,76,0.2)
```

### Fonts (Google Fonts)
- **Cinzel** — headings, logo, nav
- **Rajdhani** — body text
- **Cormorant Garamond** — testimonial quotes

### Rules
- Zero purple, zero blue, zero white backgrounds
- Every border: `rgba(197,163,76,0.2)`
- Backgrounds: `#060608` → `#111118`
- Section padding: `8rem` vertical minimum
- Letter-spacing on uppercase labels: `0.15em`–`0.4em`

---

## File Structure

```
app/
  layout.tsx              # fonts, SEO metadata, cursor, lenis, scroll progress bar
  page.tsx                # all sections assembled
  globals.css             # CSS vars, tailwind base, marquee keyframes
  api/contact/route.ts    # Resend server route

components/
  three/
    HeroScene.tsx         # Three.js canvas — dynamic import ssr:false
  ui/
    GoldButton.tsx        # gold shimmer hover button
    CustomCursor.tsx      # gold dot + lagging ring, mix-blend-mode:difference
    ServiceModal.tsx      # Radix Dialog, gold-styled service detail popup
  sections/
    Preloader.tsx         # 2.5s fullscreen, gold progress bar, AnimatePresence
    Nav.tsx               # transparent→glassmorphism, hamburger on mobile
    Hero.tsx              # HeroScene + headline + CTAs + stats + scroll indicator
    Marquee.tsx           # CSS infinite scroll ticker
    About.tsx             # two-col, logo placeholder, 14yr badge, feature grid
    Services.tsx          # GSAP pin desktop, 1-col mobile, triggers ServiceModal
    Stats.tsx             # counter animation via useInView
    Process.tsx           # 5-step horizontal timeline, glow circles
    Testimonials.tsx      # 3 cards, Cormorant italic quotes, stars
    CtaBanner.tsx         # centered panel, corner decorations
    Contact.tsx           # two-col: info + RHF form
    Footer.tsx            # logo, nav, copyright, socials
  providers/
    LenisProvider.tsx     # smooth scroll context

public/images/            # logo.png (user-provided)
tailwind.config.ts        # gold color tokens, font families
.env.local                # RESEND_API_KEY=your_key_here
```

---

## Section Specs

### Preloader
- Full viewport, `#060608` bg, "LAHORI TECH" in Cinzel center
- Gold progress bar animates 0→100% over 2s
- `AnimatePresence` exit: fade + scale down
- Locks `document.body.overflow` during display

### Nav
- Fixed, `z-50`
- Default: transparent
- On scroll >80px: `backdrop-blur-md bg-[#111118]/80 border-b border-gold/20`
- Left: logo (`/images/logo.png`, fallback text wordmark)
- Center: Home, About, Services, Process, Contact
- Right: "Get Started" gold CTA button
- Mobile: hamburger → fullscreen overlay menu with staggered link animation

### Hero
- Full viewport height
- Background: `<HeroScene>` (Three.js, dynamic import)
- Overlay: CSS animated grid (gold lines, low opacity)
- Headline: "LAHORI TECH" — Cinzel, massive, gold shimmer gradient animation
- Subtitle: "Your Growth, Our Mission"
- CTAs: "Start Your Project" (gold filled) + "View Our Work" (outline)
- Right side: 3 floating stat counters (14+ Yrs, 500+ Projects, 98% Retention)
- Bottom: animated scroll arrow

### Three.js HeroScene
- 200 gold particles (`BufferGeometry`, `PointsMaterial` color `#C9A84C`)
- `mousemove` → camera parallax (subtle ±5° rotation)
- Line segments drawn between particles within 150px — redrawn each frame
- Dispose geometry + material on unmount

### Marquee
- Single row, infinite CSS scroll (left)
- Content: all 9 service names separated by gold diamond `◆`
- Speed: 40s loop

### About
- Two-column: left = decorative gold frame with logo placeholder, "14 Years" badge
- Right = headline, body copy, 4-item feature grid (icons: shield, rocket, users, chart)
- GSAP ScrollTrigger: left col slides from left, right col from right

### Services
- 9 services: Website Development, UI/UX Design, Digital Marketing, Cybersecurity as a Service (CaaS), Software as a Service (SaaS), Ecommerce Solutions, Graphic Design, Remote Work Infrastructure, Data Analytics
- Desktop: GSAP `ScrollTrigger` horizontal pin — cards scroll into view horizontally
- Mobile: vertical 1-col stack
- Each card: icon, title, 2-line description, "Explore →" button
- "Explore →" opens `ServiceModal` (Radix Dialog) with full description + features list

### Stats
- 4 counters: `14+` Years, `500+` Projects, `98%` Retention, `9` Services
- `useInView` triggers count-up animation (0 → target, 2s ease-out)
- Layout: 4-col desktop, 2-col mobile

### Process
- 5 steps: Discovery → Strategy → Design → Development → Launch
- Horizontal timeline with connecting gold line
- Step circles glow gold on hover (`box-shadow` pulse)
- GSAP ScrollTrigger stagger reveal

### Testimonials
- 3 cards, dark surface bg, gold border
- Quote in Cormorant Garamond italic
- 5 gold stars
- Author: name + title + initials avatar (gold circle)

### CTA Banner
- Full-width centered panel, `#111118` bg
- Gold corner decorations (SVG brackets)
- Headline: "Let's Build Something Extraordinary"
- Sub: "Your Growth, Our Mission"
- CTA: "Start Your Project Today" (gold filled)

### Contact
- Two-column
- Left: email, phone, address with gold icons; social links
- Right: form — name, email, service (Radix Select dropdown), message textarea, submit
- Validation: Zod schema client-side
- Submit: `POST /api/contact` → Resend → `info@lahoritech.com`
- Success state: gold inline confirmation message
- Cal.com integration: deferred (future phase)

### Footer
- Logo + tagline
- Nav links row
- Social icons (LinkedIn, Twitter/X, Facebook, Instagram)
- Copyright: "© 2024 Lahori Tech. All rights reserved."

---

## Cross-Cutting

### Custom Cursor
- Small gold dot (8px) + larger ring (32px) with CSS transition lag
- `mix-blend-mode: difference`
- Ring scales to 2× on hover over `<a>`, `<button>`, `[data-cursor-grow]`
- Hidden on touch devices (`@media (hover: none)`)

### Lenis Smooth Scroll
- `LenisProvider` wraps app in `layout.tsx`
- `lerp: 0.1`, `duration: 1.2`, `easing: easeInOutQuart`
- GSAP `ScrollTrigger` synced via `lenis.on('scroll', ScrollTrigger.update)`

### Scroll Progress Bar
- Fixed top-0, full width, height 2px
- `scaleX` driven by Framer Motion `useScroll` → `scrollYProgress`
- Gold gradient: `#F5C842` → `#C9A84C`

### SEO Metadata (layout.tsx)
```
title: "Lahori Tech | Your Growth, Our Mission"
description: "Lahori Tech is a full-service digital agency in Catonsville, MD offering website development, UI/UX design, digital marketing, cybersecurity, and more."
og:image: /images/og-image.png (placeholder)
```

---

## Environment Variables
```
RESEND_API_KEY=your_key_here
```

---

## Out of Scope (This Phase)
- Cal.com / Google Calendar integration
- Separate route pages (/about, /services, /contact)
- CMS / blog
- Authentication
