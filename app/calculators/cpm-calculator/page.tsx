import type { Metadata } from 'next'
import CpmCalc from '@/components/CpmCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'CPM Calculator: Cost Per 1,000 Impressions | CALCUFINTOR',
  description:
    'Calculate CPM (cost per 1,000 impressions) from campaign cost and impressions, plus cost per impression and impressions per dollar.',
  alternates: { canonical: 'https://calcufintor.com/calculators/cpm-calculator' },
  openGraph: {
    title: 'CPM Calculator: Cost Per 1,000 Impressions | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/cpm-calculator',
  },
}

const FAQS = [
  {
    question: 'How do I calculate CPM?',
    answer:
      'Divide campaign cost by impressions, then multiply by 1,000. A $500 campaign with 100,000 impressions has a CPM of $5.00, meaning each thousand ad views cost five dollars.',
  },
  {
    question: 'What does CPM stand for?',
    answer:
      'CPM means cost per mille, where mille is Latin for thousand. It is the standard pricing metric for display, video, and social media advertising based on impressions rather than clicks.',
  },
  {
    question: 'What is a good CPM?',
    answer:
      'It varies by platform and audience. Broad social media CPMs often run $5 to $15, search and finance audiences can exceed $30, and cheap display inventory can be under $2. Compare CPM only within the same platform and audience.',
  },
  {
    question: 'How many impressions will my budget buy?',
    answer:
      'Divide budget by CPM and multiply by 1,000. A $1,000 budget at a $5 CPM buys about 200,000 impressions. At a $20 CPM the same budget buys 50,000.',
  },
  {
    question: 'CPM vs CPC: which should I use?',
    answer:
      'CPM pricing suits awareness campaigns where views matter. CPC (cost per click) suits traffic and sales campaigns where only clicks have value. A low CPM with no clicks can still be wasted money.',
  },
  {
    question: 'How do I lower my CPM?',
    answer:
      'Broaden targeting, improve ad creative so platforms reward it with cheaper delivery, test new placements, and avoid peak auction periods. Frequency caps also stop paying repeatedly for the same viewers.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'CPM Calculator',
  url: 'https://calcufintor.com/calculators/cpm-calculator',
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
  { campaign: '$100 for 50,000 impressions', cpm: '$2.00' },
  { campaign: '$500 for 100,000 impressions', cpm: '$5.00' },
  { campaign: '$1,000 for 50,000 impressions', cpm: '$20.00' },
  { campaign: '$250 for 10,000 impressions', cpm: '$25.00' },
]

export default function CpmCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'CPM Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          CPM Calculator: Cost Per 1,000 Impressions
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Enter campaign cost and impressions to get your CPM instantly, plus cost per impression and
          how many impressions each dollar buys.
        </p>

        <div className="mb-10">
          <CpmCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            A campaign that cost $500 and delivered 100,000 impressions has a CPM of $5.00: $500
            divided by 100,000, times 1,000. That is half a cent per impression, or 200 impressions
            for every dollar spent.
          </p>
          <p>
            Planning in reverse: with a $2,000 budget at a $5 CPM you can expect roughly 400,000
            impressions.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">CPM Examples</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Campaign</th>
                  <th className="text-left px-2 sm:px-4 py-3">CPM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.campaign}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.cpm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Ad Budget Tools</h2>
          <p>
            Compare campaign returns with the{' '}
            <a href="/calculators/roi-calculator" className="text-primary hover:underline">
              ROI Calculator
            </a>{' '}
            and seller fees with the{' '}
            <a href="/calculators/ebay-fee-calculator" className="text-primary hover:underline">
              eBay Fee Calculator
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
              <a href="/calculators/roi-calculator" className="text-primary hover:underline">
                ROI Calculator
              </a>{' '}
              for campaign return
            </li>
            <li>
              <a href="/calculators/ebay-fee-calculator" className="text-primary hover:underline">
                eBay Fee Calculator
              </a>{' '}
              for seller fees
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
