import type { Metadata } from 'next'
import LotteryCalc from '@/components/LotteryCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Lottery Calculator: Payout After Tax | CALCUFINTOR',
  description:
    'Calculate lottery lump sum vs annuity payout after federal withholding and state tax. See what a jackpot really pays after tax.',
  alternates: { canonical: 'https://calcufintor.com/calculators/lottery-calculator' },
  openGraph: {
    title: 'Lottery Calculator: Payout After Tax | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/lottery-calculator',
  },
}

const FAQS = [
  {
    question: 'How much do you get from a $100 million lottery jackpot?',
    answer:
      'The lump sum is typically about 47% of the advertised jackpot, roughly $47 million. After 24% federal withholding of $11.28 million, you keep about $35.72 million before state tax, and more federal tax may be due at filing.',
  },
  {
    question: 'Lump sum or annuity: which is better?',
    answer:
      'The annuity pays the full jackpot over 30 annual payments, about $3.33 million a year on a $100 million jackpot. The lump sum is smaller but you can invest it yourself. Most winners take the lump sum; the right choice depends on discipline and tax planning.',
  },
  {
    question: 'How much tax is taken from lottery winnings?',
    answer:
      'Federal withholding is 24% on winnings over $5,000. Lottery winnings are ordinary income, so the final federal rate can reach 37% on large jackpots. State tax varies: some states take 0%, others over 8%. California does not tax lottery winnings.',
  },
  {
    question: 'Why is the lump sum less than the jackpot?',
    answer:
      'The advertised jackpot is the total of 30 yearly payments including investment growth. The lump sum is the cash value the lottery actually holds today, usually 45 to 50% of the advertised figure.',
  },
  {
    question: 'What are the odds of winning Powerball or Mega Millions?',
    answer:
      'About 1 in 292 million for Powerball and 1 in 290 million for Mega Millions. This calculator is for planning and curiosity; the expected value of a ticket is far below its price.',
  },
  {
    question: 'What should a lottery winner do first?',
    answer:
      'Sign the ticket, keep it safe, and talk to a tax attorney and financial advisor before claiming. Winners who claim anonymously where allowed and plan taxes first keep far more of the prize.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Lottery Calculator',
  url: 'https://calcufintor.com/calculators/lottery-calculator',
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
  { jackpot: '$10 million', lump: '$4.7M', afterTax: '$3.57M', annuity: '$253K / yr' },
  { jackpot: '$100 million', lump: '$47M', afterTax: '$35.72M', annuity: '$2.53M / yr' },
  { jackpot: '$500 million', lump: '$235M', afterTax: '$178.6M', annuity: '$12.67M / yr' },
  { jackpot: '$1 billion', lump: '$470M', afterTax: '$357.2M', annuity: '$25.33M / yr' },
]

export default function LotteryCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Lottery Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Lottery Calculator: Payout After Tax
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Enter a jackpot to compare the lump sum and 30-year annuity after 24% federal withholding and
          your state tax rate. The advertised jackpot is never what lands in your bank account.
        </p>

        <div className="mb-10">
          <LotteryCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            A $100 million jackpot has a lump sum of about $47 million at the typical 47% cash value.
            Federal withholding at 24% takes $11.28 million, leaving $35.72 million before state tax.
            The annuity option pays about $3.33 million a year for 30 years, roughly $2.53 million a
            year after federal withholding.
          </p>
          <p>
            Remember the final federal tax bill can be higher than the 24% withheld, because winnings
            are taxed as ordinary income up to the 37% top rate.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">
            Jackpot Payout Examples (No State Tax)
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Jackpot</th>
                  <th className="text-left px-2 sm:px-4 py-3">Lump Sum</th>
                  <th className="text-left px-2 sm:px-4 py-3">After Federal Tax</th>
                  <th className="text-left px-2 sm:px-4 py-3">Annuity Net</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.jackpot}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.lump}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.afterTax}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.annuity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            Assumes lump sum at 47% of jackpot and 24% federal withholding only.
          </p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">If You Win</h2>
          <p>
            A lump sum invested well can outgrow the annuity. Model growth with the{' '}
            <a href="/calculators/tvm-calculator" className="text-primary hover:underline">
              TVM Calculator
            </a>{' '}
            and compare returns with the{' '}
            <a href="/calculators/roi-calculator" className="text-primary hover:underline">
              ROI Calculator
            </a>
            . For the tax side in detail, see our lottery tax guidance in the FAQs above.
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
              <a href="/calculators/tvm-calculator" className="text-primary hover:underline">
                TVM Calculator
              </a>{' '}
              for investing a lump sum
            </li>
            <li>
              <a href="/calculators/tax-calculator" className="text-primary hover:underline">
                Tax Calculator
              </a>{' '}
              for 2026 federal brackets
            </li>
            <li>
              <a href="/calculators/roi-calculator" className="text-primary hover:underline">
                ROI Calculator
              </a>{' '}
              for investment returns
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
