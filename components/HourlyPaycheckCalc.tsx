'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

// 2026 single filer federal tax (IRS Rev. Proc. 2025-32) for net estimate.
function federalTaxSingle(income: number): number {
  const brackets = [
    { max: 12400, rate: 0.1 },
    { max: 50400, rate: 0.12 },
    { max: 105700, rate: 0.22 },
    { max: 201775, rate: 0.24 },
    { max: 256225, rate: 0.32 },
    { max: 640600, rate: 0.35 },
    { max: Infinity, rate: 0.37 },
  ]
  const taxable = Math.max(0, income - 16100)
  let tax = 0
  let min = 0
  for (const bracket of brackets) {
    if (taxable <= min) break
    tax += (Math.min(taxable, bracket.max) - min) * bracket.rate
    min = bracket.max
  }
  return Math.round(tax)
}

export default function HourlyPaycheckCalc() {
  const [wage, setWage] = useState<string>('25')
  const [hours, setHours] = useState<string>('40')
  const [overtime, setOvertime] = useState<string>('5')

  const wageNum = parseFloat(wage) || 0
  const hoursNum = parseFloat(hours) || 0
  const overtimeNum = parseFloat(overtime) || 0

  const weeklyGross = wageNum * hoursNum + wageNum * 1.5 * overtimeNum
  const annualGross = weeklyGross * 52
  const federal = federalTaxSingle(annualGross)
  const fica = Math.round(Math.min(annualGross, 184500) * 0.062 + annualGross * 0.0145)
  const annualNet = annualGross - federal - fica
  const weeklyNet = annualNet / 52

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">Hourly Paycheck Calculator</h2>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <div>
          <label htmlFor="hourly-wage" className={labelClass}>
            Hourly Wage ($)
          </label>
          <input id="hourly-wage" type="number" value={wage} onChange={e => setWage(e.target.value)} placeholder="e.g. 25" min="0" step="0.25" className={inputClass} />
        </div>
        <div>
          <label htmlFor="hourly-hours" className={labelClass}>
            Regular Hours per Week
          </label>
          <input id="hourly-hours" type="number" value={hours} onChange={e => setHours(e.target.value)} placeholder="e.g. 40" min="0" max="80" step="1" className={inputClass} />
        </div>
        <div>
          <label htmlFor="hourly-overtime" className={labelClass}>
            Overtime Hours per Week
          </label>
          <input id="hourly-overtime" type="number" value={overtime} onChange={e => setOvertime(e.target.value)} placeholder="e.g. 5" min="0" max="40" step="1" className={inputClass} />
        </div>
      </div>

      {wageNum > 0 && hoursNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(weeklyGross)}</p>
            <p className="text-lg font-semibold text-gray-700">Weekly Gross Pay</p>
            <p className="text-sm font-bold mt-1 text-green-600">
              About {formatCurrency(weeklyNet)} per week after federal tax and FICA
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(weeklyGross * 2)}</p>
              <p className="text-xs text-gray-500 mt-1">Biweekly Gross</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(annualGross)}</p>
              <p className="text-xs text-gray-500 mt-1">Annual Gross</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(annualNet)}</p>
              <p className="text-xs text-gray-500 mt-1">Annual Net (Est.)</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Overtime paid at time and a half (1.5x), the federal standard for hours over 40 per
            week. Net estimate uses 2026 single-filer federal tax plus Social Security and Medicare,
            before state tax and deductions like health insurance or 401(k).
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">Enter your hourly wage and hours</p>
      )}
    </div>
  )
}
