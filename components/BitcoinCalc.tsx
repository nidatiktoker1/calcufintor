'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

export default function BitcoinCalc() {
  const [btcAmount, setBtcAmount] = useState<string>('0.5')
  const [btcPrice, setBtcPrice] = useState<string>('100000')
  const [usdAmount, setUsdAmount] = useState<string>('1000')

  const btcNum = parseFloat(btcAmount) || 0
  const priceNum = parseFloat(btcPrice) || 0
  const usdNum = parseFloat(usdAmount) || 0

  const valueUsd = btcNum * priceNum
  const satoshis = btcNum * 100000000
  const btcForUsd = priceNum > 0 ? usdNum / priceNum : 0

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">Bitcoin Calculator</h2>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="btc-amount" className={labelClass}>
            Bitcoin Amount (BTC)
          </label>
          <input id="btc-amount" type="number" value={btcAmount} onChange={e => setBtcAmount(e.target.value)} placeholder="e.g. 0.5" min="0" step="0.01" className={inputClass} />
        </div>
        <div>
          <label htmlFor="btc-price" className={labelClass}>
            Bitcoin Price ($, example)
          </label>
          <input id="btc-price" type="number" value={btcPrice} onChange={e => setBtcPrice(e.target.value)} placeholder="e.g. 100000" min="0" step="1000" className={inputClass} />
        </div>
        <div>
          <label htmlFor="btc-usd" className={labelClass}>
            USD to Convert ($)
          </label>
          <input id="btc-usd" type="number" value={usdAmount} onChange={e => setUsdAmount(e.target.value)} placeholder="e.g. 1000" min="0" step="100" className={inputClass} />
        </div>
      </div>

      {btcNum > 0 && priceNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(valueUsd)}</p>
            <p className="text-lg font-semibold text-gray-700">Value of {btcNum} BTC</p>
            <p className="text-sm font-bold mt-1 text-green-600">at {formatCurrency(priceNum)} per Bitcoin</p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{satoshis >= 1000000 ? `${(satoshis / 1000000).toLocaleString()}M` : satoshis.toLocaleString()}</p>
              <p className="text-xs text-gray-500 mt-1">Satoshis</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{btcForUsd.toFixed(4)} BTC</p>
              <p className="text-xs text-gray-500 mt-1">{formatCurrency(usdNum)} Buys</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(priceNum / 100)}</p>
              <p className="text-xs text-gray-500 mt-1">Value of 0.01 BTC</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Enter the current Bitcoin price yourself; the $100,000 default is an example only, not a
            live price. 1 BTC equals 100,000,000 satoshis. Crypto is volatile; this is not financial
            advice.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">Enter a Bitcoin amount and price</p>
      )}
    </div>
  )
}
