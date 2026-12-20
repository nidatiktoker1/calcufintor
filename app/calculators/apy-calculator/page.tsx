import type { Metadata } from 'next'
import ApyCalc from '@/components/ApyCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'APY Calculator 2026 | CALCUFINTOR',
  description:
    'Convert any interest rate and compounding frequency into APY, and see interest earned and ending balance on your deposit over time.',
  alternates: { canonical: 'https://calcufintor.com/calculators/apy-calculator' },
  openGraph: {
    title: 'APY Calculator 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/apy-calculator',
  },
}

const FAQS = [
  {
    question: 'What is APY?',
    answer:
      'APY, annual percentage yield, is the real yearly return on a deposit after compounding. A 4.5% interest rate compounded monthly produces an APY of 4.59%, because each month interest is added to the balance and then earns interest itself.',
  },
  {
    question: 'How do I calculate APY?',
    answer:
      'Use the formula APY equals (1 + r/n) to the power n, minus 1, where r is the annual interest rate as a decimal and n is how many times per year interest compounds. For 4.5% compounded monthly: (1 + 0.045/12)^12 - 1 = 4.59%.',
  },
  {
    question: 'What is the difference between APR and APY?',
    answer:
      'APR is the simple annual rate without compounding; APY includes compounding. Savings products advertise APY because it is higher, while loans advertise APR. When comparing savings accounts, compare APY to APY so compounding is counted the same way.',
  },
  {
    question: 'Does daily compounding pay much more than monthly?',
    answer:
      'Only slightly. At 4.5%, monthly compounding gives 4.59% APY and daily compounding gives 4.60%. The interest rate itself matters far more than the compounding frequency, so a higher rate with monthly compounding beats a lower rate with daily compounding.',
  },
  {
    question: 'How much interest does $10,000 earn at 4.59% APY?',
    answer:
      'In one year, about $459, for an ending balance of $10,459. Left for five years at the same APY, $10,000 grows to about $12,518, because each year interest is earned on a larger balance.',
  },
  {
    question: 'Is APY guaranteed for the whole year?',
    answer:
      'For a certificate of deposit, the rate is usually fixed for the term. For savings and money market accounts, the APY is variable and the bank can change it at any time, so the advertised APY is what you earn only while that rate stays in place.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'APY Calculator',
  url: 'https://calcufintor.com/calculators/apy-calculator',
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
  { rate: '3.00%', frequency: 'Monthly', apy: '3.04%' },
  { rate: '4.50%', frequency: 'Annually', apy: '4.50%' },
  { rate: '4.50%', frequency: 'Quarterly', apy: '4.58%' },
  { rate: '4.50%', frequency: 'Monthly', apy: '4.59%' },
  { rate: '4.50%', frequency: 'Daily', apy: '4.60%' },
  { rate: '5.00%', frequency: 'Monthly', apy: '5.12%' },
]

export default function ApyCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'APY Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          APY Calculator 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          APY is the true yearly return on a savings account, certificate of deposit, or money market
          account after compounding. Enter the interest rate and compounding frequency to get the APY,
          then add a deposit and years to see interest earned and your ending balance.
        </p>

        <div className="mb-10">
          <ApyCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            A savings account paying 4.5% interest compounded monthly does not return exactly 4.5% in a
            year. Each month, interest is added to your balance, and the next month that interest earns
            interest too. The APY works out to 4.59%, so $10,000 earns about $459 in the first year and
            grows to roughly $12,518 after five years if the rate holds.
          </p>
          <p>
            This is why banks advertise APY for deposits: it is the honest, comparable number. Two
            accounts with the same interest rate but different compounding frequencies have different
            APYs, and the higher APY always pays more on the same deposit.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">Rate vs APY Examples</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-4 py-3">Interest Rate</th>
                  <th className="text-left px-4 py-3">Compounding</th>
                  <th className="text-left px-4 py-3">APY</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3 font-bold text-primary">{row.rate}</td>
                    <td className="px-4 py-3 text-gray-700">{row.frequency}</td>
                    <td className="px-4 py-3 text-gray-700">{row.apy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            Notice how small the compounding effect is: at 4.5%, moving from annual to daily compounding
            adds only 0.10 percentage points. Chasing a higher rate matters more than chasing frequency.
          </p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">APY and Your Savings Plan</h2>
          <p>
            A high APY helps, but how much you save matters more. Our{' '}
            <a href="/calculators/savings-rate" className="text-primary hover:underline">
              Savings Rate Calculator
            </a>{' '}
            shows how your savings percentage drives your timeline, and the{' '}
            <a href="/calculators/dividend-calculator" className="text-primary hover:underline">
              Dividend Calculator
            </a>{' '}
            compares deposit interest against income from shares. If you carry card debt, paying it off
            with the{' '}
            <a href="/calculators/credit-card-payoff-calculator" className="text-primary hover:underline">
              Credit Card Payoff Calculator
            </a>{' '}
            beats any savings APY, since card APRs are many times higher.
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
              <a href="/calculators/savings-rate" className="text-primary hover:underline">
                Savings Rate Calculator
              </a>{' '}
              for your path to financial independence
            </li>
            <li>
              <a href="/calculators/dividend-calculator" className="text-primary hover:underline">
                Dividend Calculator
              </a>{' '}
              for income from shares
            </li>
            <li>
              <a href="/calculators/roi-calculator" className="text-primary hover:underline">
                ROI Calculator
              </a>{' '}
              for total and annualized return
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
