'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

export default function CryptoCalc() {
  const [coins, setCoins] = useState<string>('2')
  const [buyPrice, setBuyPrice] = useState<string>('1000')
  const [currentPrice, setCurrentPrice] = useState<string>('1500')
  const [fees, setFees] = useState<string>('0')

  const coinsNum = parseFloat(coins) || 0
  const buyNum = parseFloat(buyPrice) || 0
  const currentNum = parseFloat(currentPrice) || 0
  const feesNum = parseFloat(fees) || 0

  const cost = coinsNum * buyNum + feesNum
  const value = coinsNum * currentNum
  const profit = value - cost
  const roi = cost > 0 ? (profit / cost) * 100 : 0
  const breakEven = coinsNum > 0 ? cost / coinsNum : 0

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">Crypto Calculator</h2>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="crypto-coins" className={labelClass}>
            Coins You Own
          </label>
          <input id="crypto-coins" type="number" value={coins} onChange={e => setCoins(e.target.value)} placeholder="e.g. 2" min="0" step="0.01" className={inputClass} />
        </div>
        <div>
          <label htmlFor="crypto-buy" className={labelClass}>
            Buy Price per Coin ($)
          </label>
          <input id="crypto-buy" type="number" value={buyPrice} onChange={e => setBuyPrice(e.target.value)} placeholder="e.g. 1000" min="0" step="1" className={inputClass} />
        </div>
        <div>
          <label htmlFor="crypto-current" className={labelClass}>
            Current Price per Coin ($)
          </label>
          <input id="crypto-current" type="number" value={currentPrice} onChange={e => setCurrentPrice(e.target.value)} placeholder="e.g. 1500" min="0" step="1" className={inputClass} />
        </div>
        <div>
          <label htmlFor="crypto-fees" className={labelClass}>
            Total Fees Paid ($)
          </label>
          <input id="crypto-fees" type="number" value={fees} onChange={e => setFees(e.target.value)} placeholder="e.g. 0" min="0" step="1" className={inputClass} />
        </div>
      </div>

      {coinsNum > 0 && buyNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(value)}</p>
            <p className="text-lg font-semibold text-gray-700">Current Value</p>
            <p className={`text-sm font-bold mt-1 ${profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {profit >= 0 ? '+' : ''}{formatCurrency(profit)} ({roi.toFixed(1)}% return)
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(cost)}</p>
              <p className="text-xs text-gray-500 mt-1">Total Cost</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(profit)}</p>
              <p className="text-xs text-gray-500 mt-1">{profit >= 0 ? 'Profit' : 'Loss'}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(breakEven)}</p>
              <p className="text-xs text-gray-500 mt-1">Break-Even Price</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Enter prices yourself; crypto trades 24/7 and prices move fast. Profit is before tax.
            In the US, crypto gains are taxed as capital gains. Not financial advice.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">Enter your coins and buy price</p>
      )}
    </div>
  )
}
