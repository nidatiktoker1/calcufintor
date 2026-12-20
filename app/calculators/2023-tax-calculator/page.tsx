import type { Metadata } from 'next'
import Tax2023Calc from '@/components/Tax2023Calc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: '2023 Tax Calculator | CALCUFINTOR',
  description:
    'Calculate 2023 federal income tax with 2023 brackets and standard deduction. See tax owed, take home pay, and FICA for single, joint, and head of household.',
  alternates: { canonical: 'https://calcufintor.com/calculators/2023-tax-calculator' },
  openGraph: {
    title: '2023 Tax Calculator | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/2023-tax-calculator',
  },
}

const FAQS = [
  {
    question: 'What was the standard deduction in 2023?',
    answer:
      'For tax year 2023 the standard deduction was $13,850 for single filers, $27,700 for married filing jointly, and $20,800 for head of household, per IRS Rev. Proc. 2022-38.',
  },
  {
    question: 'How much tax on a $75,000 salary in 2023?',
    answer:
      'A single filer with $75,000 income in 2023 owed about $8,761 in federal income tax after the $13,850 standard deduction, plus $5,738 in Social Security and Medicare, leaving take home pay of about $60,501.',
  },
  {
    question: 'What were the 2023 federal tax brackets?',
    answer:
      'Seven rates from 10% to 37%. For single filers in 2023, the 12% bracket ran to $44,725 of taxable income, 22% to $95,375, and the top 37% rate started above $578,125.',
  },
  {
    question: 'Can I still file a 2023 tax return?',
    answer:
      'Yes. You can file a late 2023 return, and refunds are generally claimable for three years from the original due date. Late filing penalties apply if you owed tax, so file as soon as possible and consider a tax professional.',
  },
  {
    question: 'What was the Social Security wage cap in 2023?',
    answer:
      'The 2023 Social Security wage base was $160,200. Wages above that were not subject to the 6.2% Social Security tax, though the 1.45% Medicare tax applied to all wages.',
  },
  {
    question: 'How is 2023 tax different from 2026 tax?',
    answer:
      'Brackets and the standard deduction are inflation-adjusted each year. On a $75,000 single salary, federal tax was about $8,761 in 2023 versus about $7,670 in 2026, because the 2026 standard deduction and bracket thresholds are higher.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: '2023 Tax Calculator',
  url: 'https://calcufintor.com/calculators/2023-tax-calculator',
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
  { salary: '$50,000', federal: '$4,118', fica: '$3,825', net: '$42,057', monthly: '$3,505' },
  { salary: '$75,000', federal: '$8,761', fica: '$5,738', net: '$60,501', monthly: '$5,042' },
  { salary: '$100,000', federal: '$14,261', fica: '$7,650', net: '$78,089', monthly: '$6,507' },
]

export default function Tax2023CalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: '2023 Tax Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          2023 Tax Calculator
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Calculate federal income tax for tax year 2023 using the official 2023 brackets and standard
          deduction. Useful for late or amended 2023 returns and for comparing past tax years.
        </p>

        <div className="mb-10">
          <Tax2023Calc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            A single filer earning $75,000 in 2023 had taxable income of $61,150 after the $13,850
            standard deduction. Federal tax was about $8,761, plus $5,738 in Social Security and
            Medicare, leaving take home pay of $60,501, or $5,042 per month before any state tax.
          </p>
          <p>
            By 2026 the same salary owes about $7,670 federal tax, roughly $1,091 less, because
            brackets and the standard deduction rise with inflation each year.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">
            2023 Tax Examples (Single Filer, No State Tax)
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
            2023 figures with the standard deduction and no pre-tax deductions.
          </p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Current Year Taxes</h2>
          <p>
            For this year figures, use our{' '}
            <a href="/calculators/tax-calculator" className="text-primary hover:underline">
              Tax Calculator
            </a>{' '}
            with 2026 brackets, or the{' '}
            <a href="/calculators/take-home-pay-calculator" className="text-primary hover:underline">
              Take Home Pay Calculator
            </a>{' '}
            to include state tax.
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
              for 2026 federal brackets
            </li>
            <li>
              <a href="/calculators/take-home-pay-calculator" className="text-primary hover:underline">
                Take Home Pay Calculator
              </a>{' '}
              for net pay with state tax
            </li>
            <li>
              <a href="/calculators/capital-gains-tax-calculator" className="text-primary hover:underline">
                Capital Gains Tax Calculator
              </a>{' '}
              for investment sale tax
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
