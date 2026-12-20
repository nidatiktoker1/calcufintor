import type { Metadata } from 'next'
import CaliforniaPaycheckCalc from '@/components/CaliforniaPaycheckCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'California Paycheck Calculator 2026 | CALCUFINTOR',
  description:
    'Calculate your 2026 California paycheck and take home pay after federal tax, California state tax, CA SDI, Social Security, and Medicare.',
  alternates: { canonical: 'https://calcufintor.com/calculators/california-paycheck-calculator' },
  openGraph: {
    title: 'California Paycheck Calculator 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/california-paycheck-calculator',
  },
}

const FAQS = [
  {
    question: 'How much is a $75,000 salary after tax in California?',
    answer:
      'For a single filer in 2026, federal tax is about $7,670, Social Security and Medicare $5,738, California state tax about $2,665, and CA SDI $900. Take home pay is roughly $58,027 per year, or $4,836 per month.',
  },
  {
    question: 'What are the California tax brackets for 2026?',
    answer:
      'California has nine rates from 1% to 12.3%. For single filers in 2026 the 9.3% bracket starts at $75,197 of taxable income after the $5,900 standard deduction. There is also a 1% surcharge on taxable income over $1 million.',
  },
  {
    question: 'What is CA SDI on my paycheck?',
    answer:
      'CA SDI is California State Disability Insurance, an employee-paid payroll deduction of 1.2% of wages with no wage cap. On a $75,000 salary it takes $900 per year and funds disability and paid family leave benefits.',
  },
  {
    question: 'How much more tax do I pay in California than Texas?',
    answer:
      'Texas has no state income tax and no SDI. On a $75,000 salary, California state tax plus SDI takes about $3,565 per year, so the same salary nets roughly $297 less per month in California than in Texas.',
  },
  {
    question: 'What is deducted from a California paycheck?',
    answer:
      'Federal income tax, California state income tax, Social Security at 6.2% up to the $184,500 wage cap, Medicare at 1.45%, and CA SDI at 1.2%. Pre-tax 401(k) and health premiums reduce taxable pay if you enroll.',
  },
  {
    question: 'Why is my actual California paycheck different?',
    answer:
      'Your federal W-4 and California DE 4 withholding settings, pre-tax deductions, and local taxes change the result. This calculator uses 2026 standard deductions and no pre-tax deductions, so treat it as a planning estimate.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'California Paycheck Calculator',
  url: 'https://calcufintor.com/calculators/california-paycheck-calculator',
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
  { salary: '$50,000', federal: '$3,820', ca: '$973', net: '$40,782', monthly: '$3,398' },
  { salary: '$75,000', federal: '$7,670', ca: '$2,665', net: '$58,027', monthly: '$4,836' },
  { salary: '$100,000', federal: '$13,170', ca: '$4,911', net: '$73,069', monthly: '$6,089' },
]

export default function CaliforniaPaycheckCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'California Paycheck Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          California Paycheck Calculator 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Enter your salary and filing status to see 2026 California take home pay per month, biweekly,
          and weekly, after federal tax, California state tax, CA SDI, Social Security, and Medicare.
        </p>

        <div className="mb-10">
          <CaliforniaPaycheckCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            A single filer earning $75,000 in California pays about $7,670 federal tax, $5,738 Social
            Security and Medicare, $2,665 California state tax after the $5,900 standard deduction and
            exemption credit, and $900 CA SDI. Take home pay is $58,027 per year, or $4,836 per month.
          </p>
          <p>
            The same salary in Texas, with no state income tax or SDI, nets $61,592. That $3,565 yearly
            gap is the California payroll cost before rent differences.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">
            California Take Home Pay Examples (Single Filer)
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Salary</th>
                  <th className="text-left px-2 sm:px-4 py-3">Federal Tax</th>
                  <th className="text-left px-2 sm:px-4 py-3">CA Tax</th>
                  <th className="text-left px-2 sm:px-4 py-3">Net / Year</th>
                  <th className="text-left px-2 sm:px-4 py-3">Net / Month</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.salary}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.federal}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.ca}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.net}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.monthly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            2026 figures including CA SDI at 1.2%, standard deductions, no pre-tax deductions.
          </p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Compare and Plan</h2>
          <p>
            Comparing a California offer with Texas? See the{' '}
            <a href="/calculators/texas-paycheck-calculator" className="text-primary hover:underline">
              Texas Paycheck Calculator
            </a>{' '}
            for the no-state-tax numbers, then check housing with the{' '}
            <a href="/calculators/rent-affordability" className="text-primary hover:underline">
              Rent Affordability Calculator
            </a>{' '}
            and city living costs on our California city pages.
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
              <a href="/calculators/texas-paycheck-calculator" className="text-primary hover:underline">
                Texas Paycheck Calculator
              </a>{' '}
              for no-state-tax comparison
            </li>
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
          </ul>
        </div>
      </div>
    </>
  )
}
