import type { Metadata } from 'next'
import CreditCardPayoffCalc from '@/components/CreditCardPayoffCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Credit Card Payoff Calculator 2026 | CALCUFINTOR',
  description:
    'See how long it takes to pay off a credit card balance at your APR and monthly payment, plus total interest. Includes the never-payoff warning.',
  alternates: { canonical: 'https://calcufintor.com/calculators/credit-card-payoff-calculator' },
  openGraph: {
    title: 'Credit Card Payoff Calculator 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/credit-card-payoff-calculator',
  },
}

const FAQS = [
  {
    question: 'How long does it take to pay off a $5,000 credit card balance?',
    answer:
      'At 24% APR with a fixed $200 monthly payment and no new charges, a $5,000 balance takes 36 months to clear and costs about $2,001 in interest. Raising the payment to $300 per month cuts that to 21 months and about $1,143 of interest.',
  },
  {
    question: 'How is credit card interest calculated?',
    answer:
      'Most issuers charge interest daily on your average daily balance at APR divided by 365. This calculator estimates monthly interest as balance times APR divided by 12, which lands very close to issuer figures. The key point is that interest is charged on whatever balance remains, so early payments are mostly interest.',
  },
  {
    question: 'Why does paying only the minimum take so long?',
    answer:
      'Minimum payments are usually a small percentage of the balance, often around 1% to 3%, and they shrink as the balance falls. That keeps you in debt for many years and maximizes total interest. A fixed payment that stays the same every month clears the balance far faster.',
  },
  {
    question: 'What happens if my payment is less than the monthly interest?',
    answer:
      'The balance never falls; it can even grow. On a $5,000 balance at 24% APR, monthly interest starts at $100, so any payment of $100 or less makes no progress at all. The calculator warns you when your payment is at or below the monthly interest.',
  },
  {
    question: 'Should I pay off the highest APR card or the smallest balance first?',
    answer:
      'Paying the highest APR first, the avalanche method, costs the least interest overall. Paying the smallest balance first, the snowball method, gives quicker wins that help some people stay motivated. Either works if you keep total payments steady and stop adding new charges.',
  },
  {
    question: 'Does a balance transfer help pay off a card faster?',
    answer:
      'A 0% introductory balance transfer can help if you clear the balance before the promotional period ends and the transfer fee, often 3% to 5%, is smaller than the interest you save. If the balance is still there when the regular APR starts, the remaining debt becomes expensive again.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Credit Card Payoff Calculator',
  url: 'https://calcufintor.com/calculators/credit-card-payoff-calculator',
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
  { balance: '$3,000 at 29.99% APR', payment: '$100 / month', time: '57 months', interest: '$2,612' },
  { balance: '$5,000 at 24% APR', payment: '$200 / month', time: '36 months', interest: '$2,001' },
  { balance: '$5,000 at 24% APR', payment: '$300 / month', time: '21 months', interest: '$1,143' },
  { balance: '$10,000 at 22% APR', payment: '$250 / month', time: '73 months', interest: '$8,189' },
]

export default function CreditCardPayoffCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Credit Card Payoff Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Credit Card Payoff Calculator 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Enter your card balance, APR, and the monthly payment you can commit to. The calculator shows
          how many months until the balance is gone, how much interest you will pay on the way, and
          warns you if the payment is too small to ever clear the debt.
        </p>

        <div className="mb-10">
          <CreditCardPayoffCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            A $5,000 balance at 24% APR starts with $100 of interest in the first month alone. Paying a
            fixed $200 every month clears the card in 36 months, with about $2,001 of interest on top of
            the $5,000 you borrowed. Increase the payment to $300 and the same balance is gone in 21
            months with about $1,143 of interest. That extra $100 per month saves roughly $858 and
            fifteen months of payments.
          </p>
          <p>
            The lesson is that the payment size matters more than most people expect, because every
            extra dollar goes straight to principal once interest is covered, and a smaller balance
            means less interest next month.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">Payoff Examples</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-4 py-3">Balance and APR</th>
                  <th className="text-left px-4 py-3">Monthly Payment</th>
                  <th className="text-left px-4 py-3">Time to Pay Off</th>
                  <th className="text-left px-4 py-3">Total Interest</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3 font-bold text-primary">{row.balance}</td>
                    <td className="px-4 py-3 text-gray-700">{row.payment}</td>
                    <td className="px-4 py-3 text-gray-700">{row.time}</td>
                    <td className="px-4 py-3 text-gray-700">{row.interest}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            All examples assume no new charges and a fixed APR. Adding purchases while paying down a
            balance stretches every timeline in this table.
          </p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">After the Card Is Clear</h2>
          <p>
            Once the balance is gone, the same monthly payment can build savings instead. Our{' '}
            <a href="/calculators/savings-rate" className="text-primary hover:underline">
              Savings Rate Calculator
            </a>{' '}
            shows how redirecting that payment changes your timeline to financial independence, and the{' '}
            <a href="/calculators/roi-calculator" className="text-primary hover:underline">
              ROI Calculator
            </a>{' '}
            compares investing the freed-up cash against the guaranteed return of avoiding card interest.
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
              for life after debt
            </li>
            <li>
              <a href="/calculators/tax-calculator" className="text-primary hover:underline">
                Tax Calculator
              </a>{' '}
              for your 2026 take-home picture
            </li>
            <li>
              <a href="/calculators/roi-calculator" className="text-primary hover:underline">
                ROI Calculator
              </a>{' '}
              for comparing debt payoff against investing
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
