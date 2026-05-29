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
                  <span className="absolute top-0 left-0 w-6 h-6 border-t border-l border-gold-mid" />
                  <span className="absolute top-0 right-0 w-6 h-6 border-t border-r border-gold-mid" />
                  <span className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-gold-mid" />
                  <span className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-gold-mid" />

                  <Dialog.Close className="absolute top-4 right-4 text-text-muted hover:text-gold-mid transition-colors font-rajdhani text-xs tracking-widest uppercase">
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
