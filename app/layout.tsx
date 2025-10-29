import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Dr. Fuati Dental Clinic - Prof.Ass.Dr. Fuat Bislimi',
  description: 'High-quality dental care in Kumanovo, North Macedonia. Specialized in prosthodontics, dental implants, and oral surgery. Dental tourism packages available.',
  keywords: 'dental clinic, prosthodontics, dental implants, oral surgery, dental tourism, Kumanovo, North Macedonia',
  authors: [{ name: 'Dr. Fuati Dental Clinic' }],
  openGraph: {
    title: 'Dr. Fuati Dental Clinic',
    description: 'High-quality dental care in Kumanovo, North Macedonia',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html className={inter.className}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}
