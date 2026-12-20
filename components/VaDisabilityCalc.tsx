'use client'

import { useState } from 'react'

// Official VA disability compensation rates effective December 1, 2026
// (2027 rates, VA.gov compensation rate tables, checked December 2026).
// [alone, with spouse, with 1 child only, with spouse and 1 child]
const RATES: Record<number, [number, number, number, number]> = {
  10: [186.92, 186.92, 186.92, 186.92],
  20: [369.5, 369.5, 369.5, 369.5],
  30: [572.36, 640.36, 617.36, 690.36],
  40: [824.49, 915.49, 884.49, 981.49],
  50: [1173.68, 1286.68, 1249.68, 1370.68],
  60: [1486.68, 1622.68, 1577.68, 1722.68],
  70: [1873.55, 2032.55, 1979.55, 2148.55],
  80: [2177.83, 2359.83, 2298.83, 2492.83],
  90: [2447.34, 2651.34, 2583.34, 2801.34],
  100: [4080.37, 4307.87, 4232.51, 4474.47],
}

// Added amount for each additional child under 18 (beyond the first).
const ADDITIONAL_CHILD: Record<number, number> = {
  10: 0,
  20: 0,
  30: 33,
  40: 45,
  50: 56,
  60: 67,
  70: 79,
  80: 90,
  90: 101,
  100: 113.04,
}

const money = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 })

export default function VaDisabilityCalc() {
  const [rating, setRating] = useState<string>('50')
  const [dependents, setDependents] = useState<string>('0')
  const [extraChildren, setExtraChildren] = useState<string>('0')

  const ratingNum = parseInt(rating) || 50
  const depIndex = parseInt(dependents) || 0
  const extraNum = Math.max(0, parseInt(extraChildren) || 0)

  const hasChild = depIndex === 2 || depIndex === 3
  const base = RATES[ratingNum][depIndex]
  const childAdd = hasChild ? extraNum * ADDITIONAL_CHILD[ratingNum] : 0
  const monthly = base + childAdd
  const annual = monthly * 12

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">VA Disability Calculator</h2>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <div>
          <label htmlFor="va-rating" className={labelClass}>
            Disability Rating
          </label>
          <select id="va-rating" value={rating} onChange={e => setRating(e.target.value)} className={inputClass}>
            {[10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map(r => (
              <option key={r} value={r}>
                {r}%
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="va-dependents" className={labelClass}>
            Dependents
          </label>
          <select id="va-dependents" value={dependents} onChange={e => setDependents(e.target.value)} className={inputClass}>
            <option value="0">Veteran alone</option>
            <option value="1">With spouse</option>
            <option value="2">With 1 child only</option>
            <option value="3">With spouse and 1 child</option>
          </select>
        </div>
        <div>
          <label htmlFor="va-extra" className={labelClass}>
            Additional Children Under 18
          </label>
          <input id="va-extra" type="number" value={extraChildren} onChange={e => setExtraChildren(e.target.value)} placeholder="e.g. 0" min="0" max="10" step="1" className={inputClass} />
        </div>
      </div>

      <div>
        <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
          <p className="text-5xl font-bold text-primary mb-1">{money(monthly)}</p>
          <p className="text-lg font-semibold text-gray-700">Monthly VA Disability Pay</p>
          <p className="text-sm font-bold mt-1 text-green-600">
            {money(annual)} per year, tax free
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{money(base)}</p>
            <p className="text-xs text-gray-500 mt-1">Basic Rate</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{money(childAdd)}</p>
            <p className="text-xs text-gray-500 mt-1">Extra Children</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <p className="text-sm sm:text-xl font-bold text-gray-900 whitespace-nowrap">{ratingNum}%</p>
            <p className="text-xs text-gray-500 mt-1">Your Rating</p>
          </div>
        </div>

        <p className="text-xs text-gray-400">
          * Official VA rates effective December 1, 2026 (VA.gov). At 10% and 20% there is no extra
          amount for dependents. Dependent parents, children over 18 in school, Aid and Attendance,
          and Special Monthly Compensation add more. This is an estimate, not an official VA
          decision.
        </p>
      </div>
    </div>
  )
}
