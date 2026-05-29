import GoldButton from '@/components/ui/GoldButton'

export default function CtaBanner() {
  return (
    <section className="py-32 bg-dark-bg">
      <div className="max-w-4xl mx-auto px-6 text-center relative">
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
