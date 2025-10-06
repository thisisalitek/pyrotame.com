import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { TranslationProvider } from '@/contexts/TranslationContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Pyrotame - Fire-Resistant Paint Technology',
  description: 'Revolutionary fire-resistant paint made with graphene technology by Pyrotame.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <TranslationProvider>
          <ThemeProvider>
            {children}
          </ThemeProvider>
        </TranslationProvider>
      </body>
    </html>
  )
}