import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Arseny — Product Designer',
  description:
    'Product Designer with 5 years of experience in SaaS, E-commerce, Healthcare, and Developer Tools. An interactive portfolio experience.',
  keywords: ['Product Design', 'UX', 'UI', 'Portfolio', 'Framer Motion'],
  openGraph: {
    title: 'Arseny — Product Designer',
    type: 'website',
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="overflow-hidden">
        {children}
      </body>
    </html>
  )
}
