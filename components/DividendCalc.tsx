'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

export default function DividendCalc() {
  const [shares, setShares] = useState<string>('100')
  const [price, setPrice] = useState<string>('50')
  const [dividendPerShare, setDividendPerShare] = useState<string>('2')
  const [frequency, setFrequency] = useState<string>('4')
  const [years, setYears] = useState<string>('10')
  const [growth, setGrowth] = useState<string>('5')
  const [drip, setDrip] = useState<boolean>(true)

  const sharesNum = parseFloat(shares) || 0
  const priceNum = parseFloat(price) || 0
  const dpsNum = parseFloat(dividendPerShare) || 0
  const freqNum = parseInt(frequency) || 4
  const yearsNum = Math.min(50, Math.max(0, parseInt(years) || 0))
  const growthNum = (parseFloat(growth) || 0) / 100

  const annualIncome = sharesNum * dpsNum
  const dividendYield = priceNum > 0 ? (dpsNum / priceNum) * 100 : 0
  const monthlyAverage = annualIncome / 12
  const perPayment = freqNum > 0 ? annualIncome / freqNum : 0
  const investmentValue = sharesNum * priceNum

  // Projection: dividend per share grows each year. With DRIP on, each
  // year's dividends buy more shares at the current price (price held
  // constant, stated in the footnote).
  let projectedShares = sharesNum
  let totalDividends = 0
  let finalYearIncome = annualIncome
  for (let year = 1; year <= yearsNum; year++) {
    const dpsThisYear = dpsNum * Math.pow(1 + growthNum, year - 1)
    const incomeThisYear = projectedShares * dpsThisYear
    totalDividends += incomeThisYear
    finalYearIncome = incomeThisYear
    if (drip && priceNum > 0) {
      projectedShares += incomeThisYear / priceNum
    }
  }
  const projectedValue = projectedShares * priceNum

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">Dividend Calculator</h2>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="dividend-shares" className={labelClass}>
            Number of Shares
          </label>
          <input
            id="dividend-shares"
            type="number"
            value={shares}
            onChange={e => setShares(e.target.value)}
            placeholder="e.g. 100"
            min="0"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="dividend-price" className={labelClass}>
            Share Price ($)
          </label>
          <input
            id="dividend-price"
            type="number"
            value={price}
            onChange={e => setPrice(e.target.value)}
            placeholder="e.g. 50"
            min="0"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="dividend-per-share" className={labelClass}>
            Annual Dividend Per Share ($)
          </label>
          <input
            id="dividend-per-share"
            type="number"
            value={dividendPerShare}
            onChange={e => setDividendPerShare(e.target.value)}
            placeholder="e.g. 2"
            min="0"
            step="0.01"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="dividend-frequency" className={labelClass}>
            Payment Frequency
          </label>
          <select
            id="dividend-frequency"
            value={frequency}
            onChange={e => setFrequency(e.target.value)}
            className={inputClass}
          >
            <option value="12">Monthly</option>
            <option value="4">Quarterly</option>
            <option value="1">Annual</option>
          </select>
        </div>
        <div>
          <label htmlFor="dividend-years" className={labelClass}>
            Years to Project
          </label>
          <input
            id="dividend-years"
            type="number"
            value={years}
            onChange={e => setYears(e.target.value)}
            placeholder="e.g. 10"
            min="0"
            max="50"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="dividend-growth" className={labelClass}>
            Annual Dividend Growth (%)
          </label>
          <input
            id="dividend-growth"
            type="number"
            value={growth}
            onChange={e => setGrowth(e.target.value)}
            placeholder="e.g. 5"
            min="0"
            step="0.1"
            className={inputClass}
          />
        </div>
      </div>

      <label htmlFor="dividend-drip" className="flex items-center gap-2 mb-6 text-sm font-medium text-gray-700">
        <input
          id="dividend-drip"
          type="checkbox"
          checked={drip}
          onChange={e => setDrip(e.target.checked)}
          className="h-4 w-4"
        />
        Reinvest dividends (DRIP)
      </label>

      {sharesNum > 0 && dpsNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(annualIncome)}</p>
            <p className="text-lg font-semibold text-gray-700">Annual Dividend Income</p>
            <p className="text-sm font-bold mt-1 text-green-600">
              {dividendYield.toFixed(1)}% dividend yield on {formatCurrency(investmentValue)} invested
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(monthlyAverage)}</p>
              <p className="text-xs text-gray-500 mt-1">Monthly Average</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(perPayment)}</p>
              <p className="text-xs text-gray-500 mt-1">Per Payment</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{dividendYield.toFixed(1)}%</p>
              <p className="text-xs text-gray-500 mt-1">Dividend Yield</p>
            </div>
          </div>

          {yearsNum > 0 && (
            <div className="bg-gray-50 rounded-xl p-5 mb-5">
              <h3 className="font-bold font-heading text-gray-900 mb-3">
                Projection over {yearsNum} {yearsNum === 1 ? 'year' : 'years'}
                {drip ? ' with DRIP' : ' without DRIP'}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div>
                  <p className="text-lg font-bold text-gray-900">{formatCurrency(finalYearIncome)}</p>
                  <p className="text-xs text-gray-500 mt-1">Annual Income in Year {yearsNum}</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900">{formatCurrency(totalDividends)}</p>
                  <p className="text-xs text-gray-500 mt-1">Total Dividends</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900">
                    {projectedShares.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Shares at End</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900">{formatCurrency(projectedValue)}</p>
                  <p className="text-xs text-gray-500 mt-1">Portfolio Value at End</p>
                </div>
              </div>
            </div>
          )}

          <p className="text-xs text-gray-400">
            * Projection assumes the dividend per share grows at the rate you enter and, with DRIP on,
            dividends buy more shares at today&apos;s price. Share price is held constant, so portfolio
            value reflects reinvested dividends only, not price gains. Dividends are not guaranteed and
            can be cut. This calculator is for education, not investment advice.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">
          Enter your shares and dividend per share to calculate your dividend income
        </p>
      )}
    </div>
  )
}
