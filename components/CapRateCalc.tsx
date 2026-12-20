'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

export default function CapRateCalc() {
  const [price, setPrice] = useState<string>('400000')
  const [rent, setRent] = useState<string>('36000')
  const [vacancy, setVacancy] = useState<string>('5')
  const [expenses, setExpenses] = useState<string>('9000')

  const priceNum = parseFloat(price) || 0
  const rentNum = parseFloat(rent) || 0
  const vacancyNum = Math.min(100, Math.max(0, parseFloat(vacancy) || 0))
  const expensesNum = parseFloat(expenses) || 0

  const effectiveIncome = rentNum * (1 - vacancyNum / 100)
  const noi = effectiveIncome - expensesNum
  const capRate = priceNum > 0 ? (noi / priceNum) * 100 : 0
  const monthlyNoi = noi / 12
  const grossYield = priceNum > 0 ? (rentNum / priceNum) * 100 : 0

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">Cap Rate Calculator</h2>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="caprate-price" className={labelClass}>
            Property Price ($)
          </label>
          <input
            id="caprate-price"
            type="number"
            value={price}
            onChange={e => setPrice(e.target.value)}
            placeholder="e.g. 400000"
            min="0"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="caprate-rent" className={labelClass}>
            Annual Rental Income ($)
          </label>
          <input
            id="caprate-rent"
            type="number"
            value={rent}
            onChange={e => setRent(e.target.value)}
            placeholder="e.g. 36000"
            min="0"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="caprate-vacancy" className={labelClass}>
            Vacancy Rate (%)
          </label>
          <input
            id="caprate-vacancy"
            type="number"
            value={vacancy}
            onChange={e => setVacancy(e.target.value)}
            placeholder="e.g. 5"
            min="0"
            max="100"
            step="0.1"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="caprate-expenses" className={labelClass}>
            Annual Operating Expenses ($)
          </label>
          <input
            id="caprate-expenses"
            type="number"
            value={expenses}
            onChange={e => setExpenses(e.target.value)}
            placeholder="e.g. 9000"
            min="0"
            className={inputClass}
          />
        </div>
      </div>

      {priceNum > 0 && rentNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{capRate.toFixed(2)}%</p>
            <p className="text-lg font-semibold text-gray-700">Capitalization Rate</p>
            <p className="text-sm font-bold mt-1 text-green-600">
              {formatCurrency(noi)} net operating income on a {formatCurrency(priceNum)} property
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(noi)}</p>
              <p className="text-xs text-gray-500 mt-1">Net Operating Income</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(monthlyNoi)}</p>
              <p className="text-xs text-gray-500 mt-1">Monthly NOI</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{grossYield.toFixed(2)}%</p>
              <p className="text-xs text-gray-500 mt-1">Gross Rental Yield</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Cap rate = net operating income divided by property price. NOI here is rental income after
            vacancy loss, minus operating expenses such as taxes, insurance, maintenance, and management.
            Mortgage payments are not an operating expense and are excluded. This calculator is for
            education, not investment advice.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">
          Enter the property price and annual rental income to calculate the cap rate
        </p>
      )}
    </div>
  )
}
