import type { Metadata } from 'next'
import RamseyRetirementCalc from '@/components/RamseyRetirementCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Dave Ramsey Retirement Calculator | CALCUFINTOR',
  description:
    'Project your retirement nest egg the Dave Ramsey way: invest 15% of income in growth stock mutual funds and watch compound growth to age 65.',
  alternates: { canonical: 'https://calcufintor.com/calculators/dave-ramsey-retirement-calculator' },
  openGraph: {
    title: 'Dave Ramsey Retirement Calculator | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/dave-ramsey-retirement-calculator',
  },
}

const FAQS = [
  {
    question: 'How much does Dave Ramsey say to invest for retirement?',
    answer:
      'Baby Step 4 is investing 15% of your household income into retirement, typically a 401(k) up to the employer match first, then Roth IRAs, then back to the 401(k). On a $80,000 income that is $1,000 per month.',
  },
  {
    question: 'What return does the Dave Ramsey calculator assume?',
    answer:
      'Ramsey often cites around 12% based on long-run S&P 500 averages before inflation. Many planners consider 8 to 10% more realistic for planning. This calculator lets you test any return; the default is 10%.',
  },
  {
    question: 'How much will $500 a month grow to by retirement?',
    answer:
      'Starting at 30 with $25,000 saved, $500 a month at 10% for 35 years grows to about $2,714,285 by age 65. You put in $235,000; compound growth does the rest. At 8% the same plan reaches about $1,554,255.',
  },
  {
    question: 'What does Dave Ramsey recommend investing in?',
    answer:
      'Growth stock mutual funds split across four types: growth and income, growth, aggressive growth, and international. He advises against single stocks, day trading, and borrowing to invest.',
  },
  {
    question: 'How much retirement income will my nest egg provide?',
    answer:
      'A common planning rule is withdrawing 4% per year. A $2,714,285 nest egg at 4% gives about $9,048 per month before tax, though your actual safe rate depends on markets, taxes, and lifespan.',
  },
  {
    question: 'When should I start investing for retirement?',
    answer:
      'As early as possible, because time is the biggest growth factor. $500 a month from age 25 instead of 35 adds a full extra decade of compounding and can more than double the final amount at the same return.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Dave Ramsey Retirement Calculator',
  url: 'https://calcufintor.com/calculators/dave-ramsey-retirement-calculator',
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
  { plan: 'Age 30, $25K saved, $500/mo, 10%', result: '$2,714,285' },
  { plan: 'Age 30, $25K saved, $500/mo, 8%', result: '$1,554,255' },
  { plan: 'Age 35, $0 saved, $500/mo, 10%', result: '$1,130,244' },
  { plan: 'Age 40, $100K saved, $1,000/mo, 10%', result: '$2,532,528' },
]

export default function RamseyRetirementCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Dave Ramsey Retirement Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Dave Ramsey Retirement Calculator
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Project your retirement nest egg using the Ramsey approach: invest 15% of income in growth
          stock mutual funds and let compound growth work until retirement.
        </p>

        <div className="mb-10">
          <RamseyRetirementCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            At age 30 with $25,000 already saved, investing $500 a month at a 10% average return for
            35 years builds about $2,714,285 by age 65. Your own contributions total $235,000, so
            roughly $2.48 million comes from growth alone.
          </p>
          <p>
            Drop the return to a more conservative 8% and the same plan reaches about $1,554,255.
            Testing both numbers shows why the return assumption matters as much as the monthly
            amount.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">Retirement Examples</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Plan (to Age 65)</th>
                  <th className="text-left px-2 sm:px-4 py-3">Nest Egg</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.plan}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">Projections assume steady returns; real markets vary.</p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Plan the Rest</h2>
          <p>
            Check what 15% of your pay looks like with the{' '}
            <a href="/calculators/take-home-pay-calculator" className="text-primary hover:underline">
              Take Home Pay Calculator
            </a>{' '}
            and model growth with the{' '}
            <a href="/calculators/tvm-calculator" className="text-primary hover:underline">
              TVM Calculator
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
              <a href="/calculators/tvm-calculator" className="text-primary hover:underline">
                TVM Calculator
              </a>{' '}
              for future value of savings
            </li>
            <li>
              <a href="/calculators/savings-rate" className="text-primary hover:underline">
                Savings Rate Calculator
              </a>{' '}
              for years to financial independence
            </li>
            <li>
              <a href="/calculators/dividend-calculator" className="text-primary hover:underline">
                Dividend Calculator
              </a>{' '}
              for income investing
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
