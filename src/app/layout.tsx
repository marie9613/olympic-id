import type { Metadata } from 'next'
import '@/styles/tokens.css'
import './globals.css'

export const metadata: Metadata = {
  title: 'Olympic ID — Sign in',
  description: 'Sign in or create your Olympic ID membership.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
