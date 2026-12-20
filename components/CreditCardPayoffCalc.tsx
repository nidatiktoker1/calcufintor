'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/calculations'

export default function CreditCardPayoffCalc() {
  const [balance, setBalance] = useState<string>('5000')
  const [apr, setApr] = useState<string>('24')
  const [payment, setPayment] = useState<string>('200')

  const balanceNum = parseFloat(balance) || 0
  const aprNum = Math.max(0, parseFloat(apr) || 0)
  const paymentNum = parseFloat(payment) || 0

  const monthlyRate = aprNum / 100 / 12
  const firstInterest = balanceNum * monthlyRate
  const neverPaysOff = balanceNum > 0 && paymentNum > 0 && paymentNum <= firstInterest

  let months = 0
  let totalInterest = 0
  if (balanceNum > 0 && paymentNum > firstInterest) {
    let bal = balanceNum
    while (bal > 0 && months < 1200) {
      const interest = bal * monthlyRate
      totalInterest += interest
      bal += interest
      bal -= Math.min(paymentNum, bal)
      months += 1
    }
  }
  const totalPaid = balanceNum + totalInterest
  const years = Math.floor(months / 12)
  const remMonths = months % 12
  const durationLabel =
    years > 0
      ? `${years} year${years > 1 ? 's' : ''}${remMonths > 0 ? ` ${remMonths} month${remMonths > 1 ? 's' : ''}` : ''}`
      : `${months} month${months > 1 ? 's' : ''}`

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-xl font-bold font-heading text-gray-900 mb-5">Credit Card Payoff Calculator</h2>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <div>
          <label htmlFor="ccpay-balance" className={labelClass}>
            Card Balance ($)
          </label>
          <input
            id="ccpay-balance"
            type="number"
            value={balance}
            onChange={e => setBalance(e.target.value)}
            placeholder="e.g. 5000"
            min="0"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="ccpay-apr" className={labelClass}>
            APR (%)
          </label>
          <input
            id="ccpay-apr"
            type="number"
            value={apr}
            onChange={e => setApr(e.target.value)}
            placeholder="e.g. 24"
            min="0"
            step="0.1"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="ccpay-payment" className={labelClass}>
            Monthly Payment ($)
          </label>
          <input
            id="ccpay-payment"
            type="number"
            value={payment}
            onChange={e => setPayment(e.target.value)}
            placeholder="e.g. 200"
            min="0"
            className={inputClass}
          />
        </div>
      </div>

      {neverPaysOff ? (
        <div className="bg-red-50 border border-red-200 rounded-xl p-5 text-center">
          <p className="text-lg font-bold text-red-700 mb-1">This payment never clears the balance</p>
          <p className="text-sm text-red-600">
            Monthly interest alone is {formatCurrency(firstInterest)}, so a {formatCurrency(paymentNum)}{' '}
            payment does not reduce what you owe. Increase the payment above{' '}
            {formatCurrency(firstInterest)} per month to start making progress.
          </p>
        </div>
      ) : balanceNum > 0 && paymentNum > 0 ? (
        <div>
          <div className="bg-green-50 rounded-xl p-6 text-center mb-5">
            <p className="text-5xl font-bold text-primary mb-1">{durationLabel}</p>
            <p className="text-lg font-semibold text-gray-700">to pay off {formatCurrency(balanceNum)}</p>
            <p className="text-sm font-bold mt-1 text-green-600">
              {months} monthly payments of {formatCurrency(paymentNum)}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(totalInterest)}</p>
              <p className="text-xs text-gray-500 mt-1">Total Interest</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{formatCurrency(totalPaid)}</p>
              <p className="text-xs text-gray-500 mt-1">Total You Pay</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{months}</p>
              <p className="text-xs text-gray-500 mt-1">Months</p>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            * Assumes no new charges, a fixed APR, and the same payment every month. Interest is charged
            monthly on the remaining balance in this estimate; your issuer calculates interest daily, so
            exact figures vary slightly. This calculator is for education, not financial advice.
          </p>
        </div>
      ) : (
        <p className="text-gray-400 text-sm text-center py-4">
          Enter your balance, APR, and monthly payment to see your payoff timeline
        </p>
      )}
    </div>
  )
}
