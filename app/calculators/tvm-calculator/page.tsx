import type { Metadata } from 'next'
import TvmCalc from '@/components/TvmCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'TVM Calculator 2026 | CALCUFINTOR',
  description:
    'Time value of money calculator: grow a starting amount plus monthly contributions at any rate and see future value, growth, and doubling time.',
  alternates: { canonical: 'https://calcufintor.com/calculators/tvm-calculator' },
  openGraph: {
    title: 'TVM Calculator 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/tvm-calculator',
  },
}

const FAQS = [
  {
    question: 'What is the time value of money?',
    answer:
      'The time value of money is the idea that a dollar today is worth more than a dollar in the future, because money you have now can earn interest or investment returns. TVM calculations convert amounts between present value and future value using an interest rate and time.',
  },
  {
    question: 'How do I calculate future value?',
    answer:
      'Future value equals present value times (1 + r) to the power n, where r is the periodic rate and n is the number of periods. $10,000 at 7% for 10 years with monthly compounding grows to about $20,097 even with no extra contributions.',
  },
  {
    question: 'How do I calculate present value?',
    answer:
      'Present value is future value divided by (1 + r) to the power n. To have $100,000 in 10 years at a 5% annual return, you need about $61,391 today. Discounting future money this way is how loans, bonds, and investment projects are valued.',
  },
  {
    question: 'What is the rule of 72?',
    answer:
      'Divide 72 by your annual return percentage to estimate how many years money takes to double. At 7% per year, money doubles in about 10.3 years. At 4%, about 18 years. It is an approximation, but a useful one for quick comparisons.',
  },
  {
    question: 'Why does starting early matter so much?',
    answer:
      'Compounding rewards time more than amount. Investing $500 per month at 7% for 30 years builds about $609,985 from $180,000 of contributions. Starting ten years later with the same payment reaches far less, because the early contributions have the most years to compound.',
  },
  {
    question: 'What rate should I use in a TVM calculation?',
    answer:
      'Use the return you realistically expect, or the discount rate for the decision at hand. For savings accounts, use the APY. For long-term stock market planning, many people model 6% to 8% nominal returns, but actual results vary and are never guaranteed.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'TVM Calculator',
  url: 'https://calcufintor.com/calculators/tvm-calculator',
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
  { plan: '$10,000 start, no contributions', terms: '7% for 10 years', future: '$20,097' },
  { plan: '$10,000 start + $200/month', terms: '7% for 10 years', future: '$54,714' },
  { plan: '$0 start + $500/month', terms: '7% for 30 years', future: '$609,985' },
  { plan: '$61,391 start, no contributions', terms: '5% for 10 years', future: '$100,000' },
]

export default function TvmCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'TVM Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          TVM Calculator 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          The time value of money calculator shows what a starting amount plus monthly contributions
          grows to at a given annual return. It separates what you put in from what compounding adds,
          and shows your doubling time using the rule of 72.
        </p>

        <div className="mb-10">
          <TvmCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            Start with $10,000, add $200 per month, and earn 7% per year for 10 years. You contribute
            $34,000 in total, but the future value is about $54,714. Compounding added roughly $20,714,
            more than half of what you put in. Without the monthly contributions, the same $10,000
            would reach about $20,097.
          </p>
          <p>
            Run it the other way and TVM tells you what future money is worth today. A $100,000 goal in
            10 years at 5% needs about $61,391 now. That present-value view is the basis of loan
            pricing, bond valuation, and retirement planning.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">Future Value Examples</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-4 py-3">Plan</th>
                  <th className="text-left px-4 py-3">Rate and Time</th>
                  <th className="text-left px-4 py-3">Future Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3 font-bold text-primary">{row.plan}</td>
                    <td className="px-4 py-3 text-gray-700">{row.terms}</td>
                    <td className="px-4 py-3 text-gray-700">{row.future}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            Examples assume steady monthly compounding. Real markets move up and down, so treat these as
            planning estimates, not promises.
          </p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">TVM in Everyday Decisions</h2>
          <p>
            For deposit accounts, feed the account APY from our{' '}
            <a href="/calculators/apy-calculator" className="text-primary hover:underline">
              APY Calculator
            </a>{' '}
            in as the rate. For dividend investing, the{' '}
            <a href="/calculators/dividend-calculator" className="text-primary hover:underline">
              Dividend Calculator
            </a>{' '}
            models reinvested income, and the{' '}
            <a href="/calculators/roi-calculator" className="text-primary hover:underline">
              ROI Calculator
            </a>{' '}
            annualizes a return you already earned so you can compare it with TVM assumptions.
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
              <a href="/calculators/apy-calculator" className="text-primary hover:underline">
                APY Calculator
              </a>{' '}
              for the true deposit yield
            </li>
            <li>
              <a href="/calculators/dividend-calculator" className="text-primary hover:underline">
                Dividend Calculator
              </a>{' '}
              for reinvested dividend growth
            </li>
            <li>
              <a href="/calculators/savings-rate" className="text-primary hover:underline">
                Savings Rate Calculator
              </a>{' '}
              for how saving speed sets your timeline
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
