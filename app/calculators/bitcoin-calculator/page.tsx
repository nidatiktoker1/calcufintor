import type { Metadata } from 'next'
import BitcoinCalc from '@/components/BitcoinCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Bitcoin Calculator: BTC to USD Converter | CALCUFINTOR',
  description:
    'Convert Bitcoin to USD and USD to BTC at any price you enter, with satoshis and fractional amounts explained.',
  alternates: { canonical: 'https://calcufintor.com/calculators/bitcoin-calculator' },
  openGraph: {
    title: 'Bitcoin Calculator: BTC to USD Converter | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/bitcoin-calculator',
  },
}

const FAQS = [
  {
    question: 'How do I convert Bitcoin to USD?',
    answer:
      'Multiply your BTC amount by the current Bitcoin price. At an example price of $100,000, 0.5 BTC is worth $50,000 and 0.01 BTC is worth $1,000. Enter today\u2019s price in the calculator for a current value.',
  },
  {
    question: 'How much Bitcoin does $1,000 buy?',
    answer:
      'Divide $1,000 by the Bitcoin price. At $100,000 per BTC, $1,000 buys 0.01 BTC. You do not need to buy a whole Bitcoin; exchanges sell fractions down to a few dollars.',
  },
  {
    question: 'What is a satoshi?',
    answer:
      'A satoshi is the smallest Bitcoin unit: 100,000,000 satoshis make 1 BTC. At $100,000 per Bitcoin, one satoshi is worth a tenth of a cent, and 0.5 BTC equals 50,000,000 satoshis.',
  },
  {
    question: 'Why does the Bitcoin price change so much?',
    answer:
      'Bitcoin trades 24/7 on global markets with fixed supply of 21 million coins, so demand shifts move the price quickly. Double-digit percentage swings in a week are common, unlike stocks or savings accounts.',
  },
  {
    question: 'Is Bitcoin profit taxed?',
    answer:
      'In the US, selling Bitcoin for more than you paid triggers capital gains tax, short-term if held under a year and long-term if held longer. Use our Capital Gains Tax Calculator to estimate the tax.',
  },
  {
    question: 'How much Bitcoin should I buy?',
    answer:
      'Only an amount you can afford to lose, since prices can fall 50% or more. Many people who buy use small regular purchases (dollar-cost averaging) instead of one large trade. This is education, not financial advice.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Bitcoin Calculator',
  url: 'https://calcufintor.com/calculators/bitcoin-calculator',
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
  { btc: '1 BTC', value: '$100,000' },
  { btc: '0.5 BTC', value: '$50,000' },
  { btc: '0.1 BTC', value: '$10,000' },
  { btc: '0.01 BTC', value: '$1,000' },
]

export default function BitcoinCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Bitcoin Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Bitcoin Calculator: BTC to USD Converter
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Convert Bitcoin to dollars and dollars to Bitcoin at any price you enter, with satoshis and
          fractional amounts included.
        </p>

        <div className="mb-10">
          <BitcoinCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            At an example price of $100,000 per Bitcoin, 0.5 BTC is worth $50,000. The same price
            means $1,000 buys 0.01 BTC, and 0.5 BTC equals 50,000,000 satoshis.
          </p>
          <p>
            The price field is yours to set because Bitcoin moves around the clock; paste in the
            current price from your exchange for an up-to-date value.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">
            Bitcoin Value Examples (at $100,000)
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Bitcoin</th>
                  <th className="text-left px-2 sm:px-4 py-3">Value in USD</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.btc}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">Example price only. Enter the current price above.</p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Crypto Tax and Returns</h2>
          <p>
            Estimate tax on a sale with the{' '}
            <a href="/calculators/capital-gains-tax-calculator" className="text-primary hover:underline">
              Capital Gains Tax Calculator
            </a>{' '}
            and measure performance with the{' '}
            <a href="/calculators/roi-calculator" className="text-primary hover:underline">
              ROI Calculator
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
              <a href="/calculators/capital-gains-tax-calculator" className="text-primary hover:underline">
                Capital Gains Tax Calculator
              </a>{' '}
              for tax on crypto sales
            </li>
            <li>
              <a href="/calculators/stock-calculator" className="text-primary hover:underline">
                Stock Calculator
              </a>{' '}
              for share profit
            </li>
            <li>
              <a href="/calculators/roi-calculator" className="text-primary hover:underline">
                ROI Calculator
              </a>{' '}
              for investment return
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
