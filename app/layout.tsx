import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Fargone | Adventure Trips with Tasha & Callum',
  description: 'Small group adventure trips for people who move — climbing, hiking, deep water soloing. Thailand, December 2026.',
  metadataBase: new URL('https://fargone.cc'),
  openGraph: {
    title: 'Fargone | Adventure Trips with Tasha & Callum',
    description: 'Small group adventure trips for people who move.',
    url: 'https://fargone.cc',
    siteName: 'Fargone',
    images: [{ url: 'https://assets.tourhero.com/jb9yz0z4o6neo8fvnbpjuv83wsnz' }],
  },
  twitter: { card: 'summary_large_image', site: '@fargonetour' },
  keywords: ['climbing trip Thailand', 'Krabi climbing group trip', 'deep water soloing Krabi', 'Chiang Mai climbing', 'adventure travel Thailand 2026', 'small group climbing trips'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
