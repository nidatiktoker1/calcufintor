import type { Metadata } from 'next'
import StockCalc from '@/components/StockCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Stock Calculator: Profit and Return | CALCUFINTOR',
  description:
    'Calculate stock profit, loss, return percentage, and break-even price from shares, buy price, sell price, and commissions.',
  alternates: { canonical: 'https://calcufintor.com/calculators/stock-calculator' },
  openGraph: {
    title: 'Stock Calculator: Profit and Return | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/stock-calculator',
  },
}

const FAQS = [
  {
    question: 'How do I calculate stock profit?',
    answer:
      'Multiply shares by sell price, subtract shares times buy price and any commissions. Buying 100 shares at $50 and selling at $65 gives $6,500 minus $5,000, a $1,500 profit before tax.',
  },
  {
    question: 'How is stock return percentage calculated?',
    answer:
      'Divide profit by total cost and multiply by 100. A $1,500 profit on a $5,000 investment is a 30% return. Always include commissions in the cost for an honest figure.',
  },
  {
    question: 'What is the break-even price for a stock?',
    answer:
      'The sell price where profit is zero: total cost plus sell commission, divided by shares. With no commissions it equals your buy price. Fees push the break-even slightly above it.',
  },
  {
    question: 'How are stock profits taxed?',
    answer:
      'Shares held over one year get long-term capital gains rates of 0%, 15%, or 20% depending on income, plus a possible 3.8% net investment income tax. Shares held one year or less are taxed as ordinary income.',
  },
  {
    question: 'Do dividends count in stock return?',
    answer:
      'Yes, total return includes dividends received plus price change. This calculator shows price profit only; use our Dividend Calculator to estimate dividend income separately.',
  },
  {
    question: 'What return should I expect from stocks?',
    answer:
      'The US stock market has historically returned about 10% per year on average over long periods, with big swings year to year. Past performance does not guarantee future results, and single stocks are far riskier than diversified funds.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Stock Calculator',
  url: 'https://calcufintor.com/calculators/stock-calculator',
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
  { trade: '100 shares, $50 to $65', cost: '$5,000', profit: '$1,500', ret: '30.0%' },
  { trade: '50 shares, $200 to $180', cost: '$10,000', profit: '-$1,000', ret: '-10.0%' },
  { trade: '10 shares, $150 to $300', cost: '$1,500', profit: '$1,500', ret: '100.0%' },
  { trade: '1,000 shares, $10 to $12', cost: '$10,000', profit: '$2,000', ret: '20.0%' },
]

export default function StockCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Stock Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Stock Calculator: Profit and Return
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Enter shares, buy price, and sell price to see your profit or loss, return percentage, and
          break-even price, including broker commissions on both sides of the trade.
        </p>

        <div className="mb-10">
          <StockCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            Buying 100 shares at $50 costs $5,000. Selling at $65 brings $6,500, so profit is $1,500, a
            30% return before tax. If the shares were held over one year, that gain likely qualifies
            for long-term capital gains rates.
          </p>
          <p>
            Commissions matter on small trades: a $10 fee each way on this trade cuts profit to $1,480
            and pushes the break-even price to $50.20.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">Stock Profit Examples</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Trade</th>
                  <th className="text-left px-2 sm:px-4 py-3">Cost</th>
                  <th className="text-left px-2 sm:px-4 py-3">Profit</th>
                  <th className="text-left px-2 sm:px-4 py-3">Return</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.trade}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.cost}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.profit}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.ret}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">Before tax and commissions.</p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Tax and Income</h2>
          <p>
            Estimate tax on your gain with the{' '}
            <a href="/calculators/capital-gains-tax-calculator" className="text-primary hover:underline">
              Capital Gains Tax Calculator
            </a>{' '}
            and dividend income with the{' '}
            <a href="/calculators/dividend-calculator" className="text-primary hover:underline">
              Dividend Calculator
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
              for tax on the profit
            </li>
            <li>
              <a href="/calculators/dividend-calculator" className="text-primary hover:underline">
                Dividend Calculator
              </a>{' '}
              for dividend income
            </li>
            <li>
              <a href="/calculators/roi-calculator" className="text-primary hover:underline">
                ROI Calculator
              </a>{' '}
              for annualized returns
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
