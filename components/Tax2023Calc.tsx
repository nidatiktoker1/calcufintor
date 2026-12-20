'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

// 2023 federal brackets and standard deductions (IRS Rev. Proc. 2022-38).
type FilingStatus = 'single' | 'marriedJoint' | 'headOfHousehold'

const TAX_BRACKETS_2023: Record<FilingStatus, { max: number; rate: number }[]> = {
  single: [
    { max: 11000, rate: 0.1 },
    { max: 44725, rate: 0.12 },
    { max: 95375, rate: 0.22 },
    { max: 182100, rate: 0.24 },
    { max: 231250, rate: 0.32 },
    { max: 578125, rate: 0.35 },
    { max: Infinity, rate: 0.37 },
  ],
  marriedJoint: [
    { max: 22000, rate: 0.1 },
    { max: 89450, rate: 0.12 },
    { max: 190750, rate: 0.22 },
    { max: 364200, rate: 0.24 },
    { max: 462500, rate: 0.32 },
    { max: 693750, rate: 0.35 },
    { max: Infinity, rate: 0.37 },
  ],
  headOfHousehold: [
    { max: 15700, rate: 0.1 },
    { max: 59850, rate: 0.12 },
    { max: 95350, rate: 0.22 },
    { max: 182100, rate: 0.24 },
    { max: 231250, rate: 0.32 },
    { max: 578100, rate: 0.35 },
    { max: Infinity, rate: 0.37 },
  ],
}

const STANDARD_DEDUCTIONS_2023: Record<FilingStatus, number> = {
  single: 13850,
  marriedJoint: 27700,
  headOfHousehold: 20800,
}

const SOCIAL_SECURITY_WAGE_CAP_2023 = 160200

function federalTax(income: number, status: FilingStatus): number {
  const taxable = Math.max(0, income - STANDARD_DEDUCTIONS_2023[status])
  let tax = 0
  let min = 0
  for (const bracket of TAX_BRACKETS_2023[status]) {
    if (taxable <= min) break
    tax += (Math.min(taxable, bracket.max) - min) * bracket.rate
    min = bracket.max
  }
  return Math.round(tax)
}

export default function Tax2023Calc() {
  const [salary, setSalary] = useState<string>('75000')
  const [status, setStatus] = useState<FilingStatus>('single')
  const [stateRate, setStateRate] = useState<string>('0')

  const salaryNum = parseFloat(salary) || 0
  const stateRateNum = Math.max(0, parseFloat(stateRate) || 0)

  const fed = federalTax(salaryNum, status)
  const fica = Math.round(Math.min(salaryNum, SOCIAL_SECURITY_WAGE_CAP_2023) * 0.062 + salaryNum * 0.0145)
  const stateTax = Math.round((salaryNum * stateRateNum) / 100)
  const netAnnual = salaryNum - fed - fica - stateTax

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">2023 Tax Calculator</h2>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <div>
          <label htmlFor="thp-salary" className={labelClass}>
            Annual Salary ($)
          </label>
          <input
            id="thp-salary"
            type="number"
            value={salary}
            onChange={e => setSalary(e.target.value)}
            placeholder="e.g. 75000"
            min="0"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="thp-status" className={labelClass}>
            Filing Status
          </label>
          <select
            id="thp-status"
            value={status}
            onChange={e => setStatus(e.target.value as FilingStatus)}
            className={inputClass}
          >
            <option value="single">Single</option>
            <option value="marriedJoint">Married Filing Jointly</option>
            <option value="headOfHousehold">Head of Household</option>
          </select>
        </div>
        <div>
          <label htmlFor="thp-state" className={labelClass}>
            State Tax Rate (%)
          </label>
          <input
            id="thp-state"
            type="number"
            value={stateRate}
            onChange={e => setStateRate(e.target.value)}
            placeholder="e.g. 5"
            min="0"
            step="0.1"
            className={inputClass}
          />
        </div>
      </div>

      {salaryNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(netAnnual / 12)}</p>
            <p className="text-lg font-semibold text-gray-700">Take Home Pay per Month (2023)</p>
            <p className="text-sm font-bold mt-1 text-green-600">
              {formatCurrency(netAnnual)} per year after tax
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(netAnnual / 26)}</p>
              <p className="text-xs text-gray-500 mt-1">Biweekly Paycheck</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(netAnnual / 52)}</p>
              <p className="text-xs text-gray-500 mt-1">Weekly Paycheck</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(netAnnual)}</p>
              <p className="text-xs text-gray-500 mt-1">Net Annual Pay</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(fed)}</p>
              <p className="text-xs text-gray-500 mt-1">Federal Tax / Year</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(fica)}</p>
              <p className="text-xs text-gray-500 mt-1">Social Security + Medicare</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(stateTax)}</p>
              <p className="text-xs text-gray-500 mt-1">State Tax / Year</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * 2023 federal brackets and standard deduction (IRS Rev. Proc. 2022-38), Social Security
            6.2% up to the 2023 wage cap of $160,200, Medicare 1.45%. For current year figures use
            our Tax Calculator. Estimate only, not tax advice.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">
          Enter your 2023 annual salary to calculate tax
        </p>
      )}
    </div>
  )
}
