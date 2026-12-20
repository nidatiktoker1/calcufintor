import type { Metadata } from 'next'
import AnnualIncomeCalc from '@/components/AnnualIncomeCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Annual Income Calculator 2026 | CALCUFINTOR',
  description:
    'Convert hourly wage to annual income: enter pay rate, hours per week, and weeks per year to get yearly, monthly, biweekly, and weekly gross pay.',
  alternates: { canonical: 'https://calcufintor.com/calculators/annual-income-calculator' },
  openGraph: {
    title: 'Annual Income Calculator 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/annual-income-calculator',
  },
}

const FAQS = [
  {
    question: 'How do I calculate annual income from hourly wage?',
    answer:
      'Multiply hourly wage by hours per week, then by weeks per year. At $25 per hour, 40 hours a week, 52 weeks a year, annual income is $25 times 40 times 52, which is $52,000 gross, or $4,333 per month.',
  },
  {
    question: 'What is $20 an hour annually?',
    answer:
      'Full-time at 40 hours per week for 52 weeks, $20 per hour is $41,600 per year gross, $3,467 per month, or $1,600 biweekly. After tax the take home amount depends on your state and filing status.',
  },
  {
    question: 'How many work hours are in a year?',
    answer:
      'A standard full-time year is 2,080 hours: 40 hours per week times 52 weeks. With two weeks of unpaid time off it is 2,000 hours. Paid holidays and vacation usually keep salaried workers at the full 2,080.',
  },
  {
    question: 'Is annual income gross or net?',
    answer:
      'Annual income usually means gross income before taxes and deductions, which is what this calculator shows. Net or take home income is what remains after federal tax, state tax, Social Security, and Medicare.',
  },
  {
    question: 'How do I convert annual salary back to hourly?',
    answer:
      'Divide annual salary by 2,080 for full-time work. A $52,000 salary is $25 per hour, and a $75,000 salary is about $36.06 per hour. Adjust the hours if you work part-time or regular overtime.',
  },
  {
    question: 'Does overtime change annual income?',
    answer:
      'Yes. Hours over 40 in a week are usually paid at 1.5 times the hourly rate for non-exempt workers. Five overtime hours a week at $25 adds about $9,750 per year. Add overtime separately since this calculator uses straight-time hours.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Annual Income Calculator',
  url: 'https://calcufintor.com/calculators/annual-income-calculator',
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
  { hourly: '$15 / hour', weekly: '$600', monthly: '$2,600', annual: '$31,200' },
  { hourly: '$20 / hour', weekly: '$800', monthly: '$3,467', annual: '$41,600' },
  { hourly: '$25 / hour', weekly: '$1,000', monthly: '$4,333', annual: '$52,000' },
  { hourly: '$30 / hour', weekly: '$1,200', monthly: '$5,200', annual: '$62,400' },
]

export default function AnnualIncomeCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Annual Income Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Annual Income Calculator 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Convert an hourly wage into annual income. Enter your pay rate, hours per week, and weeks
          worked per year to see gross yearly, monthly, biweekly, weekly, and daily pay.
        </p>

        <div className="mb-10">
          <AnnualIncomeCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            At $25 per hour working 40 hours a week for 52 weeks, annual income is $52,000 gross. That
            is $4,333 per month, $2,000 biweekly, $1,000 per week, or $200 per day on a five-day week.
          </p>
          <p>
            Part-time schedules scale the same way: $30 per hour at 37.5 hours a week for 52 weeks is
            $58,500 per year. Reduce weeks per year if you take unpaid time off.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">
            Hourly Wage to Annual Income (Full-Time)
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Hourly Wage</th>
                  <th className="text-left px-2 sm:px-4 py-3">Weekly</th>
                  <th className="text-left px-2 sm:px-4 py-3">Monthly</th>
                  <th className="text-left px-2 sm:px-4 py-3">Annual</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.hourly}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.weekly}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.monthly}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.annual}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            Based on 40 hours per week and 52 weeks per year, gross before tax.
          </p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">From Gross to Take Home</h2>
          <p>
            Annual income is the starting point. See what actually lands in your account with the{' '}
            <a href="/calculators/take-home-pay-calculator" className="text-primary hover:underline">
              Take Home Pay Calculator
            </a>
            , compare offers in different cities with the{' '}
            <a href="/calculators/salary-comparison" className="text-primary hover:underline">
              Salary Comparison Calculator
            </a>
            , and check housing against income with the{' '}
            <a href="/calculators/rent-affordability" className="text-primary hover:underline">
              Rent Affordability Calculator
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
              <a href="/calculators/take-home-pay-calculator" className="text-primary hover:underline">
                Take Home Pay Calculator
              </a>{' '}
              for after-tax income
            </li>
            <li>
              <a href="/calculators/hourly-to-salary" className="text-primary hover:underline">
                Hourly to Salary Calculator
              </a>{' '}
              for quick conversions
            </li>
            <li>
              <a href="/calculators/salary-comparison" className="text-primary hover:underline">
                Salary Comparison Calculator
              </a>{' '}
              for city-to-city offers
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
