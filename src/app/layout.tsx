import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Yukta Baid — AI & Full-Stack Developer',
  description: 'Portfolio of Yukta Baid — Computer Science undergraduate passionate about Generative AI, agentic systems, and full-stack development.',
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
