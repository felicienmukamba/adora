import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Lora } from 'next/font/google'
import './globals.css'
import NextAuthProvider from '@/components/providers/session-provider'
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "sonner"

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const lora = Lora({ subsets: ['latin'], variable: '--font-lora' })

export const metadata: Metadata = {
  title: 'Collège Adora | Administration scolaire',
  description: 'Gestion des élèves, inscriptions, bulletins et archives du Collège Adora.',
  generator: 'v0.app',
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#102641',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html className="bg-background" lang="fr" suppressHydrationWarning>
      <body className={`${geist.variable} ${lora.variable} font-sans antialiased`}>
        <TooltipProvider>
          <NextAuthProvider>
            {children}
          </NextAuthProvider>
        </TooltipProvider>
        <Toaster richColors position="top-right" />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
