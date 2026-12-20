import type { Metadata } from 'next'
import CryptoCalc from '@/components/CryptoCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Crypto Calculator: Profit and ROI | CALCUFINTOR',
  description:
    'Calculate crypto profit, loss, ROI, and break-even price for any coin from your buy price and current price.',
  alternates: { canonical: 'https://calcufintor.com/calculators/crypto-calculator' },
  openGraph: {
    title: 'Crypto Calculator: Profit and ROI | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/crypto-calculator',
  },
}

const FAQS = [
  {
    question: 'How do I calculate crypto profit?',
    answer:
      'Multiply coins by current price for value, subtract what you paid including fees. Buying 2 coins at $1,000 and selling at $1,500 gives $3,000 value and $1,000 profit, a 50% return before tax.',
  },
  {
    question: 'What is my break-even price?',
    answer:
      'Total cost including fees divided by coins owned. If you paid $2,020 for 2 coins with fees, break-even is $1,010 per coin. Above that price you profit, below it you lose.',
  },
  {
    question: 'How is crypto taxed in the US?',
    answer:
      'Crypto is property for tax purposes. Selling, swapping, or spending it triggers capital gains tax: short-term rates if held under a year, lower long-term rates after a year. Estimate yours with our Capital Gains Tax Calculator.',
  },
  {
    question: 'Does swapping one crypto for another count as a sale?',
    answer:
      'Yes. Trading Bitcoin for Ethereum is a taxable disposal of Bitcoin at its dollar value, even though no cash changed hands. Keep records of every trade with dates and dollar values.',
  },
  {
    question: 'What fees should I include?',
    answer:
      'Exchange trading fees, spreads, and network withdrawal fees all reduce profit and can usually be added to your cost basis. Add them in the fees field for an honest result.',
  },
  {
    question: 'Can I claim a crypto loss on taxes?',
    answer:
      'Yes, realized losses offset capital gains, and up to $3,000 of extra loss can offset ordinary income each year, with the rest carried forward. The wash sale rule does not currently apply to crypto, but check current law.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Crypto Calculator',
  url: 'https://calcufintor.com/calculators/crypto-calculator',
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
  { trade: '2 coins, $1,000 to $1,500', profit: '+$1,000 (+50%)' },
  { trade: '0.5 coin, $2,000 to $1,600', profit: '-$200 (-20%)' },
  { trade: '10 coins, $100 to $250', profit: '+$1,500 (+150%)' },
  { trade: '1 coin, $3,000 to $3,000', profit: '$0 (0%)' },
]

export default function CryptoCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Crypto Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Crypto Calculator: Profit and ROI
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Enter your coins, buy price, and current price to see value, profit or loss, return
          percentage, and break-even price for any cryptocurrency.
        </p>

        <div className="mb-10">
          <CryptoCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            Buying 2 coins at $1,000 costs $2,000. If the price rises to $1,500, your holding is
            worth $3,000, a profit of $1,000 and a 50% return before tax and fees. Your break-even
            price stays at $1,000 per coin.
          </p>
          <p>
            The same math works for Bitcoin, Ethereum, XRP, or any altcoin; only the prices change.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">Crypto Profit Examples</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Trade</th>
                  <th className="text-left px-2 sm:px-4 py-3">Profit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.trade}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.profit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">Before tax and fees.</p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Tax on Crypto Gains</h2>
          <p>
            Estimate tax with the{' '}
            <a href="/calculators/capital-gains-tax-calculator" className="text-primary hover:underline">
              Capital Gains Tax Calculator
            </a>{' '}
            and convert holdings with the{' '}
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
              <a href="/calculators/bitcoin-calculator" className="text-primary hover:underline">
                Bitcoin Calculator
              </a>{' '}
              for BTC to USD conversion
            </li>
            <li>
              <a href="/calculators/capital-gains-tax-calculator" className="text-primary hover:underline">
                Capital Gains Tax Calculator
              </a>{' '}
              for tax on gains
            </li>
            <li>
              <a href="/calculators/stock-calculator" className="text-primary hover:underline">
                Stock Calculator
              </a>{' '}
              for share profit
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
