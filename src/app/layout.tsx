import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'KompetenzPraktikum',
  description: 'Plattform für praktische Ausbildung mit KI-Unterstützung',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body className="bg-gray-50">{children}</body>
    </html>
  )
}
