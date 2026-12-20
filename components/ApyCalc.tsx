'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

const FREQUENCIES = [
  { label: 'Daily (365)', value: 365 },
  { label: 'Monthly (12)', value: 12 },
  { label: 'Quarterly (4)', value: 4 },
  { label: 'Semi-annually (2)', value: 2 },
  { label: 'Annually (1)', value: 1 },
]

export default function ApyCalc() {
  const [rate, setRate] = useState<string>('4.5')
  const [frequency, setFrequency] = useState<number>(12)
  const [deposit, setDeposit] = useState<string>('10000')
  const [years, setYears] = useState<string>('1')

  const rateNum = Math.max(0, parseFloat(rate) || 0)
  const depositNum = parseFloat(deposit) || 0
  const yearsNum = Math.max(0, parseFloat(years) || 0)

  const apy = (Math.pow(1 + rateNum / 100 / frequency, frequency) - 1) * 100
  const endBalance = depositNum * Math.pow(1 + apy / 100, yearsNum)
  const interest = endBalance - depositNum

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">APY Calculator</h2>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="apy-rate" className={labelClass}>
            Interest Rate (%)
          </label>
          <input
            id="apy-rate"
            type="number"
            value={rate}
            onChange={e => setRate(e.target.value)}
            placeholder="e.g. 4.5"
            min="0"
            step="0.01"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="apy-frequency" className={labelClass}>
            Compounding Frequency
          </label>
          <select
            id="apy-frequency"
            value={frequency}
            onChange={e => setFrequency(parseInt(e.target.value, 10))}
            className={inputClass}
          >
            {FREQUENCIES.map(f => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="apy-deposit" className={labelClass}>
            Deposit Amount ($)
          </label>
          <input
            id="apy-deposit"
            type="number"
            value={deposit}
            onChange={e => setDeposit(e.target.value)}
            placeholder="e.g. 10000"
            min="0"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="apy-years" className={labelClass}>
            Years
          </label>
          <input
            id="apy-years"
            type="number"
            value={years}
            onChange={e => setYears(e.target.value)}
            placeholder="e.g. 1"
            min="0"
            step="0.5"
            className={inputClass}
          />
        </div>
      </div>

      {rateNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{apy.toFixed(2)}%</p>
            <p className="text-lg font-semibold text-gray-700">Annual Percentage Yield</p>
            <p className="text-sm font-bold mt-1 text-green-600">
              {rateNum}% interest compounded {frequency} times per year
            </p>
          </div>

          {depositNum > 0 && yearsNum > 0 && (
            <div className="grid grid-cols-3 gap-3 mb-5">
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-xl font-bold text-gray-900">{formatCurrency(interest)}</p>
                <p className="text-xs text-gray-500 mt-1">Interest Earned</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-xl font-bold text-gray-900">{formatCurrency(endBalance)}</p>
                <p className="text-xs text-gray-500 mt-1">Ending Balance</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <p className="text-xl font-bold text-gray-900">{formatCurrency(depositNum)}</p>
                <p className="text-xs text-gray-500 mt-1">Starting Deposit</p>
              </div>
            </div>
          )}

          <p className="text-xs text-gray-400">
            * APY assumes interest stays in the account and compounds at the chosen frequency for a full
            year. Fees, taxes, and rate changes are not included. This calculator is for education, not
            financial advice.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">
          Enter an interest rate to calculate the APY
        </p>
      )}
    </div>
  )
}
