'use client'

import { InvoiceData, InvoiceItem } from '@/app/page'

interface Props {
  data: InvoiceData
  onChange: (data: InvoiceData) => void
}

const currencies = [
  { code: 'IDR', symbol: 'Rp', name: 'Indonesian Rupiah' },
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar' },
  { code: 'MYR', symbol: 'RM', name: 'Malaysian Ringgit' },
]

export default function InvoiceForm({ data, onChange }: Props) {
  const update = (field: keyof InvoiceData, value: any) => {
    onChange({ ...data, [field]: value })
  }

  const addItem = () => {
    update('items', [...data.items, { description: '', quantity: 1, price: 0 }])
  }

  const removeItem = (index: number) => {
    if (data.items.length > 1) {
      update('items', data.items.filter((_, i) => i !== index))
    }
  }

  const updateItem = (index: number, field: keyof InvoiceItem, value: any) => {
    const items = [...data.items]
    items[index] = { ...items[index], [field]: value }
    update('items', items)
  }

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

  const inputClass = "w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition text-sm"
  const labelClass = "block text-sm font-medium text-gray-700 mb-1"

  return (
    <div className="space-y-6">
      {/* Invoice Details */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">📋 Invoice Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className={labelClass}>Invoice Number</label>
            <input
              type="text"
              value={data.invoiceNumber}
              onChange={(e) => update('invoiceNumber', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Date</label>
            <input
              type="date"
              value={data.date}
              onChange={(e) => update('date', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Due Date</label>
            <input
              type="date"
              value={data.dueDate}
              onChange={(e) => update('dueDate', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Currency</label>
            <select
              value={data.currency}
              onChange={(e) => update('currency', e.target.value)}
              className={inputClass}
            >
              {currencies.map(c => (
                <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* From & To */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">📤 From (Your Info)</h2>
          <div className="space-y-3">
            <div>
              <label className={labelClass}>Name / Company</label>
              <input type="text" value={data.fromName} onChange={(e) => update('fromName', e.target.value)} placeholder="Your name or company" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Email</label>
              <input type="email" value={data.fromEmail} onChange={(e) => update('fromEmail', e.target.value)} placeholder="you@example.com" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Address</label>
              <textarea value={data.fromAddress} onChange={(e) => update('fromAddress', e.target.value)} placeholder="Your address" rows={2} className={inputClass} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">📥 To (Client Info)</h2>
          <div className="space-y-3">
            <div>
              <label className={labelClass}>Client Name / Company</label>
              <input type="text" value={data.toName} onChange={(e) => update('toName', e.target.value)} placeholder="Client name or company" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Client Email</label>
              <input type="email" value={data.toEmail} onChange={(e) => update('toEmail', e.target.value)} placeholder="client@example.com" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Client Address</label>
              <textarea value={data.toAddress} onChange={(e) => update('toAddress', e.target.value)} placeholder="Client address" rows={2} className={inputClass} />
            </div>
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">📦 Items</h2>
          <button onClick={addItem} className="px-3 py-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition text-sm font-medium">
            + Add Item
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b">
                <th className="pb-2 pr-2">Description</th>
                <th className="pb-2 pr-2 w-24">Qty</th>
                <th className="pb-2 pr-2 w-32">Price</th>
                <th className="pb-2 pr-2 w-32">Total</th>
                <th className="pb-2 w-12"></th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((item, index) => (
                <tr key={index} className="border-b last:border-0">
                  <td className="py-2 pr-2">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => updateItem(index, 'description', e.target.value)}
                      placeholder="Item description"
                      className={inputClass}
                    />
                  </td>
                  <td className="py-2 pr-2">
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateItem(index, 'quantity', parseInt(e.target.value) || 0)}
                      className={inputClass}
                    />
                  </td>
                  <td className="py-2 pr-2">
                    <input
                      type="number"
                      min="0"
                      value={item.price}
                      onChange={(e) => updateItem(index, 'price', parseFloat(e.target.value) || 0)}
                      className={inputClass}
                    />
                  </td>
                  <td className="py-2 pr-2 text-sm font-medium text-gray-700">
                    {formatCurrency(item.quantity * item.price)}
                  </td>
                  <td className="py-2">
                    <button
                      onClick={() => removeItem(index)}
                      disabled={data.items.length === 1}
                      className="text-red-400 hover:text-red-600 disabled:opacity-30 disabled:cursor-not-allowed text-lg"
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="mt-4 flex justify-end">
          <div className="w-64 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-medium">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm items-center">
              <span className="text-gray-600">Tax (%):</span>
              <input
                type="number"
                min="0"
                max="100"
                value={data.tax}
                onChange={(e) => update('tax', parseFloat(e.target.value) || 0)}
                className="w-20 px-2 py-1 border border-gray-300 rounded text-right text-sm"
              />
            </div>
            {data.tax > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tax Amount:</span>
                <span className="font-medium">{formatCurrency(taxAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-bold border-t pt-2">
              <span>Total:</span>
              <span className="text-indigo-600">{formatCurrency(total)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Notes */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">📝 Notes</h2>
        <textarea
          value={data.notes}
          onChange={(e) => update('notes', e.target.value)}
          placeholder="Payment terms, thank you note, bank details, etc."
          rows={3}
          className={inputClass}
        />
      </div>
    </div>
  )
}
