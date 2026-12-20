import type { Metadata } from 'next'
import DividendCalc from '@/components/DividendCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Dividend Calculator 2026 | CALCUFINTOR',
  description:
    'Calculate dividend income, yield, and DRIP growth. See monthly and annual payouts, per-payment amounts, and projected income over time.',
  alternates: { canonical: 'https://calcufintor.com/calculators/dividend-calculator' },
  openGraph: {
    title: 'Dividend Calculator 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/dividend-calculator',
  },
}

const FAQS = [
  {
    question: 'How do I calculate dividend income?',
    answer:
      'Multiply the number of shares you own by the annual dividend per share. For example, 100 shares paying $2 per share per year produce $200 of annual dividend income, which is about $17 per month on average.',
  },
  {
    question: 'How is dividend yield calculated?',
    answer:
      'Dividend yield equals the annual dividend per share divided by the share price, multiplied by 100. A stock priced at $50 that pays $2 per share each year has a dividend yield of 4.0%.',
  },
  {
    question: 'What is DRIP and should I use it?',
    answer:
      'DRIP stands for Dividend Reinvestment Plan. Instead of taking dividends as cash, they automatically buy more shares, so future dividends are paid on a larger share count. It suits long-term investors who do not need the income today. If you need the cash for living expenses, taking dividends as cash is usually better.',
  },
  {
    question: 'How much do I need invested to make $1,000 a month in dividends?',
    answer:
      'At a 4% dividend yield, $1,000 per month ($12,000 per year) requires about $300,000 invested, because $12,000 divided by 0.04 equals $300,000. At a 3% yield you would need about $400,000. Higher yields need less capital but often carry more risk of a dividend cut.',
  },
  {
    question: 'Are dividends taxed?',
    answer:
      'Yes. Qualified dividends are generally taxed at the long-term capital gains rates of 0%, 15%, or 20% depending on income, while ordinary dividends are taxed at regular income tax rates. Dividends inside a 401(k) or IRA are not taxed each year. Use our Tax Calculator to estimate your overall tax picture.',
  },
  {
    question: 'Do dividends grow over time?',
    answer:
      'Many established companies raise their dividend each year, but growth is never guaranteed and dividends can be cut or suspended. The projection in this calculator uses the growth rate you enter, so try a conservative figure such as 3% to 5% and also test 0% to see the no-growth case.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Dividend Calculator',
  url: 'https://calcufintor.com/calculators/dividend-calculator',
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

const YIELD_EXAMPLES = [
  { invested: '$10,000', at3: '$300', at4: '$400', at5: '$500' },
  { invested: '$50,000', at3: '$1,500', at4: '$2,000', at5: '$2,500' },
  { invested: '$100,000', at3: '$3,000', at4: '$4,000', at5: '$5,000' },
  { invested: '$300,000', at3: '$9,000', at4: '$12,000', at5: '$15,000' },
]

export default function DividendCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Dividend Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Dividend Calculator 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          A dividend calculator works out the income your shares pay you: shares multiplied by the
          annual dividend per share. Enter your share count, price, and dividend to see annual and
          monthly income, dividend yield, and how reinvesting with DRIP grows both over time.
        </p>

        <div className="mb-10">
          <DividendCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            Suppose you own 100 shares priced at $50 each, and the company pays an annual dividend of
            $2 per share. Your investment is worth $5,000 and your dividend income is 100 x $2 = $200
            per year. The dividend yield is $2 divided by $50, which is 4.0%. Paid quarterly, that is
            $50 every three months, or about $17 per month on average.
          </p>
          <p>
            If the dividend grows 5% per year and you reinvest every payment through DRIP, after 10
            years you would hold about 163 shares, your annual income in year 10 would be about $477,
            and total dividends received over the decade would be about $3,167. Without DRIP, the same
            5% growth takes year 10 income to about $310. Reinvestment is what makes the difference,
            because each payment buys shares that pay dividends of their own.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">
            Annual Dividend Income by Investment Size
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-4 py-3">Amount Invested</th>
                  <th className="text-left px-4 py-3">At 3% Yield</th>
                  <th className="text-left px-4 py-3">At 4% Yield</th>
                  <th className="text-left px-4 py-3">At 5% Yield</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {YIELD_EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3 font-bold text-primary">{row.invested}</td>
                    <td className="px-4 py-3 text-gray-700">{row.at3} / year</td>
                    <td className="px-4 py-3 text-gray-700">{row.at4} / year</td>
                    <td className="px-4 py-3 text-gray-700">{row.at5} / year</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            Simple multiplication of amount invested by yield, before tax and before any dividend
            growth or reinvestment. A higher yield is not automatically better: very high yields often
            signal a falling share price or a dividend at risk of being cut.
          </p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Dividend Yield and Yield on Cost</h2>
          <p>
            Dividend yield compares the annual dividend with today&apos;s share price. Yield on cost
            compares the current dividend with the price you originally paid. If you bought at $50 and
            the dividend later rises to $3 per share, your yield on cost is 6%, even if new buyers at
            a higher price get a lower yield. Tracking both numbers shows whether your income is
            actually growing.
          </p>
          <h2 className="text-2xl font-bold font-heading text-gray-900">Taxes on Dividends</h2>
          <p>
            Qualified dividends are generally taxed at the long-term capital gains rates of 0%, 15%, or
            20%, while ordinary dividends are taxed at regular income tax rates. Holding dividend
            stocks inside a 401(k) or IRA avoids yearly tax on the payouts. Estimate your overall
            position with our{' '}
            <a href="/calculators/tax-calculator" className="text-primary hover:underline">
              Tax Calculator
            </a>
            , and see how dividend income fits a retirement plan with the{' '}
            <a href="/calculators/savings-rate" className="text-primary hover:underline">
              Savings Rate Calculator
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
              <a href="/calculators/tax-calculator" className="text-primary hover:underline">
                Tax Calculator
              </a>{' '}
              for federal tax and take-home pay
            </li>
            <li>
              <a href="/calculators/savings-rate" className="text-primary hover:underline">
                Savings Rate Calculator
              </a>{' '}
              for years to retirement
            </li>
            <li>
              <a href="/calculators/hourly-to-salary" className="text-primary hover:underline">
                Hourly to Salary Calculator
              </a>{' '}
              for converting wages to annual pay
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
