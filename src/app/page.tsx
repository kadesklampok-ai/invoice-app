'use client'

import { useState } from 'react'
import InvoiceForm from '@/components/InvoiceForm'
import InvoicePreview from '@/components/InvoicePreview'

export interface InvoiceItem {
  description: string
  quantity: number
  price: number
}

export interface InvoiceData {
  invoiceNumber: string
  date: string
  dueDate: string
  fromName: string
  fromEmail: string
  fromAddress: string
  toName: string
  toEmail: string
  toAddress: string
  items: InvoiceItem[]
  notes: string
  tax: number
  currency: string
}

const defaultData: InvoiceData = {
  invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
  date: new Date().toISOString().split('T')[0],
  dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  fromName: '',
  fromEmail: '',
  fromAddress: '',
  toName: '',
  toEmail: '',
  toAddress: '',
  items: [{ description: '', quantity: 1, price: 0 }],
  notes: '',
  tax: 0,
  currency: 'IDR',
}

export default function Home() {
  const [invoiceData, setInvoiceData] = useState<InvoiceData>(defaultData)
  const [showPreview, setShowPreview] = useState(false)

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-3xl">📄</span>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Invoice Generator</h1>
              <p className="text-xs text-gray-500">Free • No Signup • Instant PDF</p>
            </div>
          </div>
          <button
            onClick={() => setShowPreview(!showPreview)}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm font-medium"
          >
            {showPreview ? '✏️ Edit Invoice' : '👁️ Preview'}
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        {showPreview ? (
          <InvoicePreview data={invoiceData} />
        ) : (
          <InvoiceForm data={invoiceData} onChange={setInvoiceData} />
        )}
      </div>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-400 text-xs">
        Made with ❤️ — Free Invoice Generator
      </footer>
    </main>
  )
}
