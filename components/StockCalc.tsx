'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

export default function StockCalc() {
  const [shares, setShares] = useState<string>('100')
  const [buyPrice, setBuyPrice] = useState<string>('50')
  const [sellPrice, setSellPrice] = useState<string>('65')
  const [buyFee, setBuyFee] = useState<string>('0')
  const [sellFee, setSellFee] = useState<string>('0')

  const sharesNum = parseFloat(shares) || 0
  const buyNum = parseFloat(buyPrice) || 0
  const sellNum = parseFloat(sellPrice) || 0
  const buyFeeNum = parseFloat(buyFee) || 0
  const sellFeeNum = parseFloat(sellFee) || 0

  const cost = sharesNum * buyNum + buyFeeNum
  const proceeds = sharesNum * sellNum - sellFeeNum
  const profit = proceeds - cost
  const returnPct = cost > 0 ? (profit / cost) * 100 : 0
  const breakEven = sharesNum > 0 ? (cost + sellFeeNum) / sharesNum : 0

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">Stock Calculator</h2>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <div>
          <label htmlFor="stock-shares" className={labelClass}>
            Number of Shares
          </label>
          <input id="stock-shares" type="number" value={shares} onChange={e => setShares(e.target.value)} placeholder="e.g. 100" min="0" step="1" className={inputClass} />
        </div>
        <div>
          <label htmlFor="stock-buy" className={labelClass}>
            Buy Price ($)
          </label>
          <input id="stock-buy" type="number" value={buyPrice} onChange={e => setBuyPrice(e.target.value)} placeholder="e.g. 50" min="0" step="0.01" className={inputClass} />
        </div>
        <div>
          <label htmlFor="stock-sell" className={labelClass}>
            Sell Price ($)
          </label>
          <input id="stock-sell" type="number" value={sellPrice} onChange={e => setSellPrice(e.target.value)} placeholder="e.g. 65" min="0" step="0.01" className={inputClass} />
        </div>
        <div>
          <label htmlFor="stock-buyfee" className={labelClass}>
            Buy Commission ($)
          </label>
          <input id="stock-buyfee" type="number" value={buyFee} onChange={e => setBuyFee(e.target.value)} placeholder="e.g. 0" min="0" step="0.01" className={inputClass} />
        </div>
        <div>
          <label htmlFor="stock-sellfee" className={labelClass}>
            Sell Commission ($)
          </label>
          <input id="stock-sellfee" type="number" value={sellFee} onChange={e => setSellFee(e.target.value)} placeholder="e.g. 0" min="0" step="0.01" className={inputClass} />
        </div>
      </div>

      {sharesNum > 0 && buyNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(profit)}</p>
            <p className="text-lg font-semibold text-gray-700">{profit >= 0 ? 'Total Profit' : 'Total Loss'}</p>
            <p className={`text-sm font-bold mt-1 ${profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {returnPct.toFixed(1)}% return on investment
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-base sm:text-xl font-bold text-gray-900 break-all">{formatCurrency(cost)}</p>
              <p className="text-xs text-gray-500 mt-1">Total Cost</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-base sm:text-xl font-bold text-gray-900 break-all">{formatCurrency(proceeds)}</p>
              <p className="text-xs text-gray-500 mt-1">Sale Proceeds</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-base sm:text-xl font-bold text-gray-900 break-all">{formatCurrency(breakEven)}</p>
              <p className="text-xs text-gray-500 mt-1">Break-Even Price</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Profit is before tax. Gains on shares held over one year usually get lower long-term
            capital gains rates; gains under one year are taxed as ordinary income. Dividends are not
            included. Estimate only, not financial advice.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">Enter shares and buy price</p>
      )}
    </div>
  )
}
