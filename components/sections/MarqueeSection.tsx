export default function MarqueeSection() {
  const items = [
    'Website Development', 'UI/UX Design', 'Digital Marketing',
    'Cybersecurity as a Service', 'SaaS Development', 'Ecommerce Solutions',
    'Graphic Design', 'Remote Work Infrastructure', 'Data Analytics',
  ]
  const repeated = [...items, ...items]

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
