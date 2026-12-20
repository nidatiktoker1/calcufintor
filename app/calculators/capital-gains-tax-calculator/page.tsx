import type { Metadata } from 'next'
import CapitalGainsCalc from '@/components/CapitalGainsCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Capital Gains Tax Calculator 2026 | CALCUFINTOR',
  description:
    'Estimate 2026 federal capital gains tax at 0%, 15%, or 20% long-term rates, plus short-term tax and the 3.8% NIIT. IRS Rev. Proc. 2025-32 figures.',
  alternates: { canonical: 'https://calcufintor.com/calculators/capital-gains-tax-calculator' },
  openGraph: {
    title: 'Capital Gains Tax Calculator 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/capital-gains-tax-calculator',
  },
}

const FAQS = [
  {
    question: 'How is capital gains tax calculated?',
    answer:
      'Your gain is the sale price minus the purchase price (your basis). Long-term gains on assets held over one year are taxed at 0%, 15%, or 20% depending on your total taxable income and filing status. The gain stacks on top of your other income, so part of one gain can fall in the 0% band and the rest in the 15% band.',
  },
  {
    question: 'What are the 2026 long-term capital gains thresholds?',
    answer:
      'For tax year 2026 (IRS Rev. Proc. 2025-32), single filers pay 0% on long-term gains while taxable income stays at or below $49,450, 15% up to $545,500, and 20% above that. Married couples filing jointly pay 0% up to $98,900 and 15% up to $613,700. Head of household filers pay 0% up to $66,200 and 15% up to $579,600.',
  },
  {
    question: 'What is the difference between short-term and long-term capital gains?',
    answer:
      'Assets held one year or less produce short-term gains, taxed at ordinary income tax rates of 10% to 37%. Assets held over one year produce long-term gains, taxed at the lower 0%, 15%, or 20% rates. Holding an asset just past the one-year mark can therefore cut the tax rate significantly.',
  },
  {
    question: 'What is the 3.8% net investment income tax?',
    answer:
      'The NIIT is an extra 3.8% tax on investment income, including capital gains, for higher earners. It applies to the smaller of your net investment income or the amount your modified adjusted gross income exceeds $200,000 for single and head of household filers, or $250,000 for married couples filing jointly. These thresholds are not adjusted for inflation.',
  },
  {
    question: 'Can I avoid capital gains tax?',
    answer:
      'Common legal ways to reduce it include holding assets over one year for long-term rates, selling in a low-income year to use the 0% band, offsetting gains with capital losses (tax-loss harvesting), and holding investments inside a 401(k) or IRA where gains are not taxed each year. Homeowners may also qualify for the primary residence exclusion of $250,000, or $500,000 for married couples filing jointly.',
  },
  {
    question: 'What happens if I sell at a loss?',
    answer:
      'A capital loss first offsets capital gains. If losses exceed gains, up to $3,000 per year ($1,500 if married filing separately) can offset other income such as wages, and any remaining loss carries forward to future tax years.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Capital Gains Tax Calculator',
  url: 'https://calcufintor.com/calculators/capital-gains-tax-calculator',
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

const THRESHOLDS = [
  { status: 'Single', zero: '$49,450', fifteen: '$545,500' },
  { status: 'Married Filing Jointly', zero: '$98,900', fifteen: '$613,700' },
  { status: 'Head of Household', zero: '$66,200', fifteen: '$579,600' },
]

export default function CapitalGainsTaxCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Capital Gains Tax Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Capital Gains Tax Calculator 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Capital gains tax is charged on the profit when you sell an asset: sale price minus purchase
          price. Long-term gains are taxed at 0%, 15%, or 20% depending on your taxable income. Enter
          your prices, filing status, and other income to estimate your 2026 federal tax.
        </p>

        <div className="mb-10">
          <CapitalGainsCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            Suppose you bought shares for $10,000 and sold them over a year later for $25,000. Your
            long-term gain is $15,000. As a single filer with $60,000 of other taxable income, your
            income already sits above the $49,450 zero-rate threshold, so the whole gain is taxed at
            15%: tax of $2,250, leaving after-tax proceeds of $22,750.
          </p>
          <p>
            With only $40,000 of other taxable income, the same gain is cheaper. The first $9,450 of
            gain fills the 0% band up to $49,450, and only the remaining $5,550 is taxed at 15%, for
            tax of about $833. This stacking is why the timing of a sale, and your income in that year,
            matter as much as the size of the gain.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">
            2026 Long-Term Capital Gains Thresholds
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-4 py-3">Filing Status</th>
                  <th className="text-left px-4 py-3">0% Rate Up To</th>
                  <th className="text-left px-4 py-3">15% Rate Up To</th>
                  <th className="text-left px-4 py-3">20% Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {THRESHOLDS.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3 font-bold text-primary">{row.status}</td>
                    <td className="px-4 py-3 text-gray-700">{row.zero} taxable income</td>
                    <td className="px-4 py-3 text-gray-700">{row.fifteen} taxable income</td>
                    <td className="px-4 py-3 text-gray-700">Above the 15% limit</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            Thresholds are amounts of taxable income, meaning income after the standard deduction or
            itemized deductions, and they include the gain itself. Source: IRS Rev. Proc. 2025-32 for
            tax year 2026.
          </p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Short-Term Gains and the 3.8% NIIT</h2>
          <p>
            Assets held one year or less produce short-term gains, taxed at ordinary income rates of
            10% to 37%. This calculator estimates that cost using the 2026 federal brackets, so you can
            compare selling now against waiting for long-term treatment.
          </p>
          <p>
            Higher earners may also owe the 3.8% net investment income tax on gains when modified
            adjusted gross income passes $200,000 for single filers or $250,000 for married couples
            filing jointly. The calculator includes an NIIT estimate when your income crosses those
            lines. For your full income tax picture, use our{' '}
            <a href="/calculators/tax-calculator" className="text-primary hover:underline">
              Tax Calculator
            </a>
            , and for income from shares you keep, try the{' '}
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
              <a href="/calculators/tax-calculator" className="text-primary hover:underline">
                Tax Calculator
              </a>{' '}
              for federal income tax and take-home pay
            </li>
            <li>
              <a href="/calculators/dividend-calculator" className="text-primary hover:underline">
                Dividend Calculator
              </a>{' '}
              for dividend income, yield, and DRIP growth
            </li>
            <li>
              <a href="/calculators/savings-rate" className="text-primary hover:underline">
                Savings Rate Calculator
              </a>{' '}
              for years to retirement
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
