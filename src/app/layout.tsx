import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'House of Emotion Photography - Wedding & Portrait Photography',
  description: 'Capturing your most precious moments with elegance and emotion. Professional wedding and portrait photography services.',
  keywords: 'wedding photography, portrait photography, engagement photos, bridal photography, couple photography',
  authors: [{ name: 'House of Emotion Photography' }],
  creator: 'House of Emotion Photography',
  publisher: 'House of Emotion Photography',
  robots: 'index, follow',
  metadataBase: new URL('https://houseofemotion.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://houseofemotion.com',
    siteName: 'House of Emotion Photography',
    title: 'House of Emotion Photography - Wedding & Portrait Photography',
    description: 'Capturing your most precious moments with elegance and emotion. Professional wedding and portrait photography services.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'House of Emotion Photography',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'House of Emotion Photography - Wedding & Portrait Photography',
    description: 'Capturing your most precious moments with elegance and emotion. Professional wedding and portrait photography services.',
    images: ['/og-image.jpg'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}