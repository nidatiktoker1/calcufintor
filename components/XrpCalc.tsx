'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

export default function XrpCalc() {
  const [xrpAmount, setXrpAmount] = useState<string>('1000')
  const [price, setPrice] = useState<string>('2.50')
  const [usdAmount, setUsdAmount] = useState<string>('1000')

  const xrpNum = parseFloat(xrpAmount) || 0
  const priceNum = parseFloat(price) || 0
  const usdNum = parseFloat(usdAmount) || 0

  const usdValue = xrpNum * priceNum
  const xrpBought = priceNum > 0 ? usdNum / priceNum : 0
  const hundredValue = 100 * priceNum

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">XRP Calculator</h2>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <div>
          <label htmlFor="xrp-amount" className={labelClass}>
            XRP Amount
          </label>
          <input id="xrp-amount" type="number" value={xrpAmount} onChange={e => setXrpAmount(e.target.value)} placeholder="e.g. 1000" min="0" step="1" className={inputClass} />
        </div>
        <div>
          <label htmlFor="xrp-price" className={labelClass}>
            XRP Price in USD ($)
          </label>
          <input id="xrp-price" type="number" value={price} onChange={e => setPrice(e.target.value)} placeholder="e.g. 2.50" min="0" step="0.01" className={inputClass} />
        </div>
        <div>
          <label htmlFor="xrp-usd" className={labelClass}>
            USD to Convert ($)
          </label>
          <input id="xrp-usd" type="number" value={usdAmount} onChange={e => setUsdAmount(e.target.value)} placeholder="e.g. 1000" min="0" step="100" className={inputClass} />
        </div>
      </div>

      {xrpNum > 0 && priceNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(usdValue)}</p>
            <p className="text-lg font-semibold text-gray-700">Value of {xrpNum.toLocaleString()} XRP</p>
            <p className="text-sm font-bold mt-1 text-green-600">
              At ${priceNum.toFixed(2)} per XRP
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{xrpBought.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p>
              <p className="text-xs text-gray-500 mt-1">XRP Your USD Buys</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(hundredValue)}</p>
              <p className="text-xs text-gray-500 mt-1">Value of 100 XRP</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(xrpNum * 10)}</p>
              <p className="text-xs text-gray-500 mt-1">If XRP Hits $10</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * The $2.50 price is an example only. Enter the current XRP price from your exchange;
            crypto prices move fast and this page does not show a live price. Not financial advice.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">Enter your XRP amount and price</p>
      )}
    </div>
  )
}
