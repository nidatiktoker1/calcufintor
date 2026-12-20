import type { Metadata } from 'next'
import DiscountCalc from '@/components/DiscountCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Discount Calculator: Percent Off 2026 | CALCUFINTOR',
  description:
    'Calculate percent off any price: enter original price and discount to get sale price, amount saved, and final price with sales tax.',
  alternates: { canonical: 'https://calcufintor.com/calculators/discount-calculator' },
  openGraph: {
    title: 'Discount Calculator: Percent Off 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/discount-calculator',
  },
}

const FAQS = [
  {
    question: 'How do I calculate percent off a price?',
    answer:
      'Multiply the original price by the discount percent to get the amount saved, then subtract. On a $100 item at 25% off, you save $25 and pay $75. The shortcut is price times (1 minus discount), so $100 times 0.75 equals $75.',
  },
  {
    question: 'What is 30% off $80?',
    answer:
      '30% of $80 is $24, so the sale price is $56. Enter 80 and 30 in the calculator to see it instantly, and add your local sales tax rate to get the final checkout price.',
  },
  {
    question: 'How do stacked discounts work?',
    answer:
      'They multiply, not add. An item at 20% off with an extra 10% off at checkout costs 0.80 times 0.90, which is 0.72 of the original price, a 28% total discount, not 30%. On $100 you pay $72, not $70.',
  },
  {
    question: 'Is sales tax charged before or after the discount?',
    answer:
      'In most US states, sales tax applies to the discounted price you actually pay. A $100 item at 25% off with 8% tax costs $75 plus $6 tax, which is $81 total. A few states tax manufacturer coupons differently.',
  },
  {
    question: 'How do I find the original price from a sale price?',
    answer:
      'Divide the sale price by (1 minus the discount). If you paid $75 after 25% off, the original was $75 divided by 0.75, which is $100. This reverse check shows whether a sale is as good as advertised.',
  },
  {
    question: 'What percent off is buy one get one free?',
    answer:
      'If both items cost the same, buy one get one free is 50% off the pair. Buy one get one half off is 25% off the pair. The effective discount drops when the free or discounted item is the cheaper one.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Discount Calculator',
  url: 'https://calcufintor.com/calculators/discount-calculator',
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
  { price: '$50', off: '10% off', save: '$5', sale: '$45' },
  { price: '$80', off: '30% off', save: '$24', sale: '$56' },
  { price: '$100', off: '25% off', save: '$25', sale: '$75' },
  { price: '$200', off: '40% off', save: '$80', sale: '$120' },
]

export default function DiscountCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Discount Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Discount Calculator: Percent Off
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Enter the original price and discount percent to see the sale price and how much you save.
          Add your sales tax rate to get the final checkout price.
        </p>

        <div className="mb-10">
          <DiscountCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            A $100 item at 25% off saves you $25, so the sale price is $75. With 8% sales tax on the
            discounted price, the final total is $81. The quick mental shortcut: 10% of the price is
            easy to find, then scale it. 25% is two and a half times 10%.
          </p>
          <p>
            Watch stacked offers: 20% off plus an extra 10% off sounds like 30%, but it is really 28%
            off, because the second discount applies to the already reduced price.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">Percent Off Examples</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Original Price</th>
                  <th className="text-left px-2 sm:px-4 py-3">Discount</th>
                  <th className="text-left px-2 sm:px-4 py-3">You Save</th>
                  <th className="text-left px-2 sm:px-4 py-3">Sale Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.price}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.off}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.save}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.sale}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">Before sales tax. Add tax in the calculator above.</p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Spend the Savings Well</h2>
          <p>
            A discount only saves money if you needed the item. Put real savings to work with the{' '}
            <a href="/calculators/savings-rate" className="text-primary hover:underline">
              Savings Rate Calculator
            </a>{' '}
            or clear expensive debt faster using the{' '}
            <a href="/calculators/credit-card-payoff-calculator" className="text-primary hover:underline">
              Credit Card Payoff Calculator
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
              <a href="/calculators/savings-rate" className="text-primary hover:underline">
                Savings Rate Calculator
              </a>{' '}
              for keeping what you save
            </li>
            <li>
              <a href="/calculators/credit-card-payoff-calculator" className="text-primary hover:underline">
                Credit Card Payoff Calculator
              </a>{' '}
              for clearing card debt
            </li>
            <li>
              <a href="/calculators/roi-calculator" className="text-primary hover:underline">
                ROI Calculator
              </a>{' '}
              for returns on money spent
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
