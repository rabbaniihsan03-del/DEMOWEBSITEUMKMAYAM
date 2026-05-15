import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Archivo_Black } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({ 
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap"
})

const archivoBlack = Archivo_Black({ 
  subsets: ["latin"],
  weight: "400",
  variable: "--font-archivo-black",
  display: "swap"
})

export const metadata: Metadata = {
  title: 'rabbdev.ayam | Ayam Geprek Pedas yang Bikin Nagih',
  description: 'Nikmati ayam geprek dengan sambal khas yang bikin nagih! Harga ramah mahasiswa, rasa premium. Pesan sekarang via GoFood, ShopeeFood, atau WhatsApp.',
  keywords: ['ayam geprek', 'makanan pedas', 'street food', 'UMKM', 'makanan mahasiswa', 'ayam goreng'],
  openGraph: {
    title: 'rabbdev.ayam | Ayam Geprek Pedas yang Bikin Nagih',
    description: 'Nikmati ayam geprek dengan sambal khas yang bikin nagih! Harga ramah mahasiswa, rasa premium.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#C41E3A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} ${archivoBlack.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
