'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

const KARATS: Record<string, number> = {
  '24': 1.0,
  '22': 0.917,
  '18': 0.75,
  '14': 0.583,
  '10': 0.417,
}

export default function GoldCalc() {
  const [weight, setWeight] = useState<string>('10')
  const [unit, setUnit] = useState<string>('grams')
  const [karat, setKarat] = useState<string>('18')
  const [spot, setSpot] = useState<string>('2650')

  const weightNum = parseFloat(weight) || 0
  const spotNum = parseFloat(spot) || 0
  const purity = KARATS[karat] ?? 1

  const troyOz = unit === 'grams' ? weightNum / 31.1035 : unit === 'dwt' ? weightNum / 20 : weightNum
  const pureOz = troyOz * purity
  const meltValue = pureOz * spotNum
  const perGram = spotNum / 31.1035

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">Gold Calculator</h2>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="gold-weight" className={labelClass}>
            Weight
          </label>
          <input
            id="gold-weight"
            type="number"
            value={weight}
            onChange={e => setWeight(e.target.value)}
            placeholder="e.g. 10"
            min="0"
            step="0.1"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="gold-unit" className={labelClass}>
            Unit
          </label>
          <select id="gold-unit" value={unit} onChange={e => setUnit(e.target.value)} className={inputClass}>
            <option value="grams">Grams</option>
            <option value="ozt">Troy Ounces</option>
            <option value="dwt">Pennyweight (dwt)</option>
          </select>
        </div>
        <div>
          <label htmlFor="gold-karat" className={labelClass}>
            Karat Purity
          </label>
          <select id="gold-karat" value={karat} onChange={e => setKarat(e.target.value)} className={inputClass}>
            <option value="24">24K (99.9% pure)</option>
            <option value="22">22K (91.7% pure)</option>
            <option value="18">18K (75.0% pure)</option>
            <option value="14">14K (58.3% pure)</option>
            <option value="10">10K (41.7% pure)</option>
          </select>
        </div>
        <div>
          <label htmlFor="gold-spot" className={labelClass}>
            Gold Spot Price ($ / troy oz)
          </label>
          <input
            id="gold-spot"
            type="number"
            value={spot}
            onChange={e => setSpot(e.target.value)}
            placeholder="e.g. 2650"
            min="0"
            step="1"
            className={inputClass}
          />
        </div>
      </div>

      {weightNum > 0 && spotNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(meltValue)}</p>
            <p className="text-lg font-semibold text-gray-700">Melt Value of Your Gold</p>
            <p className="text-sm font-bold mt-1 text-green-600">
              {pureOz.toFixed(3)} troy oz of pure gold
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{troyOz.toFixed(3)}</p>
              <p className="text-xs text-gray-500 mt-1">Total Troy Ounces</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{(purity * 100).toFixed(1)}%</p>
              <p className="text-xs text-gray-500 mt-1">Gold Purity</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(perGram)}</p>
              <p className="text-xs text-gray-500 mt-1">Pure Gold per Gram</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Melt value is the raw gold content value at the spot price you enter. Jewelers and pawn
            shops pay below melt value, often 70 to 90%, to cover refining and margin. Enter today
            spot price for a current figure; the default is only an example.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">
          Enter weight and the current gold spot price
        </p>
      )}
    </div>
  )
}
