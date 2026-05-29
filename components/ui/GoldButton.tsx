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
