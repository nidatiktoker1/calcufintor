'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

export default function DebtToIncomeCalc() {
  const [income, setIncome] = useState<string>('6000')
  const [housing, setHousing] = useState<string>('1500')
  const [otherDebt, setOtherDebt] = useState<string>('600')

  const incomeNum = parseFloat(income) || 0
  const housingNum = parseFloat(housing) || 0
  const otherNum = parseFloat(otherDebt) || 0

  const frontEnd = incomeNum > 0 ? (housingNum / incomeNum) * 100 : 0
  const backEnd = incomeNum > 0 ? ((housingNum + otherNum) / incomeNum) * 100 : 0
  const maxHousing28 = incomeNum * 0.28
  const maxTotal36 = incomeNum * 0.36

  const verdict =
    backEnd <= 36
      ? { text: 'Within the classic 28/36 guideline', className: 'text-green-600' }
      : backEnd <= 43
        ? { text: 'Above 36%, but within many lender limits', className: 'text-amber-600' }
        : { text: 'Above 43%, approval gets harder', className: 'text-red-600' }

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">
        Debt-to-Income Ratio Calculator
      </h2>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <div>
          <label htmlFor="dti-income" className={labelClass}>
            Gross Monthly Income ($)
          </label>
          <input
            id="dti-income"
            type="number"
            value={income}
            onChange={e => setIncome(e.target.value)}
            placeholder="e.g. 6000"
            min="0"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="dti-housing" className={labelClass}>
            Monthly Housing Payment ($)
          </label>
          <input
            id="dti-housing"
            type="number"
            value={housing}
            onChange={e => setHousing(e.target.value)}
            placeholder="e.g. 1500"
            min="0"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="dti-other" className={labelClass}>
            Other Monthly Debt Payments ($)
          </label>
          <input
            id="dti-other"
            type="number"
            value={otherDebt}
            onChange={e => setOtherDebt(e.target.value)}
            placeholder="e.g. 600"
            min="0"
            className={inputClass}
          />
        </div>
      </div>

      {incomeNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{backEnd.toFixed(1)}%</p>
            <p className="text-lg font-semibold text-gray-700">Back-End Debt-to-Income Ratio</p>
            <p className={`text-sm font-bold mt-1 ${verdict.className}`}>{verdict.text}</p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{frontEnd.toFixed(1)}%</p>
              <p className="text-xs text-gray-500 mt-1">Front-End (Housing Only)</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(maxHousing28)}</p>
              <p className="text-xs text-gray-500 mt-1">28% Housing Guideline</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(maxTotal36)}</p>
              <p className="text-xs text-gray-500 mt-1">36% Total Debt Guideline</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Use gross income before taxes. Other monthly debts include car payments, credit card
            minimums, student loans, and personal loans. Utilities, groceries, and insurance are not
            counted in DTI. Lender limits vary by loan type. This calculator is for education, not a
            loan decision.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">
          Enter your gross monthly income to calculate your DTI ratio
        </p>
      )}
    </div>
  )
}
