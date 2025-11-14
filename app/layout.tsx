import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Job Seeker Dashboard',
  description: 'Your career journey central hub',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
