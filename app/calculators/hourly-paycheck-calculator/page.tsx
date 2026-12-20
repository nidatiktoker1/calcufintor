import type { Metadata } from 'next'
import HourlyPaycheckCalc from '@/components/HourlyPaycheckCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Hourly Paycheck Calculator with Overtime | CALCUFINTOR',
  description:
    'Calculate weekly, biweekly, and annual paycheck from hourly wage and overtime hours, with estimated take-home pay after federal tax.',
  alternates: { canonical: 'https://calcufintor.com/calculators/hourly-paycheck-calculator' },
  openGraph: {
    title: 'Hourly Paycheck Calculator with Overtime | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/hourly-paycheck-calculator',
  },
}

const FAQS = [
  {
    question: 'How do I calculate my hourly paycheck?',
    answer:
      'Multiply hourly wage by regular hours, add overtime hours at 1.5 times the wage. At $25 per hour, 40 regular hours plus 5 overtime hours pays $1,000 + $187.50 = $1,188 gross per week.',
  },
  {
    question: 'How is overtime pay calculated?',
    answer:
      'Federal law requires time and a half, 1.5 times your regular rate, for hours over 40 in a week for most hourly workers. Some states like California also require daily overtime after 8 hours.',
  },
  {
    question: 'What is $25 an hour weekly after tax?',
    answer:
      'At 40 hours with no overtime, $25 an hour is $1,000 gross weekly and about $850 after federal tax and FICA for a single filer in 2026, before state tax. With 5 overtime hours it rises to about $996 net.',
  },
  {
    question: 'How much is $20 an hour per year?',
    answer:
      'At 40 hours a week for 52 weeks, $20 an hour equals $41,600 gross per year. Regular overtime pushes it higher: 5 overtime hours weekly adds about $7,800 a year.',
  },
  {
    question: 'Why is my actual paycheck lower than this estimate?',
    answer:
      'State tax, health insurance premiums, 401(k) contributions, and other deductions come out before you are paid. This calculator estimates federal tax and FICA only.',
  },
  {
    question: 'How many paychecks do I get per year?',
    answer:
      'Weekly pay means 52 paychecks, biweekly means 26, semi-monthly means 24, and monthly means 12. Biweekly workers get two months a year with three paychecks.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Hourly Paycheck Calculator',
  url: 'https://calcufintor.com/calculators/hourly-paycheck-calculator',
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
  { wage: '$15/hr, 40 hrs', weekly: '$600 gross' },
  { wage: '$20/hr, 40 hrs', weekly: '$800 gross' },
  { wage: '$25/hr, 40 + 5 overtime', weekly: '$1,188 gross' },
  { wage: '$30/hr, 40 hrs', weekly: '$1,200 gross' },
]

export default function HourlyPaycheckCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Hourly Paycheck Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Hourly Paycheck Calculator with Overtime
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Turn hourly wage and hours into weekly, biweekly, and annual pay, including overtime at
          time and a half and estimated take-home after federal tax.
        </p>

        <div className="mb-10">
          <HourlyPaycheckCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            At $25 per hour with 40 regular hours and 5 overtime hours, weekly gross pay is $1,188.
            Over a year that is $61,750 gross, and about $51,796 after 2026 federal tax and FICA for
            a single filer, roughly $996 per week in hand before state tax.
          </p>
          <p>
            Without overtime the same wage pays $1,000 weekly and $52,000 a year, so 5 overtime
            hours weekly add $9,750 gross per year.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">Hourly Pay Examples</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Wage and Hours</th>
                  <th className="text-left px-2 sm:px-4 py-3">Weekly Pay</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.wage}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.weekly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">Gross pay before tax.</p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">More Pay Tools</h2>
          <p>
            Convert to salary with the{' '}
            <a href="/calculators/annual-income-calculator" className="text-primary hover:underline">
              Annual Income Calculator
            </a>{' '}
            and see full deductions with the{' '}
            <a href="/calculators/take-home-pay-calculator" className="text-primary hover:underline">
              Take Home Pay Calculator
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
              for hourly to annual
            </li>
            <li>
              <a href="/calculators/take-home-pay-calculator" className="text-primary hover:underline">
                Take Home Pay Calculator
              </a>{' '}
              for net salary
            </li>
            <li>
              <a href="/calculators/hourly-to-salary" className="text-primary hover:underline">
                Hourly to Salary Calculator
              </a>{' '}
              for salary conversion
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
