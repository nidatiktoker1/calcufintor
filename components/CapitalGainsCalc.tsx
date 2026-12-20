'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

// 2026 long-term capital gains thresholds on taxable income and standard
// deductions (IRS Rev. Proc. 2025-32). Ordinary brackets match TaxCalc.
type FilingStatus = 'single' | 'marriedJoint' | 'headOfHousehold'

const CAPITAL_GAINS_2026: Record<FilingStatus, { zeroRateUpTo: number; fifteenRateUpTo: number }> = {
  single: { zeroRateUpTo: 49450, fifteenRateUpTo: 545500 },
  marriedJoint: { zeroRateUpTo: 98900, fifteenRateUpTo: 613700 },
  headOfHousehold: { zeroRateUpTo: 66200, fifteenRateUpTo: 579600 },
}

const STANDARD_DEDUCTIONS_2026: Record<FilingStatus, number> = {
  single: 16100,
  marriedJoint: 32200,
  headOfHousehold: 24150,
}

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

// Net Investment Income Tax: 3.8% over these MAGI thresholds (not indexed).
const NIIT_THRESHOLDS: Record<FilingStatus, number> = {
  single: 200000,
  marriedJoint: 250000,
  headOfHousehold: 200000,
}

function ordinaryTaxOn(taxableIncome: number, filingStatus: FilingStatus): number {
  let tax = 0
  let previousMax = 0
  for (const bracket of TAX_BRACKETS_2026[filingStatus]) {
    if (taxableIncome <= previousMax) break
    const taxedHere = Math.min(taxableIncome, bracket.max) - previousMax
    tax += taxedHere * bracket.rate
    previousMax = bracket.max
  }
  return tax
}

export default function CapitalGainsCalc() {
  const [purchasePrice, setPurchasePrice] = useState<string>('10000')
  const [salePrice, setSalePrice] = useState<string>('25000')
  const [filingStatus, setFilingStatus] = useState<FilingStatus>('single')
  const [otherIncome, setOtherIncome] = useState<string>('60000')
  const [holdingPeriod, setHoldingPeriod] = useState<string>('long')

  const purchaseNum = parseFloat(purchasePrice) || 0
  const saleNum = parseFloat(salePrice) || 0
  const otherTaxable = Math.max(0, parseFloat(otherIncome) || 0)
  const gain = saleNum - purchaseNum
  const isLongTerm = holdingPeriod === 'long'

  let tax = 0
  let niit = 0
  if (gain > 0) {
    if (isLongTerm) {
      const { zeroRateUpTo, fifteenRateUpTo } = CAPITAL_GAINS_2026[filingStatus]
      let remaining = gain
      let position = otherTaxable
      for (const band of [
        { cap: zeroRateUpTo, rate: 0 },
        { cap: fifteenRateUpTo, rate: 0.15 },
        { cap: Infinity, rate: 0.20 },
      ]) {
        const room = Math.max(0, band.cap - position)
        const taxedHere = Math.min(remaining, room)
        tax += taxedHere * band.rate
        remaining -= taxedHere
        position += taxedHere
        if (remaining <= 0) break
      }
    } else {
      tax =
        ordinaryTaxOn(otherTaxable + gain, filingStatus) -
        ordinaryTaxOn(otherTaxable, filingStatus)
    }
    const approxMagi = otherTaxable + STANDARD_DEDUCTIONS_2026[filingStatus] + gain
    const excess = approxMagi - NIIT_THRESHOLDS[filingStatus]
    if (excess > 0) {
      niit = 0.038 * Math.min(gain, excess)
    }
  }

  const totalTax = tax + niit
  const effectiveRate = gain > 0 ? (totalTax / gain) * 100 : 0
  const afterTaxProceeds = saleNum - totalTax

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">Capital Gains Tax Calculator</h2>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="cg-purchase" className={labelClass}>
            Purchase Price (total, $)
          </label>
          <input
            id="cg-purchase"
            type="number"
            value={purchasePrice}
            onChange={e => setPurchasePrice(e.target.value)}
            placeholder="e.g. 10000"
            min="0"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="cg-sale" className={labelClass}>
            Sale Price (total, $)
          </label>
          <input
            id="cg-sale"
            type="number"
            value={salePrice}
            onChange={e => setSalePrice(e.target.value)}
            placeholder="e.g. 25000"
            min="0"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="cg-filing-status" className={labelClass}>
            Filing Status
          </label>
          <select
            id="cg-filing-status"
            value={filingStatus}
            onChange={e => setFilingStatus(e.target.value as FilingStatus)}
            className={inputClass}
          >
            <option value="single">Single</option>
            <option value="marriedJoint">Married Filing Jointly</option>
            <option value="headOfHousehold">Head of Household</option>
          </select>
        </div>
        <div>
          <label htmlFor="cg-other-income" className={labelClass}>
            Other Taxable Income ($)
          </label>
          <input
            id="cg-other-income"
            type="number"
            value={otherIncome}
            onChange={e => setOtherIncome(e.target.value)}
            placeholder="e.g. 60000"
            min="0"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="cg-holding-period" className={labelClass}>
            Holding Period
          </label>
          <select
            id="cg-holding-period"
            value={holdingPeriod}
            onChange={e => setHoldingPeriod(e.target.value)}
            className={inputClass}
          >
            <option value="long">Long-term (held over 1 year)</option>
            <option value="short">Short-term (held 1 year or less)</option>
          </select>
        </div>
      </div>

      {gain > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(totalTax)}</p>
            <p className="text-lg font-semibold text-gray-700">Estimated Capital Gains Tax</p>
            <p className="text-sm font-bold mt-1 text-green-600">
              {effectiveRate.toFixed(1)}% effective rate on a {formatCurrency(gain)} gain
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(gain)}</p>
              <p className="text-xs text-gray-500 mt-1">Capital Gain</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(afterTaxProceeds)}</p>
              <p className="text-xs text-gray-500 mt-1">After-Tax Proceeds</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{niit > 0 ? formatCurrency(niit) : '$0'}</p>
              <p className="text-xs text-gray-500 mt-1">Includes 3.8% NIIT</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Federal estimate for tax year 2026 using IRS Rev. Proc. 2025-32 thresholds. Other taxable
            income means income after deductions, excluding this gain. Long-term gains stack on top of
            other income and are taxed at 0%, 15%, or 20%; short-term gains are taxed at ordinary
            income rates. State tax is not included. This calculator is for education, not tax advice.
          </p>
        </div>
      ) : gain < 0 ? (
        <div className="bg-yellow-50 rounded-xl p-6 text-center">
          <p className="text-3xl font-bold text-gray-900 mb-1">{formatCurrency(Math.abs(gain))} capital loss</p>
          <p className="text-sm text-gray-700">
            No capital gains tax is due on a loss. Capital losses first offset capital gains, and up to
            $3,000 per year ($1,500 if married filing separately) can offset other income, with the rest
            carried forward to future years.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">
          Enter a purchase price and a higher sale price to calculate your capital gains tax
        </p>
      )}
    </div>
  )
}
