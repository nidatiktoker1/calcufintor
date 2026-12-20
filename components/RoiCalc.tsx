'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

export default function RoiCalc() {
  const [initialInvestment, setInitialInvestment] = useState<string>('10000')
  const [finalValue, setFinalValue] = useState<string>('15000')
  const [additionalCosts, setAdditionalCosts] = useState<string>('0')
  const [years, setYears] = useState<string>('3')

  const initialNum = Math.max(0, parseFloat(initialInvestment) || 0)
  const finalNum = Math.max(0, parseFloat(finalValue) || 0)
  const costsNum = Math.max(0, parseFloat(additionalCosts) || 0)
  const yearsNum = Math.max(0, parseFloat(years) || 0)

  const totalCost = initialNum + costsNum
  const netProfit = finalNum - totalCost
  const roi = totalCost > 0 ? (netProfit / totalCost) * 100 : 0
  const multiple = totalCost > 0 ? finalNum / totalCost : 0
  const annualizedRoi =
    totalCost > 0 && yearsNum > 0 && finalNum > 0
      ? (Math.pow(finalNum / totalCost, 1 / yearsNum) - 1) * 100
      : finalNum === 0 && totalCost > 0 && yearsNum > 0
        ? -100
        : 0

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">ROI Calculator</h2>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="roi-initial" className={labelClass}>
            Initial Investment ($)
          </label>
          <input
            id="roi-initial"
            type="number"
            value={initialInvestment}
            onChange={e => setInitialInvestment(e.target.value)}
            placeholder="e.g. 10000"
            min="0"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="roi-final" className={labelClass}>
            Final Value / Amount Returned ($)
          </label>
          <input
            id="roi-final"
            type="number"
            value={finalValue}
            onChange={e => setFinalValue(e.target.value)}
            placeholder="e.g. 15000"
            min="0"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="roi-costs" className={labelClass}>
            Additional Costs and Fees ($)
          </label>
          <input
            id="roi-costs"
            type="number"
            value={additionalCosts}
            onChange={e => setAdditionalCosts(e.target.value)}
            placeholder="e.g. 500"
            min="0"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="roi-years" className={labelClass}>
            Holding Period (years)
          </label>
          <input
            id="roi-years"
            type="number"
            value={years}
            onChange={e => setYears(e.target.value)}
            placeholder="e.g. 3"
            min="0"
            step="0.1"
            className={inputClass}
          />
        </div>
      </div>

      {totalCost > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{roi.toFixed(1)}%</p>
            <p className="text-lg font-semibold text-gray-700">Return on Investment (ROI)</p>
            <p className={`text-sm font-bold mt-1 ${netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {netProfit >= 0 ? 'Net profit' : 'Net loss'} of {formatCurrency(Math.abs(netProfit))} on{' '}
              {formatCurrency(totalCost)} total cost
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(netProfit)}</p>
              <p className="text-xs text-gray-500 mt-1">Net Profit</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">
                {yearsNum > 0 ? `${annualizedRoi.toFixed(1)}%` : 'N/A'}
              </p>
              <p className="text-xs text-gray-500 mt-1">Annualized ROI</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{multiple.toFixed(2)}x</p>
              <p className="text-xs text-gray-500 mt-1">Money Multiple</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * ROI = (final value minus total cost) divided by total cost, multiplied by 100. Total cost
            is your initial investment plus additional costs and fees. Annualized ROI spreads the total
            return evenly over the holding period so investments held for different lengths of time can
            be compared. Taxes and inflation are not included.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">
          Enter an initial investment above zero to calculate your return on investment
        </p>
      )}
    </div>
  )
}
