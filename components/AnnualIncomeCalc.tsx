'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

export default function AnnualIncomeCalc() {
  const [hourly, setHourly] = useState<string>('25')
  const [hoursPerWeek, setHoursPerWeek] = useState<string>('40')
  const [weeksPerYear, setWeeksPerYear] = useState<string>('52')

  const hourlyNum = parseFloat(hourly) || 0
  const hoursNum = parseFloat(hoursPerWeek) || 0
  const weeksNum = parseFloat(weeksPerYear) || 0

  const annual = hourlyNum * hoursNum * weeksNum
  const monthly = annual / 12
  const biweekly = annual / 26
  const weekly = hourlyNum * hoursNum
  const daily = hoursNum > 0 ? weekly / 5 : 0

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">Annual Income Calculator</h2>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <div>
          <label htmlFor="ai-hourly" className={labelClass}>
            Hourly Wage ($)
          </label>
          <input
            id="ai-hourly"
            type="number"
            value={hourly}
            onChange={e => setHourly(e.target.value)}
            placeholder="e.g. 25"
            min="0"
            step="0.25"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="ai-hours" className={labelClass}>
            Hours per Week
          </label>
          <input
            id="ai-hours"
            type="number"
            value={hoursPerWeek}
            onChange={e => setHoursPerWeek(e.target.value)}
            placeholder="e.g. 40"
            min="0"
            step="0.5"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="ai-weeks" className={labelClass}>
            Weeks per Year
          </label>
          <input
            id="ai-weeks"
            type="number"
            value={weeksPerYear}
            onChange={e => setWeeksPerYear(e.target.value)}
            placeholder="e.g. 52"
            min="0"
            max="52"
            className={inputClass}
          />
        </div>
      </div>

      {hourlyNum > 0 && hoursNum > 0 && weeksNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(annual)}</p>
            <p className="text-lg font-semibold text-gray-700">Annual Income (Gross)</p>
            <p className="text-sm font-bold mt-1 text-green-600">
              {formatCurrency(monthly)} per month before tax
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(biweekly)}</p>
              <p className="text-xs text-gray-500 mt-1">Biweekly Pay</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(weekly)}</p>
              <p className="text-xs text-gray-500 mt-1">Weekly Pay</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(daily)}</p>
              <p className="text-xs text-gray-500 mt-1">Daily Pay (5 days)</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Gross income before taxes and deductions. Full-time work is usually 40 hours per week for
            52 weeks, which is 2,080 hours per year. Reduce weeks per year for unpaid time off. Use
            the Take Home Pay Calculator for after-tax income.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">
          Enter your hourly wage, hours per week, and weeks per year
        </p>
      )}
    </div>
  )
}
