import type { Metadata } from 'next'
import GoldCalc from '@/components/GoldCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Gold Calculator: Melt Value 2026 | CALCUFINTOR',
  description:
    'Calculate the melt value of gold jewelry and coins by weight, karat purity, and spot price. Grams, troy ounces, and pennyweight supported.',
  alternates: { canonical: 'https://calcufintor.com/calculators/gold-calculator' },
  openGraph: {
    title: 'Gold Calculator: Melt Value 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/gold-calculator',
  },
}

const FAQS = [
  {
    question: 'How do I calculate the melt value of gold?',
    answer:
      'Convert weight to troy ounces (grams divided by 31.1035), multiply by karat purity (18K is 75% pure), then multiply by the spot price per troy ounce. A 10 gram 18K chain at a $2,650 spot price has a melt value of about $639.',
  },
  {
    question: 'What is the difference between karat and carat?',
    answer:
      'Karat with a K measures gold purity: 24K is pure gold, 18K is 75% gold, 14K is 58.3%. Carat with a C measures diamond weight, where one carat is 0.2 grams. They sound the same but measure completely different things.',
  },
  {
    question: 'How much will a pawn shop pay for my gold?',
    answer:
      'Usually 70 to 90% of melt value, because the buyer must refine the gold and make a margin. Knowing the melt value first stops you accepting a low offer. Coins and bars in good condition often sell at or above melt value to dealers.',
  },
  {
    question: 'How many grams are in a troy ounce?',
    answer:
      'One troy ounce is 31.1035 grams, heavier than a regular ounce at 28.35 grams. Gold prices are quoted per troy ounce, so always convert grams using 31.1035, not 28.35, or you will overstate the value by about 10%.',
  },
  {
    question: 'What does pennyweight mean?',
    answer:
      'Pennyweight, abbreviated dwt, is an old unit still used by some jewelers. One pennyweight is 1.555 grams, and 20 pennyweight make one troy ounce. This calculator converts dwt for you.',
  },
  {
    question: 'Where do I find the current gold spot price?',
    answer:
      'Search gold spot price for the live quote per troy ounce, then enter it in the calculator. Spot prices move during trading hours, so a figure from this morning may already be stale on a volatile day.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Gold Calculator',
  url: 'https://calcufintor.com/calculators/gold-calculator',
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
  { item: '5 grams, 24K', purity: '100%', value: '$426' },
  { item: '10 grams, 18K', purity: '75.0%', value: '$639' },
  { item: '1 troy oz, 14K', purity: '58.3%', value: '$1,545' },
  { item: '1 troy oz, 24K', purity: '100%', value: '$2,650' },
]

export default function GoldCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Gold Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Gold Calculator: Melt Value
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Enter the weight, karat purity, and current gold spot price to find the melt value of gold
          jewelry, coins, or scrap before you sell. Supports grams, troy ounces, and pennyweight.
        </p>

        <div className="mb-10">
          <GoldCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            A 10 gram 18K gold chain is 75% pure, so it contains 7.5 grams of pure gold, about 0.241
            troy ounces. At an example spot price of $2,650 per troy ounce, the melt value is about
            $639. A buyer offering 80% of melt would pay roughly $511.
          </p>
          <p>
            Always enter the current spot price yourself. Gold moves daily, and any fixed price printed
            on a page goes stale fast.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">
            Melt Value Examples at $2,650 Spot
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Item</th>
                  <th className="text-left px-2 sm:px-4 py-3">Purity</th>
                  <th className="text-left px-2 sm:px-4 py-3">Melt Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.item}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.purity}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            Example spot price only. Enter the live price above for today value.
          </p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Gold as an Investment</h2>
          <p>
            Selling gold can trigger capital gains tax, which our{' '}
            <a href="/calculators/capital-gains-tax-calculator" className="text-primary hover:underline">
              Capital Gains Tax Calculator
            </a>{' '}
            estimates. Compare gold returns with other investments using the{' '}
            <a href="/calculators/roi-calculator" className="text-primary hover:underline">
              ROI Calculator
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
              <a href="/calculators/capital-gains-tax-calculator" className="text-primary hover:underline">
                Capital Gains Tax Calculator
              </a>{' '}
              for tax on selling gold
            </li>
            <li>
              <a href="/calculators/roi-calculator" className="text-primary hover:underline">
                ROI Calculator
              </a>{' '}
              for investment returns
            </li>
            <li>
              <a href="/calculators/dividend-calculator" className="text-primary hover:underline">
                Dividend Calculator
              </a>{' '}
              for income investments
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
