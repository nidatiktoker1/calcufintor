import type { Metadata } from 'next'
import XrpCalc from '@/components/XrpCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'XRP Calculator: XRP to USD Converter | CALCUFINTOR',
  description:
    'Convert XRP to USD and USD to XRP at any price, and see what your holding would be worth if XRP hits $10.',
  alternates: { canonical: 'https://calcufintor.com/calculators/xrp-calculator' },
  openGraph: {
    title: 'XRP Calculator: XRP to USD Converter | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/xrp-calculator',
  },
}

const FAQS = [
  {
    question: 'How much is 1,000 XRP worth?',
    answer:
      'Multiply 1,000 by the current price. At an example price of $2.50, 1,000 XRP equals $2,500. Enter the live price from your exchange for the exact value right now.',
  },
  {
    question: 'How much XRP can I buy with $1,000?',
    answer:
      'Divide $1,000 by the XRP price. At $2.50 per XRP you get 400 XRP before exchange fees. At $1 you would get 1,000 XRP, and at $5 you would get 200 XRP.',
  },
  {
    question: 'What if XRP hits $10?',
    answer:
      'Every 1,000 XRP would be worth $10,000. Whether XRP reaches $10 depends on adoption and market conditions; its all-time high was about $3.84 in January 2018. Treat price predictions with caution.',
  },
  {
    question: 'What is XRP used for?',
    answer:
      'XRP is the token of the XRP Ledger, built for fast, low-cost cross-border payments. Transactions settle in seconds with fees of a fraction of a cent.',
  },
  {
    question: 'How many XRP exist?',
    answer:
      'The maximum supply is 100 billion XRP, created at launch with no mining. A portion is held in escrow by Ripple and released over time, and small amounts are burned with each transaction.',
  },
  {
    question: 'How is XRP taxed?',
    answer:
      'Like other crypto, selling or swapping XRP triggers capital gains tax in the US. Estimate yours with our Capital Gains Tax Calculator and track profit with the Crypto Calculator.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'XRP Calculator',
  url: 'https://calcufintor.com/calculators/xrp-calculator',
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
  { holding: '100 XRP at $2.50', value: '$250' },
  { holding: '1,000 XRP at $2.50', value: '$2,500' },
  { holding: '10,000 XRP at $2.50', value: '$25,000' },
  { holding: '1,000 XRP at $10', value: '$10,000' },
]

export default function XrpCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'XRP Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          XRP Calculator: XRP to USD
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Convert XRP to dollars and dollars to XRP at any price, and see what your holding would be
          worth at $10 per XRP.
        </p>

        <div className="mb-10">
          <XrpCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            At an example price of $2.50, holding 1,000 XRP is worth $2,500, and $1,000 buys 400
            XRP. If XRP reached $10, that same 1,000 XRP would be worth $10,000.
          </p>
          <p>
            Prices change every minute, so enter the current price from your exchange before making
            any decision.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">XRP Value Examples</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Holding</th>
                  <th className="text-left px-2 sm:px-4 py-3">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.holding}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">Example prices only, not a live quote.</p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Track Your Profit</h2>
          <p>
            Work out gains with the{' '}
            <a href="/calculators/crypto-calculator" className="text-primary hover:underline">
              Crypto Calculator
            </a>{' '}
            and convert Bitcoin with the{' '}
            <a href="/calculators/bitcoin-calculator" className="text-primary hover:underline">
              Bitcoin Calculator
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
              <a href="/calculators/crypto-calculator" className="text-primary hover:underline">
                Crypto Calculator
              </a>{' '}
              for profit and ROI
            </li>
            <li>
              <a href="/calculators/bitcoin-calculator" className="text-primary hover:underline">
                Bitcoin Calculator
              </a>{' '}
              for BTC to USD
            </li>
            <li>
              <a href="/calculators/capital-gains-tax-calculator" className="text-primary hover:underline">
                Capital Gains Tax Calculator
              </a>{' '}
              for tax on gains
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
