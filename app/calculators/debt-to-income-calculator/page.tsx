import type { Metadata } from 'next'
import DebtToIncomeCalc from '@/components/DebtToIncomeCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Debt-to-Income Ratio Calculator 2026 | CALCUFINTOR',
  description:
    'Calculate your front-end and back-end debt-to-income ratio, compare with the 28/36 rule and lender limits, and see your guideline maximums.',
  alternates: { canonical: 'https://calcufintor.com/calculators/debt-to-income-calculator' },
  openGraph: {
    title: 'Debt-to-Income Ratio Calculator 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/debt-to-income-calculator',
  },
}

const FAQS = [
  {
    question: 'How do I calculate my debt-to-income ratio?',
    answer:
      'Add all monthly debt payments, including housing, car loans, credit card minimums, and student loans, then divide by your gross monthly income and multiply by 100. With $6,000 income, $1,500 housing, and $600 other debts, back-end DTI is $2,100 divided by $6,000, which is 35%.',
  },
  {
    question: 'What is the difference between front-end and back-end DTI?',
    answer:
      'Front-end DTI counts housing costs only: rent or mortgage payment with taxes and insurance. Back-end DTI counts housing plus every other monthly debt payment. Lenders look at both, but the back-end ratio usually decides approval.',
  },
  {
    question: 'What is a good debt-to-income ratio?',
    answer:
      'The classic guideline is 28/36: housing at or below 28% of gross income and total debts at or below 36%. Many mortgage programs allow back-end DTI up to 43%, and some allow higher with strong credit, reserves, or a large down payment.',
  },
  {
    question: 'What counts as debt in DTI?',
    answer:
      'Housing payment, auto loans and leases, credit card minimum payments, student loans, personal loans, child support, and alimony. Utilities, groceries, phone bills, and insurance premiums are not counted, even though they affect your real budget.',
  },
  {
    question: 'How can I lower my DTI ratio?',
    answer:
      'Pay down or pay off a monthly debt, avoid new loans before applying, increase documented income, or choose a smaller housing payment. Paying off a car loan or card entirely removes its whole monthly payment from the ratio, which helps more than small extra payments.',
  },
  {
    question: 'Do lenders use gross or net income for DTI?',
    answer:
      'Gross income, before taxes and deductions. That is why a DTI that looks acceptable to a lender can still feel tight in real life: your take-home pay is smaller than the income in the formula. Check the payment against your actual budget too.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Debt-to-Income Ratio Calculator',
  url: 'https://calcufintor.com/calculators/debt-to-income-calculator',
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
  { income: '$4,000', housing: '$1,100', other: '$300', front: '27.5%', back: '35.0%' },
  { income: '$6,000', housing: '$1,500', other: '$600', front: '25.0%', back: '35.0%' },
  { income: '$8,000', housing: '$2,400', other: '$800', front: '30.0%', back: '40.0%' },
  { income: '$5,000', housing: '$1,800', other: '$700', front: '36.0%', back: '50.0%' },
]

export default function DebtToIncomeCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Debt-to-Income Ratio Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Debt-to-Income Ratio Calculator 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Your debt-to-income ratio, or DTI, is the share of gross monthly income that goes to debt
          payments. Lenders use it to judge mortgage and loan applications. Enter income, housing, and
          other monthly debts to see front-end and back-end DTI against the 28/36 guideline.
        </p>

        <div className="mb-10">
          <DebtToIncomeCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            With gross income of $6,000 per month, a $1,500 housing payment, and $600 of other monthly
            debts, front-end DTI is 25% and back-end DTI is 35%. That sits inside the classic 28/36
            guideline, which would allow up to $1,680 of housing and $2,160 of total debt payments on
            this income.
          </p>
          <p>
            Push housing to $2,400 and other debts to $800 on $8,000 of income and DTI becomes 30%
            front-end and 40% back-end. Many lenders still approve that, but the margin for other
            spending shrinks, which is why DTI is worth checking before you apply, not after.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">DTI Examples</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Monthly Income</th>
                  <th className="text-left px-2 sm:px-4 py-3">Housing</th>
                  <th className="text-left px-2 sm:px-4 py-3">Other Debts</th>
                  <th className="text-left px-2 sm:px-4 py-3">Front-End</th>
                  <th className="text-left px-2 sm:px-4 py-3">Back-End</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.income}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.housing}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.other}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.front}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.back}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            The last row shows how quickly DTI climbs when housing alone takes 36% of income. Reducing
            any single monthly payment improves both ratios at once.
          </p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Lowering Your Ratio</h2>
          <p>
            The fastest lever is removing a whole monthly payment. Our{' '}
            <a href="/calculators/credit-card-payoff-calculator" className="text-primary hover:underline">
              Credit Card Payoff Calculator
            </a>{' '}
            shows how quickly a card balance and its minimum payment can disappear, and the{' '}
            <a href="/calculators/rent-affordability" className="text-primary hover:underline">
              Rent Affordability Calculator
            </a>{' '}
            helps keep the housing side inside the 28% guideline before you sign a lease or mortgage.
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
              for removing a monthly payment
            </li>
            <li>
              <a href="/calculators/rent-affordability" className="text-primary hover:underline">
                Rent Affordability Calculator
              </a>{' '}
              for the housing side of the ratio
            </li>
            <li>
              <a href="/calculators/boat-loan-calculator" className="text-primary hover:underline">
                Boat Loan Calculator
              </a>{' '}
              before adding a new monthly payment
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
