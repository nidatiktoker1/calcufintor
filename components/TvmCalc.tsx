'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

export default function TvmCalc() {
  const [present, setPresent] = useState<string>('10000')
  const [rate, setRate] = useState<string>('7')
  const [years, setYears] = useState<string>('10')
  const [monthly, setMonthly] = useState<string>('200')

  const presentNum = parseFloat(present) || 0
  const rateNum = Math.max(0, parseFloat(rate) || 0)
  const yearsNum = Math.max(0, parseFloat(years) || 0)
  const monthlyNum = parseFloat(monthly) || 0

  const r = rateNum / 100 / 12
  const n = Math.round(yearsNum * 12)
  const futureValue =
    presentNum * Math.pow(1 + r, n) +
    (r > 0 ? monthlyNum * ((Math.pow(1 + r, n) - 1) / r) : monthlyNum * n)
  const contributions = presentNum + monthlyNum * n
  const growth = futureValue - contributions
  const doublingYears = rateNum > 0 ? 72 / rateNum : 0

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">
        Time Value of Money Calculator
      </h2>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="tvm-present" className={labelClass}>
            Present Value / Starting Amount ($)
          </label>
          <input
            id="tvm-present"
            type="number"
            value={present}
            onChange={e => setPresent(e.target.value)}
            placeholder="e.g. 10000"
            min="0"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="tvm-rate" className={labelClass}>
            Annual Interest / Return Rate (%)
          </label>
          <input
            id="tvm-rate"
            type="number"
            value={rate}
            onChange={e => setRate(e.target.value)}
            placeholder="e.g. 7"
            min="0"
            step="0.1"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="tvm-years" className={labelClass}>
            Years
          </label>
          <input
            id="tvm-years"
            type="number"
            value={years}
            onChange={e => setYears(e.target.value)}
            placeholder="e.g. 10"
            min="0"
            step="1"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="tvm-monthly" className={labelClass}>
            Monthly Contribution ($)
          </label>
          <input
            id="tvm-monthly"
            type="number"
            value={monthly}
            onChange={e => setMonthly(e.target.value)}
            placeholder="e.g. 200"
            min="0"
            className={inputClass}
          />
        </div>
      </div>

      {yearsNum > 0 && (presentNum > 0 || monthlyNum > 0) ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(futureValue)}</p>
            <p className="text-lg font-semibold text-gray-700">Future Value</p>
            <p className="text-sm font-bold mt-1 text-green-600">
              after {yearsNum} years at {rateNum}% per year
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(contributions)}</p>
              <p className="text-xs text-gray-500 mt-1">You Put In</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(growth)}</p>
              <p className="text-xs text-gray-500 mt-1">Growth From Interest</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">
                {doublingYears > 0 ? `${doublingYears.toFixed(1)} yrs` : 'n/a'}
              </p>
              <p className="text-xs text-gray-500 mt-1">Doubling Time (Rule of 72)</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Assumes a steady return compounded monthly and contributions at the end of each month.
            Real investment returns vary year to year, and taxes and fees are not included. This
            calculator is for education, not financial advice.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">
          Enter a starting amount or monthly contribution, a rate, and years
        </p>
      )}
    </div>
  )
}
