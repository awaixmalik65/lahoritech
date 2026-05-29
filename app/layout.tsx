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
