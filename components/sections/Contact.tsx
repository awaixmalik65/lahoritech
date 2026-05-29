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

  const { register, handleSubmit, setValue, watch, formState: { errors }, reset } =
    useForm<FormData>({ resolver: zodResolver(schema) })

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
              <a key={c.label} href={c.href} className="flex items-center gap-5 group">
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

          <div className="border border-[rgba(197,163,76,0.15)] p-6 bg-dark-surface/40">
            <p className="section-label mb-2">Book a Call</p>
            <p className="font-rajdhani text-text-muted text-sm">
              Calendar booking integration coming soon.
            </p>
          </div>
        </div>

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
