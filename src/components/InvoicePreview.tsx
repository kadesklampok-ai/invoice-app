'use client'

import { InvoiceData } from '@/app/page'

interface Props {
  data: InvoiceData
}

const currencies = [
  { code: 'IDR', symbol: 'Rp' },
  { code: 'USD', symbol: '$' },
  { code: 'EUR', symbol: '€' },
  { code: 'GBP', symbol: '£' },
  { code: 'SGD', symbol: 'S$' },
  { code: 'MYR', symbol: 'RM' },
]

export default function InvoicePreview({ data }: Props) {
  const subtotal = data.items.reduce((sum, item) => sum + item.quantity * item.price, 0)
  const taxAmount = subtotal * (data.tax / 100)
  const total = subtotal + taxAmount

  const formatCurrency = (amount: number) => {
    const curr = currencies.find(c => c.code === data.currency)
    if (data.currency === 'IDR') {
      return `${curr?.symbol} ${amount.toLocaleString('id-ID')}`
    }
    return `${curr?.symbol} ${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  const handlePrint = () => {
    window.print()
  }

  const handleDownloadHTML = () => {
    const content = document.getElementById('invoice-content')
    if (!content) return

    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Invoice ${data.invoiceNumber}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: Arial, sans-serif; padding: 40px; color: #1f2937; }
    .header { display: flex; justify-content: space-between; margin-bottom: 40px; }
    .invoice-title { font-size: 28px; font-weight: bold; color: #4f46e5; }
    .details { display: flex; justify-content: space-between; margin-bottom: 30px; }
    .details-section { width: 48%; }
    .details-section h3 { font-size: 12px; text-transform: uppercase; color: #9ca3af; margin-bottom: 8px; }
    .details-section p { margin-bottom: 4px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
    th { background: #f9fafb; padding: 12px; text-align: left; font-size: 12px; text-transform: uppercase; color: #6b7280; border-bottom: 2px solid #e5e7eb; }
    td { padding: 12px; border-bottom: 1px solid #f3f4f6; }
    .text-right { text-align: right; }
    .totals { margin-left: auto; width: 250px; }
    .totals .row { display: flex; justify-content: space-between; padding: 8px 0; }
    .totals .total { font-size: 18px; font-weight: bold; border-top: 2px solid #4f46e5; padding-top: 12px; color: #4f46e5; }
    .notes { margin-top: 30px; padding: 20px; background: #f9fafb; border-radius: 8px; }
    .notes h3 { margin-bottom: 8px; }
    .footer { margin-top: 40px; text-align: center; color: #9ca3af; font-size: 12px; }
    @media print { body { padding: 20px; } }
  </style>
</head>
<body>
  ${content.innerHTML}
</body>
</html>`

    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${data.invoiceNumber}.html`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      {/* Action buttons */}
      <div className="flex gap-3 print:hidden">
        <button onClick={handlePrint} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm font-medium flex items-center gap-2">
          🖨️ Print / Save as PDF
        </button>
        <button onClick={handleDownloadHTML} className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition text-sm font-medium flex items-center gap-2">
          📥 Download HTML
        </button>
      </div>

      {/* Invoice Preview */}
      <div id="invoice-content" className="bg-white rounded-xl shadow-lg border p-10 print:shadow-none print:border-none print:p-0">
        {/* Header */}
        <div className="flex justify-between items-start mb-10">
          <div>
            <h1 className="text-3xl font-bold text-indigo-600">INVOICE</h1>
            <p className="text-gray-500 mt-1">#{data.invoiceNumber}</p>
          </div>
          <div className="text-right text-sm text-gray-500">
            <p><span className="font-medium text-gray-700">Date:</span> {formatDate(data.date)}</p>
            <p><span className="font-medium text-gray-700">Due:</span> {formatDate(data.dueDate)}</p>
          </div>
        </div>

        {/* From / To */}
        <div className="grid grid-cols-2 gap-10 mb-10">
          <div>
            <h3 className="text-xs font-semibold uppercase text-gray-400 mb-2">From</h3>
            <p className="font-semibold text-gray-800">{data.fromName || 'Your Name'}</p>
            {data.fromEmail && <p className="text-sm text-gray-600">{data.fromEmail}</p>}
            {data.fromAddress && <p className="text-sm text-gray-600 whitespace-pre-line">{data.fromAddress}</p>}
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase text-gray-400 mb-2">Bill To</h3>
            <p className="font-semibold text-gray-800">{data.toName || 'Client Name'}</p>
            {data.toEmail && <p className="text-sm text-gray-600">{data.toEmail}</p>}
            {data.toAddress && <p className="text-sm text-gray-600 whitespace-pre-line">{data.toAddress}</p>}
          </div>
        </div>

        {/* Items Table */}
        <table className="w-full mb-8">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left py-3 px-4 text-xs font-semibold uppercase text-gray-500">Description</th>
              <th className="text-right py-3 px-4 text-xs font-semibold uppercase text-gray-500">Qty</th>
              <th className="text-right py-3 px-4 text-xs font-semibold uppercase text-gray-500">Price</th>
              <th className="text-right py-3 px-4 text-xs font-semibold uppercase text-gray-500">Amount</th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((item, i) => (
              <tr key={i} className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm">{item.description || '—'}</td>
                <td className="py-3 px-4 text-sm text-right">{item.quantity}</td>
                <td className="py-3 px-4 text-sm text-right">{formatCurrency(item.price)}</td>
                <td className="py-3 px-4 text-sm text-right font-medium">{formatCurrency(item.quantity * item.price)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className="flex justify-end mb-10">
          <div className="w-64 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            {data.tax > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Tax ({data.tax}%)</span>
                <span>{formatCurrency(taxAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-bold border-t-2 border-indigo-600 pt-2 text-indigo-600">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>
        </div>

        {/* Notes */}
        {data.notes && (
          <div className="bg-gray-50 rounded-lg p-5">
            <h3 className="text-xs font-semibold uppercase text-gray-400 mb-2">Notes</h3>
            <p className="text-sm text-gray-600 whitespace-pre-line">{data.notes}</p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-10 text-center text-xs text-gray-400">
          Thank you for your business!
        </div>
      </div>
    </div>
  )
}
