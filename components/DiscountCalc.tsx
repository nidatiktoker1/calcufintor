'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

export default function DiscountCalc() {
  const [price, setPrice] = useState<string>('100')
  const [discount, setDiscount] = useState<string>('25')
  const [tax, setTax] = useState<string>('0')

  const priceNum = parseFloat(price) || 0
  const discountNum = Math.min(100, Math.max(0, parseFloat(discount) || 0))
  const taxNum = Math.max(0, parseFloat(tax) || 0)

  const saved = (priceNum * discountNum) / 100
  const salePrice = priceNum - saved
  const finalPrice = salePrice * (1 + taxNum / 100)

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">Discount Calculator</h2>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <div>
          <label htmlFor="disc-price" className={labelClass}>
            Original Price ($)
          </label>
          <input
            id="disc-price"
            type="number"
            value={price}
            onChange={e => setPrice(e.target.value)}
            placeholder="e.g. 100"
            min="0"
            step="0.01"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="disc-percent" className={labelClass}>
            Discount (% Off)
          </label>
          <input
            id="disc-percent"
            type="number"
            value={discount}
            onChange={e => setDiscount(e.target.value)}
            placeholder="e.g. 25"
            min="0"
            max="100"
            step="0.5"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="disc-tax" className={labelClass}>
            Sales Tax (%) Optional
          </label>
          <input
            id="disc-tax"
            type="number"
            value={tax}
            onChange={e => setTax(e.target.value)}
            placeholder="e.g. 8"
            min="0"
            step="0.1"
            className={inputClass}
          />
        </div>
      </div>

      {priceNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(salePrice)}</p>
            <p className="text-lg font-semibold text-gray-700">Sale Price After {discountNum}% Off</p>
            <p className="text-sm font-bold mt-1 text-green-600">You save {formatCurrency(saved)}</p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(priceNum)}</p>
              <p className="text-xs text-gray-500 mt-1">Original Price</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(saved)}</p>
              <p className="text-xs text-gray-500 mt-1">Amount Saved</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(finalPrice)}</p>
              <p className="text-xs text-gray-500 mt-1">Final Price With Tax</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Sale price = original price times (1 minus discount percent). Sales tax is applied to
            the discounted price, which is how most US states charge it. Stacked discounts multiply,
            they do not add: 20% off plus an extra 10% off is 28% off total, not 30%.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">
          Enter the original price and discount percent
        </p>
      )}
    </div>
  )
}
