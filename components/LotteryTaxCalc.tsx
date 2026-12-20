'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

// 2026 federal brackets and standard deductions (IRS Rev. Proc. 2025-32).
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

export default function LotteryTaxCalc() {
  const [winnings, setWinnings] = useState<string>('100000')
  const [otherIncome, setOtherIncome] = useState<string>('50000')
  const [status, setStatus] = useState<FilingStatus>('single')
  const [stateRate, setStateRate] = useState<string>('5')

  const winningsNum = parseFloat(winnings) || 0
  const otherNum = parseFloat(otherIncome) || 0
  const stateRateNum = parseFloat(stateRate) || 0

  const federalOnWinnings = federalTax(otherNum + winningsNum, status) - federalTax(otherNum, status)
  const stateTax = Math.round((winningsNum * stateRateNum) / 100)
  const totalTax = federalOnWinnings + stateTax
  const netWinnings = winningsNum - totalTax
  const withholding = Math.round(winningsNum * 0.24)
  const effectiveRate = winningsNum > 0 ? (totalTax / winningsNum) * 100 : 0

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">Lottery Tax Calculator</h2>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="lottax-winnings" className={labelClass}>
            Lottery Winnings ($)
          </label>
          <input id="lottax-winnings" type="number" value={winnings} onChange={e => setWinnings(e.target.value)} placeholder="e.g. 100000" min="0" step="1000" className={inputClass} />
        </div>
        <div>
          <label htmlFor="lottax-other" className={labelClass}>
            Your Other Annual Income ($)
          </label>
          <input id="lottax-other" type="number" value={otherIncome} onChange={e => setOtherIncome(e.target.value)} placeholder="e.g. 50000" min="0" step="1000" className={inputClass} />
        </div>
        <div>
          <label htmlFor="lottax-status" className={labelClass}>
            Filing Status
          </label>
          <select id="lottax-status" value={status} onChange={e => setStatus(e.target.value as FilingStatus)} className={inputClass}>
            <option value="single">Single</option>
            <option value="marriedJoint">Married Filing Jointly</option>
            <option value="headOfHousehold">Head of Household</option>
          </select>
        </div>
        <div>
          <label htmlFor="lottax-state" className={labelClass}>
            State Tax Rate (%)
          </label>
          <input id="lottax-state" type="number" value={stateRate} onChange={e => setStateRate(e.target.value)} placeholder="e.g. 5" min="0" max="15" step="0.1" className={inputClass} />
        </div>
      </div>

      {winningsNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(netWinnings)}</p>
            <p className="text-lg font-semibold text-gray-700">You Keep After Tax</p>
            <p className="text-sm font-bold mt-1 text-green-600">
              {formatCurrency(totalTax)} total tax ({effectiveRate.toFixed(1)}% effective rate)
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(federalOnWinnings)}</p>
              <p className="text-xs text-gray-500 mt-1">Federal Tax</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(stateTax)}</p>
              <p className="text-xs text-gray-500 mt-1">State Tax</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{formatCurrency(withholding)}</p>
              <p className="text-xs text-gray-500 mt-1">24% Withheld Upfront</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Estimate using 2026 federal brackets. Winnings over $5,000 have 24% federal tax withheld
            upfront, but your final bill depends on total income and can reach the 37% top rate. Some
            states charge no tax on lottery winnings. Not tax advice.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">Enter your lottery winnings</p>
      )}
    </div>
  )
}
