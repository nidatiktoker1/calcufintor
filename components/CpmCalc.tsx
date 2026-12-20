'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

export default function CpmCalc() {
  const [cost, setCost] = useState<string>('500')
  const [impressions, setImpressions] = useState<string>('100000')

  const costNum = parseFloat(cost) || 0
  const impNum = parseFloat(impressions) || 0

  const cpm = impNum > 0 ? (costNum / impNum) * 1000 : 0
  const costPerImpression = impNum > 0 ? costNum / impNum : 0
  const impressionsPerDollar = costNum > 0 ? impNum / costNum : 0

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">CPM Calculator</h2>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="cpm-cost" className={labelClass}>
            Campaign Cost ($)
          </label>
          <input id="cpm-cost" type="number" value={cost} onChange={e => setCost(e.target.value)} placeholder="e.g. 500" min="0" step="1" className={inputClass} />
        </div>
        <div>
          <label htmlFor="cpm-impressions" className={labelClass}>
            Impressions
          </label>
          <input id="cpm-impressions" type="number" value={impressions} onChange={e => setImpressions(e.target.value)} placeholder="e.g. 100000" min="0" step="1000" className={inputClass} />
        </div>
      </div>

      {costNum > 0 && impNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">${cpm.toFixed(2)}</p>
            <p className="text-lg font-semibold text-gray-700">Cost Per 1,000 Impressions (CPM)</p>
            <p className="text-sm font-bold mt-1 text-green-600">
              {formatCurrency(costNum)} for {impNum.toLocaleString()} impressions
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-base sm:text-xl font-bold text-gray-900 break-all">${costPerImpression.toFixed(4)}</p>
              <p className="text-xs text-gray-500 mt-1">Cost per Impression</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-base sm:text-xl font-bold text-gray-900 break-all">{Math.round(impressionsPerDollar).toLocaleString()}</p>
              <p className="text-xs text-gray-500 mt-1">Impressions per $1</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-base sm:text-xl font-bold text-gray-900 break-all">{formatCurrency(cpm * 100)}</p>
              <p className="text-xs text-gray-500 mt-1">Cost per 100K Impressions</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * CPM means cost per mille, the price for 1,000 ad impressions. To plan a budget:
            impressions you can buy equals budget divided by CPM, times 1,000.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">Enter campaign cost and impressions</p>
      )}
    </div>
  )
}
