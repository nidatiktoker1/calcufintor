import type { Metadata } from 'next'
import LotteryTaxCalc from '@/components/LotteryTaxCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Lottery Tax Calculator 2026 | CALCUFINTOR',
  description:
    'Estimate federal and state tax on lottery winnings using 2026 brackets, your other income, and the 24% withholding rule.',
  alternates: { canonical: 'https://calcufintor.com/calculators/lottery-tax-calculator' },
  openGraph: {
    title: 'Lottery Tax Calculator 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/lottery-tax-calculator',
  },
}

const FAQS = [
  {
    question: 'How much tax do you pay on lottery winnings?',
    answer:
      'Winnings are taxed as ordinary income. The lottery withholds 24% federal tax upfront on prizes over $5,000, but your final rate depends on total income and can reach 37% federal, plus state tax where it applies.',
  },
  {
    question: 'How much tax on a $100,000 lottery win?',
    answer:
      'A single filer with $50,000 other income pays about $20,914 extra federal tax on a $100,000 win in 2026, plus state tax. At a 5% state rate that is $25,914 total, keeping $74,086.',
  },
  {
    question: 'Which states do not tax lottery winnings?',
    answer:
      'States with no income tax, like Texas and Florida, take nothing. California also exempts state lottery winnings from state tax. Other states charge roughly 3% to 9%, with New York among the highest.',
  },
  {
    question: 'Is the 24% withholding my final tax?',
    answer:
      'No, it is a prepayment. When you file, winnings are added to your income and taxed at your bracket rates. Big winners usually owe more than was withheld; smaller winners may get some back.',
  },
  {
    question: 'Are small lottery wins taxable?',
    answer:
      'Yes, all winnings are taxable income, even $10. You only receive a W-2G form for prizes of $600 or more (at 300-to-1 odds) or over $5,000, but smaller wins still belong on your return.',
  },
  {
    question: 'Can I deduct gambling losses?',
    answer:
      'You can deduct gambling losses up to the amount of winnings, but only if you itemize deductions. Keep records of tickets and losses to support the claim.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Lottery Tax Calculator',
  url: 'https://calcufintor.com/calculators/lottery-tax-calculator',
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
  { win: '$10,000 win', tax: 'About $2,200 federal at 22% bracket' },
  { win: '$100,000 win', tax: '$20,914 federal (single, $50K other income)' },
  { win: '$1,000,000 win', tax: 'Top 37% rate on most of it' },
]

export default function LotteryTaxCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Lottery Tax Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Lottery Tax Calculator 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Estimate the real federal and state tax on lottery winnings using 2026 brackets and your
          other income, not just the 24% withheld upfront.
        </p>

        <div className="mb-10">
          <LotteryTaxCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            A single filer earning $50,000 who wins $100,000 pays about $20,914 extra federal tax,
            because the win pushes income through the 22% and 24% brackets. Add 5% state tax of
            $5,000 and total tax is $25,914, leaving $74,086. The lottery withholds $24,000 upfront,
            close to but not exactly the final bill.
          </p>
          <p>
            For jackpot lump sum versus annuity math, use our{' '}
            <a href="/calculators/lottery-calculator" className="text-primary hover:underline">
              Lottery Calculator
            </a>
            .
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">Lottery Tax Examples</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Win</th>
                  <th className="text-left px-2 sm:px-4 py-3">Federal Tax</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.win}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.tax}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">Plus state tax where it applies.</p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">After the Win</h2>
          <p>
            See your full tax picture with the{' '}
            <a href="/calculators/tax-calculator" className="text-primary hover:underline">
              Tax Calculator
            </a>{' '}
            and plan the money with the{' '}
            <a href="/calculators/income-calculator" className="text-primary hover:underline">
              Income Calculator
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
              <a href="/calculators/lottery-calculator" className="text-primary hover:underline">
                Lottery Calculator
              </a>{' '}
              for lump sum vs annuity
            </li>
            <li>
              <a href="/calculators/tax-calculator" className="text-primary hover:underline">
                Tax Calculator
              </a>{' '}
              for 2026 federal tax
            </li>
            <li>
              <a href="/calculators/take-home-pay-calculator" className="text-primary hover:underline">
                Take Home Pay Calculator
              </a>{' '}
              for paycheck tax
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
