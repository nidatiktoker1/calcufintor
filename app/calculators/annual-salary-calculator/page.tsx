import type { Metadata } from 'next'
import AnnualSalaryCalc from '@/components/AnnualSalaryCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Annual Salary Calculator: Pay to Yearly | CALCUFINTOR',
  description:
    'Convert hourly, weekly, biweekly, or monthly pay into annual salary, with monthly and hourly equivalents.',
  alternates: { canonical: 'https://calcufintor.com/calculators/annual-salary-calculator' },
  openGraph: {
    title: 'Annual Salary Calculator: Pay to Yearly | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/annual-salary-calculator',
  },
}

const FAQS = [
  {
    question: 'How do I calculate annual salary from biweekly pay?',
    answer:
      'Multiply your biweekly paycheck by 26. A $2,500 biweekly paycheck equals $65,000 a year, about $5,417 per month and $31.25 per hour at 40 hours a week.',
  },
  {
    question: 'How do I calculate annual salary from hourly pay?',
    answer:
      'Multiply hourly wage by hours per week, then by 52. At $25 per hour and 40 hours a week: $25 x 40 x 52 = $52,000 per year. The shortcut is hourly wage times 2,080.',
  },
  {
    question: 'What is $5,000 a month as annual salary?',
    answer:
      '$5,000 monthly equals $60,000 per year, about $2,308 every two weeks and $28.85 per hour at 40 hours a week, before tax.',
  },
  {
    question: 'What is a good annual salary in the US?',
    answer:
      'It depends on city and household size. Median US household income is around $78,000, and a single person in a low-cost area can live well below that, while big cities need more. Check your city with our Living Wage Calculator.',
  },
  {
    question: 'Is annual salary before or after tax?',
    answer:
      'Salary figures are gross, before federal and state tax, Social Security, Medicare, and deductions. Take-home is typically 70% to 85% of gross depending on income and state.',
  },
  {
    question: 'How many work hours are in a year?',
    answer:
      'A full-time year at 40 hours per week is 2,080 hours. With two weeks of unpaid time off it is 2,000 hours, which raises your effective hourly rate.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Annual Salary Calculator',
  url: 'https://calcufintor.com/calculators/annual-salary-calculator',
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
  { pay: '$25 per hour', annual: '$52,000 a year' },
  { pay: '$1,000 per week', annual: '$52,000 a year' },
  { pay: '$2,500 every 2 weeks', annual: '$65,000 a year' },
  { pay: '$5,000 per month', annual: '$60,000 a year' },
]

export default function AnnualSalaryCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Annual Salary Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Annual Salary Calculator
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Convert any pay schedule, hourly, weekly, biweekly, or monthly, into annual salary with
          monthly and hourly equivalents.
        </p>

        <div className="mb-10">
          <AnnualSalaryCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            A $2,500 paycheck every two weeks means 26 paychecks a year, so annual salary is $65,000.
            That is about $5,417 per month, $1,250 per week, and $31.25 per hour at 40 hours a week,
            before tax.
          </p>
          <p>
            Comparing job offers on the same annual basis makes the better offer obvious, whatever
            pay schedule each employer uses.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">Salary Conversion Examples</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Pay</th>
                  <th className="text-left px-2 sm:px-4 py-3">Annual Salary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.pay}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.annual}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">Gross pay before tax, 40 hours per week.</p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">From Salary to Take-Home</h2>
          <p>
            See what you keep with the{' '}
            <a href="/calculators/take-home-pay-calculator" className="text-primary hover:underline">
              Take Home Pay Calculator
            </a>{' '}
            and compare offers by city with the{' '}
            <a href="/calculators/salary-comparison" className="text-primary hover:underline">
              Salary Comparison Calculator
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
              for hourly to annual income
            </li>
            <li>
              <a href="/calculators/take-home-pay-calculator" className="text-primary hover:underline">
                Take Home Pay Calculator
              </a>{' '}
              for net pay
            </li>
            <li>
              <a href="/calculators/income-calculator" className="text-primary hover:underline">
                Income Calculator
              </a>{' '}
              for total income
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
