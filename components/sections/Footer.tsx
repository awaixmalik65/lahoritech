import Image from 'next/image'

const navLinks = ['Home', 'About', 'Services', 'Process', 'Contact']
const socials  = [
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
          <div>
            <div className="relative h-10 w-36 mb-4">
              <Image src="/images/logo.png" alt="Lahori Tech" fill style={{ objectFit: 'contain', objectPosition: 'left' }}
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
              />
            </div>
            <h3 className="font-cinzel text-lg tracking-[0.2em] text-gold-mid mb-3">LAHORI TECH</h3>
            <p className="font-rajdhani text-text-muted text-sm leading-relaxed">
              Your Growth, Our Mission.<br />Catonsville, MD 21228
            </p>
          </div>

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

          <div>
            <p className="section-label mb-5">Contact</p>
            <div className="flex flex-col gap-3 font-rajdhani text-sm text-text-muted">
              <a href="mailto:info@lahoritech.com" className="hover:text-gold-mid transition-colors">info@lahoritech.com</a>
              <a href="tel:+17864322221" className="hover:text-gold-mid transition-colors">+1 786-432-2221</a>
              <span>Catonsville, MD 21228</span>
            </div>
          </div>
        </div>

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
