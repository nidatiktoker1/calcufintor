import type { Metadata } from 'next'
import BoatLoanCalc from '@/components/BoatLoanCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Boat Loan Calculator 2026 | CALCUFINTOR',
  description:
    'Calculate your monthly boat loan payment from price, down payment, APR, and term. See total interest and the all-in cost of financing a boat.',
  alternates: { canonical: 'https://calcufintor.com/calculators/boat-loan-calculator' },
  openGraph: {
    title: 'Boat Loan Calculator 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/boat-loan-calculator',
  },
}

const FAQS = [
  {
    question: 'How much is the monthly payment on a $60,000 boat?',
    answer:
      'With $10,000 down, you finance $50,000. At 8.5% APR over 10 years the payment is about $620 per month, with roughly $24,391 of interest over the life of the loan. Stretching to 15 years drops the payment to about $492 but raises total interest to about $38,627.',
  },
  {
    question: 'How long can a boat loan term be?',
    answer:
      'Boat loans commonly run from 5 to 20 years, with longer terms reserved for larger, newer boats and strong credit. Longer terms lower the monthly payment but add a lot of interest, and boats depreciate, so a very long loan can leave you owing more than the boat is worth.',
  },
  {
    question: 'How much down payment do I need for a boat loan?',
    answer:
      'Many lenders ask for 10% to 20% down, especially on used boats or larger loans. A bigger down payment lowers the amount financed, can improve your rate, and protects you against owing more than the boat value as it depreciates.',
  },
  {
    question: 'What credit score do I need for a boat loan?',
    answer:
      'Requirements vary by lender, but scores in the high 600s and above generally qualify, and the best rates usually go to scores above 720. Below that, expect higher rates, a larger down payment requirement, or a shorter maximum term.',
  },
  {
    question: 'What other costs come with owning a boat?',
    answer:
      'Beyond the loan, budget for insurance, registration, marina or storage fees, fuel, maintenance, winterization, and repairs. A common planning rule is that annual ownership costs beyond the payment can reach around 10% of the boat value, though small trailer boats cost far less.',
  },
  {
    question: 'Is boat loan interest tax deductible?',
    answer:
      'Interest on a boat loan can be deductible as mortgage interest if the boat qualifies as a second home, generally meaning it has sleeping, cooking, and toilet facilities, and you itemize deductions. Rules and limits apply, so confirm your situation with a tax professional.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Boat Loan Calculator',
  url: 'https://calcufintor.com/calculators/boat-loan-calculator',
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
  { boat: '$25,000 boat, $0 down', terms: '10% APR, 5 years', monthly: '$531', interest: '$6,871' },
  { boat: '$30,000 boat, $3,000 down', terms: '9.5% APR, 7 years', monthly: '$441', interest: '$10,068' },
  { boat: '$60,000 boat, $10,000 down', terms: '8.5% APR, 10 years', monthly: '$620', interest: '$24,391' },
  { boat: '$60,000 boat, $10,000 down', terms: '8.5% APR, 15 years', monthly: '$492', interest: '$38,627' },
  { boat: '$100,000 boat, $20,000 down', terms: '7.5% APR, 15 years', monthly: '$742', interest: '$53,490' },
]

export default function BoatLoanCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Boat Loan Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Boat Loan Calculator 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Enter the boat price, your down payment, the APR, and the loan term to see the monthly
          payment, total interest, and the all-in cost of the boat including your down payment.
          Comparing terms side by side shows exactly what a lower monthly payment costs over time.
        </p>

        <div className="mb-10">
          <BoatLoanCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            A $60,000 boat with $10,000 down means financing $50,000. At 8.5% APR over 10 years, the
            payment is about $620 per month and total interest is about $24,391, so the boat costs
            roughly $84,391 all in. Stretch the same loan to 15 years and the payment falls to about
            $492, but interest climbs to about $38,627. The lower payment costs you around $14,236
            extra.
          </p>
          <p>
            That tradeoff is the main decision in boat financing. Boats lose value with age, so keeping
            the term as short as your budget allows also keeps your loan balance ahead of depreciation.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">Boat Loan Payment Examples</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-4 py-3">Boat and Down Payment</th>
                  <th className="text-left px-4 py-3">Rate and Term</th>
                  <th className="text-left px-4 py-3">Monthly Payment</th>
                  <th className="text-left px-4 py-3">Total Interest</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3 font-bold text-primary">{row.boat}</td>
                    <td className="px-4 py-3 text-gray-700">{row.terms}</td>
                    <td className="px-4 py-3 text-gray-700">{row.monthly}</td>
                    <td className="px-4 py-3 text-gray-700">{row.interest}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            Examples exclude taxes, registration, insurance, and fees. Rates shown are illustrations,
            not quotes; your rate depends on credit and the boat.
          </p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Before You Finance</h2>
          <p>
            Check what the payment does to your overall budget against your housing costs with the{' '}
            <a href="/calculators/rent-affordability" className="text-primary hover:underline">
              Rent Affordability Calculator
            </a>
            , and if you carry card balances, clear those first with the{' '}
            <a href="/calculators/credit-card-payoff-calculator" className="text-primary hover:underline">
              Credit Card Payoff Calculator
            </a>
            , since card APRs are far higher than boat loan rates. Saving a larger down payment first is
            usually cheaper than borrowing it.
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
              <a href="/calculators/credit-card-payoff-calculator" className="text-primary hover:underline">
                Credit Card Payoff Calculator
              </a>{' '}
              for clearing expensive debt first
            </li>
            <li>
              <a href="/calculators/roi-calculator" className="text-primary hover:underline">
                ROI Calculator
              </a>{' '}
              for comparing financing against investing cash
            </li>
            <li>
              <a href="/calculators/rent-affordability" className="text-primary hover:underline">
                Rent Affordability Calculator
              </a>{' '}
              for fitting payments into your budget
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
