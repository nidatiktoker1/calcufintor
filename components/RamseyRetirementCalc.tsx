'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

export default function RamseyRetirementCalc() {
  const [currentAge, setCurrentAge] = useState<string>('30')
  const [retireAge, setRetireAge] = useState<string>('65')
  const [currentSavings, setCurrentSavings] = useState<string>('25000')
  const [monthly, setMonthly] = useState<string>('500')
  const [annualReturn, setAnnualReturn] = useState<string>('10')

  const ageNum = parseFloat(currentAge) || 0
  const retireNum = parseFloat(retireAge) || 0
  const savingsNum = parseFloat(currentSavings) || 0
  const monthlyNum = parseFloat(monthly) || 0
  const returnNum = parseFloat(annualReturn) || 0

  const years = Math.max(retireNum - ageNum, 0)
  const r = returnNum / 100 / 12
  const n = years * 12
  const growthFactor = Math.pow(1 + r, n)
  const futureValue = savingsNum * growthFactor + (r > 0 ? monthlyNum * ((growthFactor - 1) / r) : monthlyNum * n)
  const totalContributed = savingsNum + monthlyNum * n
  const growth = futureValue - totalContributed
  const monthlyIncomeAt4 = (futureValue * 0.04) / 12

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">Retirement Calculator</h2>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="ramsey-age" className={labelClass}>
            Current Age
          </label>
          <input id="ramsey-age" type="number" value={currentAge} onChange={e => setCurrentAge(e.target.value)} placeholder="e.g. 30" min="0" max="100" className={inputClass} />
        </div>
        <div>
          <label htmlFor="ramsey-retire" className={labelClass}>
            Retirement Age
          </label>
          <input id="ramsey-retire" type="number" value={retireAge} onChange={e => setRetireAge(e.target.value)} placeholder="e.g. 65" min="0" max="110" className={inputClass} />
        </div>
        <div>
          <label htmlFor="ramsey-savings" className={labelClass}>
            Current Retirement Savings ($)
          </label>
          <input id="ramsey-savings" type="number" value={currentSavings} onChange={e => setCurrentSavings(e.target.value)} placeholder="e.g. 25000" min="0" step="1000" className={inputClass} />
        </div>
        <div>
          <label htmlFor="ramsey-monthly" className={labelClass}>
            Monthly Contribution ($)
          </label>
          <input id="ramsey-monthly" type="number" value={monthly} onChange={e => setMonthly(e.target.value)} placeholder="e.g. 500" min="0" step="50" className={inputClass} />
        </div>
        <div>
          <label htmlFor="ramsey-return" className={labelClass}>
            Expected Annual Return (%)
          </label>
          <input id="ramsey-return" type="number" value={annualReturn} onChange={e => setAnnualReturn(e.target.value)} placeholder="e.g. 10" min="0" max="20" step="0.5" className={inputClass} />
        </div>
      </div>

      {years > 0 && (savingsNum > 0 || monthlyNum > 0) ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(futureValue)}</p>
            <p className="text-lg font-semibold text-gray-700">Projected Nest Egg at Age {retireNum}</p>
            <p className="text-sm font-bold mt-1 text-green-600">{years} years of growth at {returnNum}%</p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(totalContributed)}</p>
              <p className="text-xs text-gray-500 mt-1">You Put In</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(growth)}</p>
              <p className="text-xs text-gray-500 mt-1">Investment Growth</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(monthlyIncomeAt4)}</p>
              <p className="text-xs text-gray-500 mt-1">Monthly Income at 4% Rule</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Projection only, not a guarantee. Returns vary year to year and inflation reduces
            purchasing power. Try 8% for a more conservative estimate. Not affiliated with Ramsey
            Solutions.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">Enter your ages and savings</p>
      )}
    </div>
  )
}
