import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, JetBrains_Mono, Crimson_Text, Cinzel } from 'next/font/google'
import { VideoBackground } from '@/components/video-background'
import { AudioController } from '@/components/audio-controller'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
})

const crimsonText = Crimson_Text({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-crimson-text',
})

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
})

export const metadata: Metadata = {
  title: 'Etzala Entscheiden! - Zeit für ein Meddl-Duell',
  description:
    'Das absurde Entweder-Oder-Kartenduell für Twitch-Streamer. Zieh eine Karte und lass die KI gnadenlos deinen persönlichen Steckbrief erstellen.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0d0a1a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className={`dark ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${crimsonText.variable} ${cinzel.variable}`}>
      <body className="bg-background font-serif antialiased">
        <VideoBackground />
        <AudioController />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
