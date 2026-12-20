'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

export default function LotteryCalc() {
  const [jackpot, setJackpot] = useState<string>('100000000')
  const [lumpPercent, setLumpPercent] = useState<string>('47')
  const [stateRate, setStateRate] = useState<string>('0')

  const jackpotNum = parseFloat(jackpot) || 0
  const lumpPct = Math.min(100, Math.max(0, parseFloat(lumpPercent) || 0))
  const statePct = Math.max(0, parseFloat(stateRate) || 0)

  const lumpSum = (jackpotNum * lumpPct) / 100
  const fedWithholding = lumpSum * 0.24
  const stateTax = (lumpSum * statePct) / 100
  const netLump = lumpSum - fedWithholding - stateTax

  const annuityYear = jackpotNum / 30
  const annuityNetYear = annuityYear * (1 - 0.24 - statePct / 100)

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">Lottery Calculator</h2>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <div>
          <label htmlFor="lotto-jackpot" className={labelClass}>
            Jackpot ($)
          </label>
          <input
            id="lotto-jackpot"
            type="number"
            value={jackpot}
            onChange={e => setJackpot(e.target.value)}
            placeholder="e.g. 100000000"
            min="0"
            step="1000000"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="lotto-lump" className={labelClass}>
            Lump Sum (% of Jackpot)
          </label>
          <input
            id="lotto-lump"
            type="number"
            value={lumpPercent}
            onChange={e => setLumpPercent(e.target.value)}
            placeholder="e.g. 47"
            min="0"
            max="100"
            step="1"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="lotto-state" className={labelClass}>
            State Tax (%)
          </label>
          <input
            id="lotto-state"
            type="number"
            value={stateRate}
            onChange={e => setStateRate(e.target.value)}
            placeholder="e.g. 5"
            min="0"
            step="0.1"
            className={inputClass}
          />
        </div>
      </div>

      {jackpotNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(netLump)}</p>
            <p className="text-lg font-semibold text-gray-700">Lump Sum After Tax</p>
            <p className="text-sm font-bold mt-1 text-green-600">
              {formatCurrency(lumpSum)} before tax
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-base sm:text-xl font-bold text-gray-900 break-all">{formatCurrency(fedWithholding)}</p>
              <p className="text-xs text-gray-500 mt-1">Federal Withholding (24%)</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-base sm:text-xl font-bold text-gray-900 break-all">{formatCurrency(stateTax)}</p>
              <p className="text-xs text-gray-500 mt-1">State Tax</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-base sm:text-xl font-bold text-gray-900 break-all">{formatCurrency(annuityNetYear)}</p>
              <p className="text-xs text-gray-500 mt-1">Annuity Net / Year (30 yrs)</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * The advertised jackpot is the 30-year annuity total. The lump sum is usually about 45
            to 50% of the jackpot. Federal withholding is 24% on winnings over $5,000, but your final
            federal rate can reach 37%, so more tax may be due at filing. Estimate only, not tax
            advice.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">Enter a jackpot amount</p>
      )}
    </div>
  )
}
