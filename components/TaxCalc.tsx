'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

// 2026 federal brackets and standard deductions (IRS Rev. Proc. 2025-32).
// Thresholds are the top of each bracket, on taxable income.
type FilingStatus = 'single' | 'marriedJoint' | 'headOfHousehold'

const TAX_BRACKETS_2026: Record<FilingStatus, { max: number; rate: number }[]> = {
  single: [
    { max: 12400, rate: 0.10 },
    { max: 50400, rate: 0.12 },
    { max: 105700, rate: 0.22 },
    { max: 201775, rate: 0.24 },
    { max: 256225, rate: 0.32 },
    { max: 640600, rate: 0.35 },
    { max: Infinity, rate: 0.37 },
  ],
  marriedJoint: [
    { max: 24800, rate: 0.10 },
    { max: 100800, rate: 0.12 },
    { max: 211400, rate: 0.22 },
    { max: 403550, rate: 0.24 },
    { max: 512450, rate: 0.32 },
    { max: 768700, rate: 0.35 },
    { max: Infinity, rate: 0.37 },
  ],
  headOfHousehold: [
    { max: 17700, rate: 0.10 },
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

// 2026 Social Security wage base (SSA)
const SOCIAL_SECURITY_WAGE_CAP_2026 = 184500

function calculateFederalTax(income: number, filingStatus: FilingStatus): number {
  const taxableIncome = Math.max(0, income - STANDARD_DEDUCTIONS_2026[filingStatus])
  let tax = 0
  let bracketMin = 0
  for (const bracket of TAX_BRACKETS_2026[filingStatus]) {
    if (taxableIncome <= bracketMin) break
    const taxable = Math.min(taxableIncome, bracket.max) - bracketMin
    tax += taxable * bracket.rate
    bracketMin = bracket.max
  }
  return Math.round(tax)
}

function calculateSSMedicare(income: number): number {
  const ss = Math.min(income, SOCIAL_SECURITY_WAGE_CAP_2026) * 0.062
  const medicare = income * 0.0145
  return Math.round(ss + medicare)
}

function getEffectiveBracket(income: number, filingStatus: FilingStatus): string {
  const taxableIncome = Math.max(0, income - STANDARD_DEDUCTIONS_2026[filingStatus])
  const brackets = TAX_BRACKETS_2026[filingStatus]
  let bracketMin = 0
  for (const bracket of brackets) {
    if (taxableIncome <= bracket.max) {
      return taxableIncome > bracketMin ? `${(bracket.rate * 100).toFixed(0)}%` : '10%'
    }
    bracketMin = bracket.max
  }
  return '37%'
}

export default function TaxCalc() {
  const [income, setIncome] = useState<string>('75000')
  const [filingStatus, setFilingStatus] = useState<FilingStatus>('single')

  const incomeNum = parseFloat(income) || 0
  const standardDeduction = STANDARD_DEDUCTIONS_2026[filingStatus]
  const federalTax = calculateFederalTax(incomeNum, filingStatus)
  const ssMedicare = calculateSSMedicare(incomeNum)
  const totalTax = federalTax + ssMedicare
  const takeHome = incomeNum - totalTax
  const effectiveRate = incomeNum > 0 ? ((totalTax / incomeNum) * 100).toFixed(1) : '0.0'
  const marginalRate = getEffectiveBracket(incomeNum, filingStatus)

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">Federal Income Tax Calculator</h2>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="tax-income" className="block text-sm font-medium text-gray-700 mb-1">
            Annual Gross Income ($)
          </label>
          <input
            id="tax-income"
            type="number"
            value={income}
            onChange={e => setIncome(e.target.value)}
            placeholder="e.g. 75000"
            min="0"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div>
          <label htmlFor="tax-filing-status" className="block text-sm font-medium text-gray-700 mb-1">Filing Status</label>
          <select
            id="tax-filing-status"
            value={filingStatus}
            onChange={e => setFilingStatus(e.target.value as FilingStatus)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="single">Single</option>
            <option value="marriedJoint">Married filing jointly</option>
            <option value="headOfHousehold">Head of household</option>
          </select>
          <p className="text-xs text-gray-500 mt-1">
            2026 standard deduction: {formatCurrency(standardDeduction)}
          </p>
        </div>
      </div>

      {incomeNum > 0 && (
        <div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            <div className="bg-red-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-red-600">{formatCurrency(federalTax)}</p>
              <p className="text-xs text-gray-500 mt-1">Federal Tax</p>
            </div>
            <div className="bg-orange-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-orange-600">{formatCurrency(ssMedicare)}</p>
              <p className="text-xs text-gray-500 mt-1">SS + Medicare</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-primary">{effectiveRate}%</p>
              <p className="text-xs text-gray-500 mt-1">Effective Rate</p>
            </div>
            <div className="bg-green-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-green-600">{formatCurrency(takeHome)}</p>
              <p className="text-xs text-gray-500 mt-1">Take-Home/yr</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Gross Income</span>
              <span className="font-semibold">{formatCurrency(incomeNum)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Standard Deduction</span>
              <span className="font-semibold text-green-600">−{formatCurrency(standardDeduction)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Taxable Income</span>
              <span className="font-semibold">{formatCurrency(Math.max(0, incomeNum - standardDeduction))}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Marginal Tax Bracket</span>
              <span className="font-semibold">{marginalRate}</span>
            </div>
            <div className="border-t border-gray-200 pt-2 flex justify-between">
              <span className="text-gray-600">Total Tax Burden</span>
              <span className="font-bold text-red-600">−{formatCurrency(totalTax)}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-bold text-gray-900">Monthly Take-Home</span>
              <span className="font-bold text-green-600">{formatCurrency(Math.round(takeHome / 12))}</span>
            </div>
          </div>
        </div>
      )}
      {incomeNum === 0 && (
        <p className="text-gray-400 text-sm text-center py-4">Enter your income to calculate your tax burden</p>
      )}

      <p className="text-xs text-gray-400 mt-4">
        * Federal tax only. Does not include state/local taxes. Based on official IRS 2026 tax brackets and standard deductions (Rev. Proc. 2025-32); Social Security tax applies to the first $184,500 of wages in 2026.
      </p>
    </div>
  )
}
