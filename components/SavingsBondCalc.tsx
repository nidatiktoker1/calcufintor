'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

export default function SavingsBondCalc() {
  const [amount, setAmount] = useState<string>('10000')
  const [bondType, setBondType] = useState<string>('i')
  const [rate, setRate] = useState<string>('5.51')
  const [years, setYears] = useState<string>('5')

  const amountNum = parseFloat(amount) || 0
  const rateNum = parseFloat(rate) || 0
  const yearsNum = parseFloat(years) || 0

  const value = amountNum * Math.pow(1 + rateNum / 200, yearsNum * 2)
  const interest = value - amountNum
  const penaltyValue =
    yearsNum < 5 && yearsNum >= 1
      ? amountNum * Math.pow(1 + rateNum / 200, (yearsNum - 0.25) * 2)
      : value

  const handleType = (type: string) => {
    setBondType(type)
    setRate(type === 'i' ? '5.51' : '2.90')
  }

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">Savings Bond Calculator</h2>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="bond-amount" className={labelClass}>
            Bond Amount ($)
          </label>
          <input id="bond-amount" type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="e.g. 10000" min="25" max="10000" step="100" className={inputClass} />
        </div>
        <div>
          <label htmlFor="bond-type" className={labelClass}>
            Bond Type
          </label>
          <select id="bond-type" value={bondType} onChange={e => handleType(e.target.value)} className={inputClass}>
            <option value="i">Series I Bond (5.51% now)</option>
            <option value="ee">Series EE Bond (2.90% now)</option>
          </select>
        </div>
        <div>
          <label htmlFor="bond-rate" className={labelClass}>
            Annual Interest Rate (%)
          </label>
          <input id="bond-rate" type="number" value={rate} onChange={e => setRate(e.target.value)} placeholder="e.g. 5.51" min="0" step="0.01" className={inputClass} />
        </div>
        <div>
          <label htmlFor="bond-years" className={labelClass}>
            Years Held
          </label>
          <input id="bond-years" type="number" value={years} onChange={e => setYears(e.target.value)} placeholder="e.g. 5" min="1" max="30" step="1" className={inputClass} />
        </div>
      </div>

      {amountNum > 0 && yearsNum >= 1 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(value)}</p>
            <p className="text-lg font-semibold text-gray-700">Bond Value After {yearsNum} Years</p>
            <p className="text-sm font-bold mt-1 text-green-600">+{formatCurrency(interest)} interest earned</p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(amountNum)}</p>
              <p className="text-xs text-gray-500 mt-1">You Paid</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(interest)}</p>
              <p className="text-xs text-gray-500 mt-1">Interest</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(penaltyValue)}</p>
              <p className="text-xs text-gray-500 mt-1">{yearsNum < 5 ? 'After Early Penalty' : 'No Penalty (5+ Yrs)'}</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Rates for bonds bought November 2026 to April 2027 (TreasuryDirect): I bond 5.51%, EE
            bond 2.90%. I bond rates reset every 6 months, so long projections assume the rate stays
            the same. Bonds cannot be cashed in the first 12 months; cashing before 5 years loses 3
            months interest. EE bonds are guaranteed to double at 20 years.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">Enter a bond amount and years held (minimum 1)</p>
      )}
    </div>
  )
}
