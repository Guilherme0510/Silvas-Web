import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Silvas Web | Sites profissionais na Zona Norte de São Paulo',
  description: 'Sites profissionais para pequenos negócios da Zona Norte de São Paulo. Design, desenvolvimento e presença digital com contato direto pelo WhatsApp.',
  generator: 'Silvas Web',
  openGraph: {
    title: 'Silvas Web | Seu negócio merece um site à altura',
    description: 'Sites profissionais para pequenos negócios da Zona Norte de São Paulo.',
    locale: 'pt_BR',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#121116',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className="bg-background">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
