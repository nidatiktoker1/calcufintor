import type { Metadata } from 'next'
import TakeHomePayCalc from '@/components/TakeHomePayCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Take Home Pay Calculator 2026 | CALCUFINTOR',
  description:
    'Calculate your 2026 take home pay and net pay per month, biweekly, and weekly after federal tax, Social Security, Medicare, and state tax.',
  alternates: { canonical: 'https://calcufintor.com/calculators/take-home-pay-calculator' },
  openGraph: {
    title: 'Take Home Pay Calculator 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/take-home-pay-calculator',
  },
}

const FAQS = [
  {
    question: 'How much is take home pay on a $75,000 salary?',
    answer:
      'For a single filer in 2026 with no state income tax, federal tax is about $7,670 and Social Security plus Medicare about $5,738, leaving net pay of roughly $61,592 per year, $5,133 per month, or $2,369 biweekly.',
  },
  {
    question: 'What is the difference between take home pay and net pay?',
    answer:
      'They mean the same thing: what lands in your bank account after taxes and payroll deductions. Gross pay is your salary before anything is taken out. Net pay, or take home pay, is gross pay minus federal tax, state tax, Social Security, Medicare, and any benefit deductions.',
  },
  {
    question: 'What taxes come out of my paycheck?',
    answer:
      'Federal income tax based on 2026 brackets and your filing status, Social Security at 6.2% up to the $184,500 wage cap, Medicare at 1.45%, and state income tax where it applies. Some cities add a local tax too. Pre-tax 401(k) and health premiums reduce taxable pay further.',
  },
  {
    question: 'Which states have no income tax on wages?',
    answer:
      'Texas, Florida, Washington, Nevada, Wyoming, South Dakota, Alaska, Tennessee, and New Hampshire do not tax wage income. In those states, set the state tax rate to 0 in this calculator and your take home pay will be higher than in high-tax states like California or New York.',
  },
  {
    question: 'How do I convert annual salary to hourly pay?',
    answer:
      'Divide annual salary by 2,080, the standard full-time hours in a year (40 hours times 52 weeks). A $75,000 salary is about $36.06 per hour gross. Our Hourly to Salary Calculator does the conversion both ways.',
  },
  {
    question: 'Why is my actual paycheck different from this estimate?',
    answer:
      'Your W-4 withholding settings, pre-tax deductions for retirement and health insurance, local taxes, and garnishments all change the result. This calculator uses the standard deduction and no pre-tax deductions, so treat it as a close estimate for planning and job comparisons.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Take Home Pay Calculator',
  url: 'https://calcufintor.com/calculators/take-home-pay-calculator',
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
  { salary: '$50,000', federal: '$3,820', fica: '$3,825', net: '$42,355', monthly: '$3,530' },
  { salary: '$75,000', federal: '$7,670', fica: '$5,738', net: '$61,592', monthly: '$5,133' },
  { salary: '$100,000', federal: '$13,170', fica: '$7,650', net: '$79,180', monthly: '$6,598' },
]

export default function TakeHomePayCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Take Home Pay Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Take Home Pay Calculator 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Enter your annual salary, filing status, and state tax rate to see your net pay per month,
          biweekly, and weekly for 2026, with federal tax, Social Security, and Medicare broken out.
          Use it to compare job offers and plan a budget on real take home numbers.
        </p>

        <div className="mb-10">
          <TakeHomePayCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            A single filer earning $75,000 in 2026 pays about $7,670 in federal income tax after the
            $16,100 standard deduction, plus $5,738 in Social Security and Medicare. With no state
            income tax, take home pay is $61,592 per year: $5,133 monthly, $2,369 biweekly, or $1,184
            weekly. Add a 5% state tax and net pay falls by another $3,750 per year.
          </p>
          <p>
            That gap between gross and net is why salary comparisons should always be done on take home
            pay, especially when a job move crosses state lines.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">
            Take Home Pay Examples (Single, No State Tax)
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Salary</th>
                  <th className="text-left px-2 sm:px-4 py-3">Federal Tax</th>
                  <th className="text-left px-2 sm:px-4 py-3">FICA</th>
                  <th className="text-left px-2 sm:px-4 py-3">Net / Year</th>
                  <th className="text-left px-2 sm:px-4 py-3">Net / Month</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.salary}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.federal}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.fica}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.net}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.monthly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            2026 figures with the standard deduction and no pre-tax deductions. Your state tax and
            benefit deductions will lower these numbers.
          </p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Plan Around Your Net Pay</h2>
          <p>
            Once you know your monthly take home, check housing against it with the{' '}
            <a href="/calculators/rent-affordability" className="text-primary hover:underline">
              Rent Affordability Calculator
            </a>{' '}
            and your debt load with the{' '}
            <a href="/calculators/debt-to-income-calculator" className="text-primary hover:underline">
              Debt-to-Income Ratio Calculator
            </a>
            . For the full federal tax picture, including marginal brackets, use our{' '}
            <a href="/calculators/tax-calculator" className="text-primary hover:underline">
              Tax Calculator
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
              for 2026 federal brackets in detail
            </li>
            <li>
              <a href="/calculators/hourly-to-salary" className="text-primary hover:underline">
                Hourly to Salary Calculator
              </a>{' '}
              for wage conversions
            </li>
            <li>
              <a href="/calculators/rent-affordability" className="text-primary hover:underline">
                Rent Affordability Calculator
              </a>{' '}
              for budgeting on net pay
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
