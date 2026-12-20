import type { Metadata } from 'next'
import FloridaPaycheckCalc from '@/components/FloridaPaycheckCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Florida Paycheck Calculator 2026 | CALCUFINTOR',
  description:
    'Calculate your 2026 Florida paycheck and take home pay. Florida has no state income tax, so see net pay after federal tax, Social Security, and Medicare.',
  alternates: { canonical: 'https://calcufintor.com/calculators/florida-paycheck-calculator' },
  openGraph: {
    title: 'Florida Paycheck Calculator 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/florida-paycheck-calculator',
  },
}

const FAQS = [
  {
    question: 'Does Florida have state income tax?',
    answer:
      'No. Florida is one of nine states with no state income tax on wages. Your paycheck only has federal income tax, Social Security, and Medicare withheld, plus any benefits you choose.',
  },
  {
    question: 'How much is a $75,000 salary after tax in Florida?',
    answer:
      'For a single filer in 2026, federal tax is about $7,670 and Social Security plus Medicare is $5,738. With no Florida state tax, take home pay is roughly $61,592 per year, or $5,133 per month.',
  },
  {
    question: 'How much more do I keep in Florida than California?',
    answer:
      'On a $75,000 salary, California state tax plus CA SDI takes about $3,565 per year. The same salary nets about $297 more per month in Florida, before housing and insurance cost differences.',
  },
  {
    question: 'What is deducted from a Florida paycheck?',
    answer:
      'Federal income tax, Social Security at 6.2% up to the $184,500 wage cap, and Medicare at 1.45%. There is no state withholding. Pre-tax 401(k) contributions and health premiums reduce taxable pay if you enroll.',
  },
  {
    question: 'Is Florida cheaper than Texas for paychecks?',
    answer:
      'Paycheck deductions are identical, since neither state taxes wages. The difference is living costs: Florida homeowners insurance and property tax are often higher, while Texas property tax is among the highest in the US.',
  },
  {
    question: 'Why is my actual Florida paycheck different?',
    answer:
      'Your federal W-4 settings, pre-tax deductions, and pay frequency change the result. This calculator uses the 2026 standard deduction and no pre-tax deductions, so treat it as a planning estimate.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Florida Paycheck Calculator',
  url: 'https://calcufintor.com/calculators/florida-paycheck-calculator',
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

export default function FloridaPaycheckCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Florida Paycheck Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Florida Paycheck Calculator 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Enter your salary and filing status to see 2026 Florida take home pay per month, biweekly, and
          weekly. Florida has no state income tax, so only federal tax and FICA come out.
        </p>

        <div className="mb-10">
          <FloridaPaycheckCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            A single filer earning $75,000 in Florida pays about $7,670 federal tax and $5,738 Social
            Security and Medicare. With no state income tax, take home pay is $61,592 per year, or
            $5,133 per month, $2,369 biweekly.
          </p>
          <p>
            The same salary in California nets $58,027 after state tax and CA SDI. Florida keeps about
            $3,565 more per year, though insurance and housing costs can eat the difference.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">
            Florida Take Home Pay Examples (Single Filer)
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
            2026 figures with the standard deduction and no pre-tax deductions.
          </p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Compare States</h2>
          <p>
            Texas also has no state income tax; see the{' '}
            <a href="/calculators/texas-paycheck-calculator" className="text-primary hover:underline">
              Texas Paycheck Calculator
            </a>
            . For the high-tax end, compare the{' '}
            <a href="/calculators/california-paycheck-calculator" className="text-primary hover:underline">
              California Paycheck Calculator
            </a>{' '}
            and check Florida city living costs on our city pages before deciding.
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
              for another no-state-tax state
            </li>
            <li>
              <a href="/calculators/california-paycheck-calculator" className="text-primary hover:underline">
                California Paycheck Calculator
              </a>{' '}
              for the high-tax comparison
            </li>
            <li>
              <a href="/calculators/take-home-pay-calculator" className="text-primary hover:underline">
                Take Home Pay Calculator
              </a>{' '}
              for any state tax rate
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
