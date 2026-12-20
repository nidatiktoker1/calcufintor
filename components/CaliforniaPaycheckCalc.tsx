'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

// 2026 federal brackets and standard deductions (IRS Rev. Proc. 2025-32),
// same figures as the Tax Calculator page.
type FilingStatus = 'single' | 'marriedJoint' | 'headOfHousehold'

const TAX_BRACKETS_2026: Record<FilingStatus, { max: number; rate: number }[]> = {
  single: [
    { max: 12400, rate: 0.1 },
    { max: 50400, rate: 0.12 },
    { max: 105700, rate: 0.22 },
    { max: 201775, rate: 0.24 },
    { max: 256225, rate: 0.32 },
    { max: 640600, rate: 0.35 },
    { max: Infinity, rate: 0.37 },
  ],
  marriedJoint: [
    { max: 24800, rate: 0.1 },
    { max: 100800, rate: 0.12 },
    { max: 211400, rate: 0.22 },
    { max: 403550, rate: 0.24 },
    { max: 512450, rate: 0.32 },
    { max: 768700, rate: 0.35 },
    { max: Infinity, rate: 0.37 },
  ],
  headOfHousehold: [
    { max: 17700, rate: 0.1 },
    { max: 67450, rate: 0.12 },
    { max: 105700, rate: 0.22 },
    { max: 201750, rate: 0.24 },
    { max: 256200, rate: 0.32 },
    { max: 640600, rate: 0.35 },
    { max: Infinity, rate: 0.37 },
  ],
}

const STANDARD_DEDUCTIONS_2026: Record<FilingStatus, number> = {
  single: 16100,
  marriedJoint: 32200,
  headOfHousehold: 24150,
}

const SOCIAL_SECURITY_WAGE_CAP_2026 = 184500

function federalTax(income: number, status: FilingStatus): number {
  const taxable = Math.max(0, income - STANDARD_DEDUCTIONS_2026[status])
  let tax = 0
  let min = 0
  for (const bracket of TAX_BRACKETS_2026[status]) {
    if (taxable <= min) break
    tax += (Math.min(taxable, bracket.max) - min) * bracket.rate
    min = bracket.max
  }
  return Math.round(tax)
}


// 2026 California brackets (FTB indexing, Oct 2026) and standard deductions.
const CA_BRACKETS_2026: Record<FilingStatus, { max: number; rate: number }[]> = {
  single: [
    { max: 11456, rate: 0.01 }, { max: 27157, rate: 0.02 }, { max: 42861, rate: 0.04 },
    { max: 59498, rate: 0.06 }, { max: 75197, rate: 0.08 }, { max: 384109, rate: 0.093 },
    { max: 460927, rate: 0.103 }, { max: 768213, rate: 0.113 }, { max: Infinity, rate: 0.123 },
  ],
  marriedJoint: [
    { max: 22912, rate: 0.01 }, { max: 54314, rate: 0.02 }, { max: 85722, rate: 0.04 },
    { max: 118996, rate: 0.06 }, { max: 150394, rate: 0.08 }, { max: 768218, rate: 0.093 },
    { max: 921854, rate: 0.103 }, { max: 1536426, rate: 0.113 }, { max: Infinity, rate: 0.123 },
  ],
  headOfHousehold: [
    { max: 22927, rate: 0.01 }, { max: 54316, rate: 0.02 }, { max: 70018, rate: 0.04 },
    { max: 86654, rate: 0.06 }, { max: 102356, rate: 0.08 }, { max: 522385, rate: 0.093 },
    { max: 626864, rate: 0.103 }, { max: 1044771, rate: 0.113 }, { max: Infinity, rate: 0.123 },
  ],
}

const CA_DEDUCTIONS_2026: Record<FilingStatus, number> = {
  single: 5900,
  marriedJoint: 11800,
  headOfHousehold: 11800,
}

const CA_EXEMPTION_CREDIT_2026: Record<FilingStatus, number> = {
  single: 158,
  marriedJoint: 316,
  headOfHousehold: 158,
}

function californiaTax(income: number, status: FilingStatus): number {
  const taxable = Math.max(0, income - CA_DEDUCTIONS_2026[status])
  let tax = 0
  let min = 0
  for (const bracket of CA_BRACKETS_2026[status]) {
    if (taxable <= min) break
    tax += (Math.min(taxable, bracket.max) - min) * bracket.rate
    min = bracket.max
  }
  return Math.max(0, Math.round(tax) - CA_EXEMPTION_CREDIT_2026[status])
}

export default function CaliforniaPaycheckCalc() {
  const [salary, setSalary] = useState<string>('75000')
  const [status, setStatus] = useState<FilingStatus>('single')

  const salaryNum = parseFloat(salary) || 0

  const fed = federalTax(salaryNum, status)
  const fica = Math.round(Math.min(salaryNum, SOCIAL_SECURITY_WAGE_CAP_2026) * 0.062 + salaryNum * 0.0145)
  const stateTax = californiaTax(salaryNum, status)
  const sdi = Math.round(salaryNum * 0.012)
  const netAnnual = salaryNum - fed - fica - stateTax - sdi

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">California Paycheck Calculator</h2>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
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
      </div>

      {salaryNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(netAnnual / 12)}</p>
            <p className="text-lg font-semibold text-gray-700">California Take Home Pay per Month</p>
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
              <p className="text-xs text-gray-500 mt-1">CA State Tax / Year</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * 2026 federal brackets (IRS Rev. Proc. 2025-32) and 2026 California brackets with the
            standard deduction and personal exemption credit (FTB indexing). Includes CA SDI at 1.2%
            of wages in the net pay. Pre-tax deductions such as 401(k) are not included. Estimate
            only, not tax advice.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">
          Enter your annual salary to calculate your California paycheck
        </p>
      )}
    </div>
  )
}
