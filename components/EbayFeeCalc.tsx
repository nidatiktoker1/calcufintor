'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

const CATEGORIES: Record<string, number> = {
  most: 13.6,
  books: 15.3,
  cards: 13.25,
  jewelry: 15,
  shoes: 8,
}

export default function EbayFeeCalc() {
  const [price, setPrice] = useState<string>('100')
  const [shippingCharged, setShippingCharged] = useState<string>('0')
  const [itemCost, setItemCost] = useState<string>('40')
  const [shippingCost, setShippingCost] = useState<string>('0')
  const [category, setCategory] = useState<string>('most')

  const priceNum = parseFloat(price) || 0
  const shipChargedNum = parseFloat(shippingCharged) || 0
  const costNum = parseFloat(itemCost) || 0
  const shipCostNum = parseFloat(shippingCost) || 0
  const rate = CATEGORIES[category] ?? 13.6

  const totalSale = priceNum + shipChargedNum
  const finalValueFee = (totalSale * rate) / 100
  const perOrderFee = category === 'shoes' && totalSale >= 150 ? 0 : totalSale <= 10 ? 0.3 : 0.4
  const totalFees = finalValueFee + perOrderFee
  const payout = totalSale - totalFees
  const profit = payout - costNum - shipCostNum

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">eBay Fee Calculator</h2>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="ebay-price" className={labelClass}>
            Item Price ($)
          </label>
          <input id="ebay-price" type="number" value={price} onChange={e => setPrice(e.target.value)} placeholder="e.g. 100" min="0" step="0.01" className={inputClass} />
        </div>
        <div>
          <label htmlFor="ebay-shipcharged" className={labelClass}>
            Shipping Charged to Buyer ($)
          </label>
          <input id="ebay-shipcharged" type="number" value={shippingCharged} onChange={e => setShippingCharged(e.target.value)} placeholder="e.g. 0" min="0" step="0.01" className={inputClass} />
        </div>
        <div>
          <label htmlFor="ebay-cost" className={labelClass}>
            Your Item Cost ($)
          </label>
          <input id="ebay-cost" type="number" value={itemCost} onChange={e => setItemCost(e.target.value)} placeholder="e.g. 40" min="0" step="0.01" className={inputClass} />
        </div>
        <div>
          <label htmlFor="ebay-shipcost" className={labelClass}>
            Your Shipping Cost ($)
          </label>
          <input id="ebay-shipcost" type="number" value={shippingCost} onChange={e => setShippingCost(e.target.value)} placeholder="e.g. 0" min="0" step="0.01" className={inputClass} />
        </div>
        <div>
          <label htmlFor="ebay-category" className={labelClass}>
            Category
          </label>
          <select id="ebay-category" value={category} onChange={e => setCategory(e.target.value)} className={inputClass}>
            <option value="most">Most categories (13.6%)</option>
            <option value="books">Books, movies, music (15.3%)</option>
            <option value="cards">Trading cards, coins, comics (13.25%)</option>
            <option value="jewelry">Jewelry, handbags (15%)</option>
            <option value="shoes">Athletic shoes $150+ (8%)</option>
          </select>
        </div>
      </div>

      {priceNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{formatCurrency(profit)}</p>
            <p className="text-lg font-semibold text-gray-700">{profit >= 0 ? 'Your Profit' : 'Your Loss'}</p>
            <p className="text-sm font-bold mt-1 text-green-600">{formatCurrency(payout)} payout from eBay</p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-base sm:text-xl font-bold text-gray-900 break-all">{formatCurrency(finalValueFee)}</p>
              <p className="text-xs text-gray-500 mt-1">Final Value Fee ({rate}%)</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-base sm:text-xl font-bold text-gray-900 break-all">{formatCurrency(perOrderFee)}</p>
              <p className="text-xs text-gray-500 mt-1">Per-Order Fee</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-base sm:text-xl font-bold text-gray-900 break-all">{formatCurrency(totalFees)}</p>
              <p className="text-xs text-gray-500 mt-1">Total eBay Fees</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * US seller rates without a Store subscription, checked December 2026. eBay charges the
            final value fee on the total sale including shipping charged and sales tax. Promoted
            listings and international fees are extra. Estimate only.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">Enter an item price</p>
      )}
    </div>
  )
}
