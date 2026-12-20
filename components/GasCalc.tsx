'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

export default function GasCalc() {
  const [distance, setDistance] = useState<string>('300')
  const [mpg, setMpg] = useState<string>('30')
  const [price, setPrice] = useState<string>('3.50')
  const [roundTrip, setRoundTrip] = useState<boolean>(false)

  const distanceNum = parseFloat(distance) || 0
  const mpgNum = parseFloat(mpg) || 0
  const priceNum = parseFloat(price) || 0

  const totalMiles = roundTrip ? distanceNum * 2 : distanceNum
  const gallons = mpgNum > 0 ? totalMiles / mpgNum : 0
  const totalCost = gallons * priceNum
  const costPerMile = totalMiles > 0 ? totalCost / totalMiles : 0

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">Gas Calculator</h2>

      <div className="grid sm:grid-cols-3 gap-4 mb-4">
        <div>
          <label htmlFor="gas-distance" className={labelClass}>
            Trip Distance (miles)
          </label>
          <input
            id="gas-distance"
            type="number"
            value={distance}
            onChange={e => setDistance(e.target.value)}
            placeholder="e.g. 300"
            min="0"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="gas-mpg" className={labelClass}>
            Fuel Economy (MPG)
          </label>
          <input
            id="gas-mpg"
            type="number"
            value={mpg}
            onChange={e => setMpg(e.target.value)}
            placeholder="e.g. 30"
            min="0"
            step="0.1"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="gas-price" className={labelClass}>
            Gas Price ($ / gallon)
          </label>
          <input
            id="gas-price"
            type="number"
            value={price}
            onChange={e => setPrice(e.target.value)}
            placeholder="e.g. 3.50"
            min="0"
            step="0.01"
            className={inputClass}
          />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-gray-700 mb-6 cursor-pointer">
        <input
          type="checkbox"
          checked={roundTrip}
          onChange={e => setRoundTrip(e.target.checked)}
          className="h-4 w-4"
        />
        Round trip (double the distance)
      </label>

      {distanceNum > 0 && mpgNum > 0 && priceNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(totalCost)}</p>
            <p className="text-lg font-semibold text-gray-700">Total Gas Cost</p>
            <p className="text-sm font-bold mt-1 text-green-600">
              for {totalMiles.toLocaleString()} miles
              {roundTrip ? ' round trip' : ''}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{gallons.toFixed(1)}</p>
              <p className="text-xs text-gray-500 mt-1">Gallons Needed</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">${costPerMile.toFixed(2)}</p>
              <p className="text-xs text-gray-500 mt-1">Cost per Mile</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(totalCost / 4)}</p>
              <p className="text-xs text-gray-500 mt-1">Per Person (4 sharing)</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Gallons = distance divided by MPG. Real fuel economy varies with speed, load, weather,
            and city versus highway driving, so add a small buffer for long trips. Gas prices change
            daily; enter the price at your station for an exact estimate.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">
          Enter distance, MPG, and gas price to calculate trip cost
        </p>
      )}
    </div>
  )
}
