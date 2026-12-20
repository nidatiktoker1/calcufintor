import type { Metadata } from 'next'
import TexasPaycheckCalc from '@/components/TexasPaycheckCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Texas Paycheck Calculator 2026 | CALCUFINTOR',
  description:
    'Calculate your 2026 Texas paycheck and take home pay per month, biweekly, and weekly. Texas has no state income tax, only federal tax and FICA.',
  alternates: { canonical: 'https://calcufintor.com/calculators/texas-paycheck-calculator' },
  openGraph: {
    title: 'Texas Paycheck Calculator 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/texas-paycheck-calculator',
  },
}

const FAQS = [
  {
    question: 'Does Texas have state income tax on paychecks?',
    answer:
      'No. Texas is one of the states with no personal income tax, so nothing is withheld for state income tax from a Texas paycheck. Only federal income tax, Social Security, and Medicare come out, plus any benefit deductions you choose.',
  },
  {
    question: 'How much is a $75,000 salary after tax in Texas?',
    answer:
      'For a single filer in 2026, federal tax is about $7,670 and Social Security plus Medicare about $5,738, leaving take home pay of roughly $61,592 per year, $5,133 per month, or $2,369 biweekly.',
  },
  {
    question: 'How much more do I keep in Texas than California?',
    answer:
      'On a $75,000 salary, California state tax takes roughly another $3,000 to $4,000 per year depending on deductions, so the same salary nets several hundred dollars more per month in Texas. Property taxes are higher in Texas, which offsets part of the saving for homeowners.',
  },
  {
    question: 'What is deducted from a Texas paycheck?',
    answer:
      'Federal income tax based on 2026 brackets and your filing status, Social Security at 6.2% up to the $184,500 wage cap, and Medicare at 1.45%. Optional pre-tax deductions for 401(k) and health insurance reduce taxable pay if you enroll.',
  },
  {
    question: 'How do I calculate my Texas hourly take home pay?',
    answer:
      'Divide your annual take home pay by 2,080 full-time hours. A $75,000 salary nets about $61,592 in Texas, which is roughly $29.61 per hour after tax, compared with $36.06 per hour gross.',
  },
  {
    question: 'Why is my actual Texas paycheck different?',
    answer:
      'Your W-4 settings, pre-tax retirement and health deductions, and any garnishments change withholding. This calculator uses the 2026 standard deduction and no pre-tax deductions, so use it as a planning estimate for offers and budgets.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Texas Paycheck Calculator',
  url: 'https://calcufintor.com/calculators/texas-paycheck-calculator',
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

export default function TexasPaycheckCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Texas Paycheck Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Texas Paycheck Calculator 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Texas has no state income tax, so a Texas paycheck only loses federal tax, Social Security,
          and Medicare. Enter your salary and filing status to see 2026 take home pay per month,
          biweekly, and weekly.
        </p>

        <div className="mb-10">
          <TexasPaycheckCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            A single filer earning $75,000 in Texas pays about $7,670 in federal income tax after the
            $16,100 standard deduction, plus $5,738 in Social Security and Medicare, and $0 in state
            income tax. Take home pay is $61,592 per year: $5,133 monthly, $2,369 biweekly, or $1,184
            weekly.
          </p>
          <p>
            The same salary in a state with a 5% income tax would net $3,750 less per year. That is the
            Texas advantage on every paycheck, before considering higher property taxes.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">
            Texas Take Home Pay Examples (Single Filer)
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
            2026 figures with the standard deduction, no state income tax, and no pre-tax deductions.
          </p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Compare and Plan</h2>
          <p>
            Comparing a Texas offer with another state? Use the{' '}
            <a href="/calculators/take-home-pay-calculator" className="text-primary hover:underline">
              Take Home Pay Calculator
            </a>{' '}
            with that state tax rate entered, then check housing costs with the{' '}
            <a href="/calculators/rent-affordability" className="text-primary hover:underline">
              Rent Affordability Calculator
            </a>{' '}
            and living costs in Texas cities on our city pages.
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
              for any state tax rate
            </li>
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
          </ul>
        </div>
      </div>
    </>
  )
}
