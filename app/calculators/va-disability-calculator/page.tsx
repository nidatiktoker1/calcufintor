import type { Metadata } from 'next'
import VaDisabilityCalc from '@/components/VaDisabilityCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'VA Disability Calculator 2027 Rates | CALCUFINTOR',
  description:
    'Calculate monthly VA disability compensation by rating and dependents using official VA rates effective December 1, 2026.',
  alternates: { canonical: 'https://calcufintor.com/calculators/va-disability-calculator' },
  openGraph: {
    title: 'VA Disability Calculator 2027 Rates | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/va-disability-calculator',
  },
}

const FAQS = [
  {
    question: 'How much does 100% VA disability pay per month?',
    answer:
      'At the rates effective December 1, 2026, a veteran alone at 100% receives $4,080.37 per month, tax free. With a spouse it is $4,307.87, and with a spouse and one child $4,474.47.',
  },
  {
    question: 'How much is 50% VA disability pay?',
    answer:
      'A veteran alone at 50% receives $1,173.68 per month. With a spouse it rises to $1,286.68, and with a spouse and one child to $1,370.68, plus $56 for each additional child under 18.',
  },
  {
    question: 'Is VA disability pay taxed?',
    answer:
      'No. VA disability compensation is exempt from federal and state income tax, so the full monthly amount is yours to keep.',
  },
  {
    question: 'How are VA ratings combined?',
    answer:
      'VA math is not simple addition. A 50% rating and a 30% rating combine to 65%, which rounds to 70%, because each additional rating applies to the remaining healthy percentage.',
  },
  {
    question: 'Do dependents increase VA pay at 10% or 20%?',
    answer:
      'No. Dependent add-ons start at a 30% rating. At 10% ($186.92) and 20% ($369.50) the rate is the same with or without dependents.',
  },
  {
    question: 'When do VA disability rates increase?',
    answer:
      'Rates rise each December 1 with the Social Security cost-of-living adjustment. The current rates took effect December 1, 2026 after a 3.6% increase, first paid December 31, 2026.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'VA Disability Calculator',
  url: 'https://calcufintor.com/calculators/va-disability-calculator',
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
  { rating: '10% veteran alone', pay: '$186.92 / month' },
  { rating: '30% with spouse', pay: '$640.36 / month' },
  { rating: '50% veteran alone', pay: '$1,173.68 / month' },
  { rating: '70% with spouse and 1 child', pay: '$2,148.55 / month' },
  { rating: '100% veteran alone', pay: '$4,080.37 / month' },
  { rating: '100% with spouse and 1 child', pay: '$4,474.47 / month' },
]

export default function VaDisabilityCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'VA Disability Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          VA Disability Calculator 2027 Rates
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Find your monthly VA disability compensation by rating and dependents, using official VA
          rates effective December 1, 2026. All amounts are tax free.
        </p>

        <div className="mb-10">
          <VaDisabilityCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            A veteran with a 70% rating, a spouse, and one child receives $2,148.55 per month. Each
            additional child under 18 adds $79, so with three children the payment becomes
            $2,306.55 per month, or $27,678.60 per year, all tax free.
          </p>
          <p>
            At 100%, a veteran alone receives $4,080.37 monthly, which is $48,964.44 per year before
            any Special Monthly Compensation.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">2027 VA Disability Pay Examples</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Rating and Family</th>
                  <th className="text-left px-2 sm:px-4 py-3">Monthly Pay</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.rating}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.pay}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            Source: VA.gov compensation rate tables, effective December 1, 2026.
          </p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Plan Around Your Benefits</h2>
          <p>
            Add benefits to your budget with the{' '}
            <a href="/calculators/income-calculator" className="text-primary hover:underline">
              Income Calculator
            </a>{' '}
            and check housing affordability with the{' '}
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
              <a href="/calculators/income-calculator" className="text-primary hover:underline">
                Income Calculator
              </a>{' '}
              for total monthly income
            </li>
            <li>
              <a href="/calculators/take-home-pay-calculator" className="text-primary hover:underline">
                Take Home Pay Calculator
              </a>{' '}
              for paycheck net pay
            </li>
            <li>
              <a href="/calculators/debt-to-income-calculator" className="text-primary hover:underline">
                Debt-to-Income Calculator
              </a>{' '}
              for loan readiness
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
