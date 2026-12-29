import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ElderCare RO',
  description: 'Verified home care for elderly in Romania',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body className="bg-gray-50 text-gray-900">{children}</body>
    </html>
  )
}
