'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

export default function IncomeCalc() {
  const [salary, setSalary] = useState<string>('60000')
  const [side, setSide] = useState<string>('12000')
  const [rental, setRental] = useState<string>('0')
  const [other, setOther] = useState<string>('0')

  const salaryNum = parseFloat(salary) || 0
  const sideNum = parseFloat(side) || 0
  const rentalNum = parseFloat(rental) || 0
  const otherNum = parseFloat(other) || 0

  const total = salaryNum + sideNum + rentalNum + otherNum
  const monthly = total / 12
  const biweekly = total / 26
  const weekly = total / 52
  const hourly = total / 2080

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">Income Calculator</h2>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="income-salary" className={labelClass}>
            Job Salary ($ / year)
          </label>
          <input id="income-salary" type="number" value={salary} onChange={e => setSalary(e.target.value)} placeholder="e.g. 60000" min="0" step="1000" className={inputClass} />
        </div>
        <div>
          <label htmlFor="income-side" className={labelClass}>
            Side Income ($ / year)
          </label>
          <input id="income-side" type="number" value={side} onChange={e => setSide(e.target.value)} placeholder="e.g. 12000" min="0" step="1000" className={inputClass} />
        </div>
        <div>
          <label htmlFor="income-rental" className={labelClass}>
            Rental Income ($ / year)
          </label>
          <input id="income-rental" type="number" value={rental} onChange={e => setRental(e.target.value)} placeholder="e.g. 0" min="0" step="1000" className={inputClass} />
        </div>
        <div>
          <label htmlFor="income-other" className={labelClass}>
            Other Income ($ / year)
          </label>
          <input id="income-other" type="number" value={other} onChange={e => setOther(e.target.value)} placeholder="e.g. 0" min="0" step="1000" className={inputClass} />
        </div>
      </div>

      {total > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(total)}</p>
            <p className="text-lg font-semibold text-gray-700">Total Annual Income</p>
            <p className="text-sm font-bold mt-1 text-green-600">{formatCurrency(monthly)} per month</p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-base sm:text-xl font-bold text-gray-900 break-all">{formatCurrency(biweekly)}</p>
              <p className="text-xs text-gray-500 mt-1">Every Two Weeks</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-base sm:text-xl font-bold text-gray-900 break-all">{formatCurrency(weekly)}</p>
              <p className="text-xs text-gray-500 mt-1">Per Week</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-base sm:text-xl font-bold text-gray-900 break-all">{formatCurrency(hourly)}</p>
              <p className="text-xs text-gray-500 mt-1">Hourly Equivalent</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Gross income before tax. Hourly equivalent assumes 2,080 work hours per year (40 hours
            times 52 weeks). For take home pay after tax, use our Take Home Pay Calculator.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">Enter at least one income source</p>
      )}
    </div>
  )
}
