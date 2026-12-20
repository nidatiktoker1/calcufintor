'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

const FREQUENCIES: Record<string, { label: string; perYear: number }> = {
  hourly: { label: 'Per Hour', perYear: 2080 },
  weekly: { label: 'Per Week', perYear: 52 },
  biweekly: { label: 'Every 2 Weeks', perYear: 26 },
  semimonthly: { label: 'Twice a Month', perYear: 24 },
  monthly: { label: 'Per Month', perYear: 12 },
}

export default function AnnualSalaryCalc() {
  const [amount, setAmount] = useState<string>('2500')
  const [frequency, setFrequency] = useState<string>('biweekly')
  const [hoursPerWeek, setHoursPerWeek] = useState<string>('40')

  const amountNum = parseFloat(amount) || 0
  const hoursNum = parseFloat(hoursPerWeek) || 40
  const perYear = frequency === 'hourly' ? hoursNum * 52 : FREQUENCIES[frequency].perYear

  const annual = amountNum * perYear
  const monthly = annual / 12
  const biweekly = annual / 26
  const hourly = annual / (hoursNum * 52)

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">Annual Salary Calculator</h2>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <div>
          <label htmlFor="salary-amount" className={labelClass}>
            Pay Amount ($)
          </label>
          <input id="salary-amount" type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="e.g. 2500" min="0" step="100" className={inputClass} />
        </div>
        <div>
          <label htmlFor="salary-frequency" className={labelClass}>
            How Often You Are Paid
          </label>
          <select id="salary-frequency" value={frequency} onChange={e => setFrequency(e.target.value)} className={inputClass}>
            {Object.entries(FREQUENCIES).map(([key, f]) => (
              <option key={key} value={key}>
                {f.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="salary-hours" className={labelClass}>
            Hours per Week
          </label>
          <input id="salary-hours" type="number" value={hoursPerWeek} onChange={e => setHoursPerWeek(e.target.value)} placeholder="e.g. 40" min="1" max="80" step="1" className={inputClass} />
        </div>
      </div>

      {amountNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(annual)}</p>
            <p className="text-lg font-semibold text-gray-700">Annual Salary</p>
            <p className="text-sm font-bold mt-1 text-green-600">
              About ${hourly.toFixed(2)} per hour at {hoursNum} hours per week
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(monthly)}</p>
              <p className="text-xs text-gray-500 mt-1">Per Month</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(biweekly)}</p>
              <p className="text-xs text-gray-500 mt-1">Every 2 Weeks</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(annual / 52)}</p>
              <p className="text-xs text-gray-500 mt-1">Per Week</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Gross salary before tax. Hourly equivalent assumes {hoursNum} hours per week for 52
            weeks ({hoursNum * 52} hours a year). For take-home pay after tax, use the Take Home Pay
            Calculator.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">Enter your pay amount</p>
      )}
    </div>
  )
}
