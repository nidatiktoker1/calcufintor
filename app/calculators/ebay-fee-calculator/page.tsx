import type { Metadata } from 'next'
import EbayFeeCalc from '@/components/EbayFeeCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'eBay Fee Calculator 2026 | CALCUFINTOR',
  description:
    'Calculate eBay final value fees, per-order fee, payout, and profit by category. Most categories pay 13.6% plus $0.40 per order in 2026.',
  alternates: { canonical: 'https://calcufintor.com/calculators/ebay-fee-calculator' },
  openGraph: {
    title: 'eBay Fee Calculator 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/ebay-fee-calculator',
  },
}

const FAQS = [
  {
    question: 'How much does eBay charge to sell an item?',
    answer:
      'In most categories, US sellers without a Store pay a 13.6% final value fee on the total sale plus a $0.40 per-order fee ($0.30 on orders of $10 or less). On a $100 sale that is $14.00 in fees, leaving an $86 payout before your costs.',
  },
  {
    question: 'Does eBay charge fees on shipping?',
    answer:
      'Yes. The final value fee applies to the total amount of the sale: item price plus shipping and handling you charge, and even the sales tax the buyer pays. Free shipping does not avoid the fee, it just moves shipping into the item price.',
  },
  {
    question: 'Which categories have different eBay fees?',
    answer:
      'Books, movies, and music pay 15.3%. Trading cards, coins, and comics pay 13.25%. Jewelry and handbags pay 15% at lower prices. Athletic shoes selling for $150 or more pay only 8% with no per-order fee.',
  },
  {
    question: 'Does an eBay Store lower fees?',
    answer:
      'A Basic Store or higher lowers the final value fee in many categories, for example 12.7% instead of 13.6% in most categories, in exchange for a monthly subscription. It pays off once your monthly sales volume is high enough.',
  },
  {
    question: 'Are there other eBay fees to watch?',
    answer:
      'Promoted listings add a percentage you choose, international sales add about 1.65%, and insertion fees apply after your free monthly listings run out. This calculator covers the standard final value and per-order fees.',
  },
  {
    question: 'How do I price an item to make a target profit?',
    answer:
      'Work backwards: add your item cost, shipping cost, and target profit, then divide by (1 minus the fee rate). To clear $50 profit on a $40 item with free shipping in most categories, list around $104 before the per-order fee.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'eBay Fee Calculator',
  url: 'https://calcufintor.com/calculators/ebay-fee-calculator',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Web',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(faq => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

const EXAMPLES = [
  { sale: '$25 item', fees: '$3.80', payout: '$21.20' },
  { sale: '$50 item', fees: '$7.20', payout: '$42.80' },
  { sale: '$100 item', fees: '$14.00', payout: '$86.00' },
  { sale: '$200 item', fees: '$27.60', payout: '$172.40' },
]

export default function EbayFeeCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'eBay Fee Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          eBay Fee Calculator 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Enter your item price, shipping, and costs to see eBay final value fees, your payout, and
          real profit by category, using current US seller rates.
        </p>

        <div className="mb-10">
          <EbayFeeCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            Selling a $100 item in most categories costs 13.6% final value fee, which is $13.60, plus
            the $0.40 per-order fee, for $14.00 total. Your payout is $86. If the item cost you $40,
            profit is $46 before shipping and packaging.
          </p>
          <p>
            Remember the fee is charged on shipping you charge the buyer too, so a $90 item with $10
            shipping pays the same fee as a $100 item with free shipping.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">
            eBay Fee Examples (Most Categories)
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Sale</th>
                  <th className="text-left px-2 sm:px-4 py-3">Total Fees</th>
                  <th className="text-left px-2 sm:px-4 py-3">Payout</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.sale}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.fees}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.payout}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            13.6% final value fee plus $0.40 per order, before item and shipping costs.
          </p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Seller Money Tools</h2>
          <p>
            Check your margin with the{' '}
            <a href="/calculators/roi-calculator" className="text-primary hover:underline">
              ROI Calculator
            </a>{' '}
            and price discounts with the{' '}
            <a href="/calculators/discount-calculator" className="text-primary hover:underline">
              Discount Calculator
            </a>
            .
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="font-bold font-heading text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-700 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-gray-700">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-3">Related Calculators</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>
              <a href="/calculators/roi-calculator" className="text-primary hover:underline">
                ROI Calculator
              </a>{' '}
              for return on inventory cost
            </li>
            <li>
              <a href="/calculators/discount-calculator" className="text-primary hover:underline">
                Discount Calculator
              </a>{' '}
              for sale pricing
            </li>
            <li>
              <a href="/calculators/income-calculator" className="text-primary hover:underline">
                Income Calculator
              </a>{' '}
              for total seller income
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
