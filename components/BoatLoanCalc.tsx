'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

export default function BoatLoanCalc() {
  const [price, setPrice] = useState<string>('60000')
  const [down, setDown] = useState<string>('10000')
  const [apr, setApr] = useState<string>('8.5')
  const [years, setYears] = useState<string>('10')

  const priceNum = parseFloat(price) || 0
  const downNum = Math.min(parseFloat(down) || 0, priceNum)
  const aprNum = Math.max(0, parseFloat(apr) || 0)
  const yearsNum = Math.max(0, parseFloat(years) || 0)

  const principal = priceNum - downNum
  const months = Math.round(yearsNum * 12)
  const monthlyRate = aprNum / 100 / 12
  const monthly =
    principal > 0 && months > 0
      ? monthlyRate > 0
        ? (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months))
        : principal / months
      : 0
  const totalPaid = monthly * months
  const totalInterest = totalPaid - principal

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">Boat Loan Calculator</h2>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="boat-price" className={labelClass}>
            Boat Price ($)
          </label>
          <input
            id="boat-price"
            type="number"
            value={price}
            onChange={e => setPrice(e.target.value)}
            placeholder="e.g. 60000"
            min="0"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="boat-down" className={labelClass}>
            Down Payment ($)
          </label>
          <input
            id="boat-down"
            type="number"
            value={down}
            onChange={e => setDown(e.target.value)}
            placeholder="e.g. 10000"
            min="0"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="boat-apr" className={labelClass}>
            Interest Rate / APR (%)
          </label>
          <input
            id="boat-apr"
            type="number"
            value={apr}
            onChange={e => setApr(e.target.value)}
            placeholder="e.g. 8.5"
            min="0"
            step="0.1"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="boat-years" className={labelClass}>
            Loan Term (years)
          </label>
          <input
            id="boat-years"
            type="number"
            value={years}
            onChange={e => setYears(e.target.value)}
            placeholder="e.g. 10"
            min="0"
            step="1"
            className={inputClass}
          />
        </div>
      </div>

      {principal > 0 && months > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(monthly)}</p>
            <p className="text-lg font-semibold text-gray-700">per month</p>
            <p className="text-sm font-bold mt-1 text-green-600">
              {formatCurrency(principal)} financed over {months} months at {aprNum}% APR
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(totalInterest)}</p>
              <p className="text-xs text-gray-500 mt-1">Total Interest</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(totalPaid)}</p>
              <p className="text-xs text-gray-500 mt-1">Total Loan Cost</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(totalPaid + downNum)}</p>
              <p className="text-xs text-gray-500 mt-1">All-In Boat Cost</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Estimate only. Taxes, registration, insurance, marina fees, and lender fees are not
            included. Your actual rate depends on credit, boat age, and loan term. This calculator is
            for education, not a loan offer.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">
          Enter the boat price, down payment, rate, and term to see your monthly payment
        </p>
      )}
    </div>
  )
}
