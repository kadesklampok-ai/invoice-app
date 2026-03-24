import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Free Invoice Generator - Create Professional Invoices',
  description: 'Generate professional invoices for free. No signup required. Download as PDF instantly.',
  keywords: 'invoice generator, free invoice, PDF invoice, freelancer invoice, UMKM invoice',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}
