import type { Metadata } from 'next'
import OhioPaycheckCalc from '@/components/OhioPaycheckCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Ohio Paycheck Calculator 2026 | CALCUFINTOR',
  description:
    'Calculate Ohio take home pay for 2026 with the new flat 2.75% state tax, federal tax, Social Security, and Medicare.',
  alternates: { canonical: 'https://calcufintor.com/calculators/ohio-paycheck-calculator' },
  openGraph: {
    title: 'Ohio Paycheck Calculator 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/ohio-paycheck-calculator',
  },
}

const FAQS = [
  {
    question: 'What is the Ohio income tax rate in 2026?',
    answer:
      'Ohio moved to a flat tax in 2026: no state tax on the first $26,050 of taxable income, then $332 plus 2.75% of everything above that, after a personal exemption of $1,900 to $2,400 depending on income.',
  },
  {
    question: 'How much is take home pay on a $75,000 salary in Ohio?',
    answer:
      'About $59,973 per year, or $4,998 per month, for a single filer in 2026: $7,670 federal tax, $5,738 Social Security and Medicare, and $1,619 Ohio state tax. City tax is extra.',
  },
  {
    question: 'Do Ohio cities charge their own income tax?',
    answer:
      'Yes, most Ohio cities levy a municipal income tax, commonly 1.5% to 2.5% (Columbus and Cleveland charge 2.5%, Cincinnati 1.8%), and some school districts add more. This calculator covers state tax only, so subtract your city rate for a full picture.',
  },
  {
    question: 'How does Ohio compare with no-tax states?',
    answer:
      'On $75,000, Ohio state tax is $1,619 a year. The same salary in Texas or Florida keeps that money, while California would take about $2,665 plus disability insurance. Ohio sits in the lower half for state tax.',
  },
  {
    question: 'What is the Ohio personal exemption?',
    answer:
      'Ohio subtracts a personal exemption before tax: $2,400 if income is $40,000 or less, $2,150 up to $80,000, and $1,900 above that. This calculator applies it automatically.',
  },
  {
    question: 'Does Ohio tax retirement income?',
    answer:
      'Ohio taxes most retirement income but offers credits for seniors, including a retirement income credit up to $200 and a senior citizen credit. Social Security benefits are not taxed by Ohio.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Ohio Paycheck Calculator',
  url: 'https://calcufintor.com/calculators/ohio-paycheck-calculator',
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
  { salary: '$50,000', ohio: '$932', net: '$41,423' },
  { salary: '$75,000', ohio: '$1,619', net: '$59,973' },
  { salary: '$100,000', ohio: '$2,313', net: '$76,867' },
]

export default function OhioPaycheckCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Ohio Paycheck Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Ohio Paycheck Calculator 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          See your Ohio take home pay with the new flat 2.75% state tax for 2026, plus federal tax,
          Social Security, and Medicare.
        </p>

        <div className="mb-10">
          <OhioPaycheckCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            A single filer earning $75,000 in Ohio pays $7,670 federal tax and $5,738 in Social
            Security and Medicare. Ohio tax is $1,619: after the $2,150 personal exemption, taxable
            income is $72,850, taxed at $332 plus 2.75% above $26,050. Take home pay is $59,973 a
            year, about $4,998 a month before any city tax.
          </p>
          <p>
            Remember most Ohio cities add their own income tax on top, so Columbus or Cleveland
            workers should budget roughly another 2.5% of pay.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">
            Ohio Paycheck Examples (Single, 2026)
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Salary</th>
                  <th className="text-left px-2 sm:px-4 py-3">Ohio Tax</th>
                  <th className="text-left px-2 sm:px-4 py-3">Take Home / Year</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.salary}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.ohio}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.net}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">State tax only; city and school district taxes extra.</p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Compare States</h2>
          <p>
            See the same salary in the{' '}
            <a href="/calculators/texas-paycheck-calculator" className="text-primary hover:underline">
              Texas Paycheck Calculator
            </a>{' '}
            and{' '}
            <a href="/calculators/california-paycheck-calculator" className="text-primary hover:underline">
              California Paycheck Calculator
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
              for any state
            </li>
            <li>
              <a href="/calculators/texas-paycheck-calculator" className="text-primary hover:underline">
                Texas Paycheck Calculator
              </a>{' '}
              for no state tax
            </li>
            <li>
              <a href="/calculators/florida-paycheck-calculator" className="text-primary hover:underline">
                Florida Paycheck Calculator
              </a>{' '}
              for no state tax
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
