import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ElderCare.ro - Îngrijire la domiciliu pentru seniori',
  description: 'Conectăm familii cu îngrijitori verificați pentru persoane vârstnice în România. Deficit mare de servicii.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  )
}