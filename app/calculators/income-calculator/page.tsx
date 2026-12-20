import type { Metadata } from 'next'
import IncomeCalc from '@/components/IncomeCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Income Calculator: Total Annual Income | CALCUFINTOR',
  description:
    'Add salary, side income, rental income, and other income to see total annual, monthly, weekly, and hourly income in one place.',
  alternates: { canonical: 'https://calcufintor.com/calculators/income-calculator' },
  openGraph: {
    title: 'Income Calculator: Total Annual Income | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/income-calculator',
  },
}

const FAQS = [
  {
    question: 'How do I calculate my total annual income?',
    answer:
      'Add every income source for the year: job salary, side hustle or freelance income, rental income, and other income such as dividends. A $60,000 salary plus $12,000 side income totals $72,000 per year, or $6,000 per month.',
  },
  {
    question: 'What counts as income?',
    answer:
      'Wages and salary, self-employment and freelance earnings, rental income, interest and dividends, capital gains, retirement distributions, and benefits such as Social Security. Lenders and tax forms each define income slightly differently.',
  },
  {
    question: 'What is gross income vs net income?',
    answer:
      'Gross income is everything you earn before tax and deductions. Net income, or take home pay, is what remains after federal tax, state tax, Social Security, and Medicare. This calculator shows gross; use our Take Home Pay Calculator for net.',
  },
  {
    question: 'How do I convert annual income to hourly?',
    answer:
      'Divide annual income by 2,080, the standard full-time work year of 40 hours times 52 weeks. A $72,000 total income equals about $35 per hour.',
  },
  {
    question: 'What is a good income in the US?',
    answer:
      'It depends on location and household size. Median household income in the US is roughly $78,000. In high-cost cities that stretches much less than in low-cost areas, which is why cost of living matters as much as the headline number.',
  },
  {
    question: 'How much income do I need to afford a house?',
    answer:
      'A common rule is housing costs under 28% of gross monthly income, and total debts under 36%. On $72,000 a year, that suggests a housing budget around $1,680 per month. Check your ratio with our Debt-to-Income Calculator.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Income Calculator',
  url: 'https://calcufintor.com/calculators/income-calculator',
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
  { sources: '$60K salary only', annual: '$60,000', monthly: '$5,000', hourly: '$29' },
  { sources: '$60K salary + $12K side', annual: '$72,000', monthly: '$6,000', hourly: '$35' },
  { sources: '$80K salary + $18K rental', annual: '$98,000', monthly: '$8,167', hourly: '$47' },
  { sources: '$100K salary + $25K side', annual: '$125,000', monthly: '$10,417', hourly: '$60' },
]

export default function IncomeCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Income Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Income Calculator: Total Annual Income
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Add your salary, side income, rental income, and other income to see your true total annual
          income, plus monthly, biweekly, weekly, and hourly equivalents.
        </p>

        <div className="mb-10">
          <IncomeCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            A $60,000 job salary plus $12,000 of side income totals $72,000 per year. That is $6,000
            per month, $2,769 every two weeks, $1,385 per week, and about $35 per hour on a standard
            2,080-hour work year.
          </p>
          <p>
            Seeing all sources together matters for budgeting, loan applications, and tax planning,
            because each source is taxed and counted differently.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">Income Examples</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Income Sources</th>
                  <th className="text-left px-2 sm:px-4 py-3">Annual</th>
                  <th className="text-left px-2 sm:px-4 py-3">Monthly</th>
                  <th className="text-left px-2 sm:px-4 py-3">Hourly</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.sources}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.annual}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.monthly}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.hourly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">Gross income before tax.</p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">From Gross to Net</h2>
          <p>
            Convert gross income to take home pay with the{' '}
            <a href="/calculators/take-home-pay-calculator" className="text-primary hover:underline">
              Take Home Pay Calculator
            </a>{' '}
            and check housing affordability with the{' '}
            <a href="/calculators/debt-to-income-calculator" className="text-primary hover:underline">
              Debt-to-Income Ratio Calculator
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
              <a href="/calculators/annual-income-calculator" className="text-primary hover:underline">
                Annual Income Calculator
              </a>{' '}
              for hourly wage to annual salary
            </li>
            <li>
              <a href="/calculators/take-home-pay-calculator" className="text-primary hover:underline">
                Take Home Pay Calculator
              </a>{' '}
              for net pay after tax
            </li>
            <li>
              <a href="/calculators/debt-to-income-calculator" className="text-primary hover:underline">
                Debt-to-Income Ratio Calculator
              </a>{' '}
              for loan affordability
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
