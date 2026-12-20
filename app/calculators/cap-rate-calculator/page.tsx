import type { Metadata } from 'next'
import CapRateCalc from '@/components/CapRateCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Cap Rate Calculator 2026 | CALCUFINTOR',
  description:
    'Calculate the capitalization rate of a rental property from price, rent, vacancy, and expenses. See NOI, monthly income, and gross rental yield.',
  alternates: { canonical: 'https://calcufintor.com/calculators/cap-rate-calculator' },
  openGraph: {
    title: 'Cap Rate Calculator 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/cap-rate-calculator',
  },
}

const FAQS = [
  {
    question: 'How do I calculate cap rate?',
    answer:
      'Divide the property net operating income (NOI) by its price, then multiply by 100. NOI is annual rental income after vacancy loss, minus operating expenses. A property priced at $400,000 with NOI of $25,200 has a cap rate of 6.30%.',
  },
  {
    question: 'What is a good cap rate?',
    answer:
      'It depends on the market and property type. Cap rates around 4% to 6% are common in expensive, low-risk markets, while 7% to 10% or more appears in cheaper markets where risk and management effort are higher. Compare a property against similar properties nearby rather than against a single national number.',
  },
  {
    question: 'What expenses are included in NOI?',
    answer:
      'Operating expenses include property taxes, insurance, maintenance, repairs, property management fees, utilities paid by the owner, and HOA fees. Mortgage payments, income tax, and depreciation are not operating expenses and stay out of NOI, which is why cap rate compares properties regardless of financing.',
  },
  {
    question: 'What is the difference between cap rate and cash-on-cash return?',
    answer:
      'Cap rate measures the property itself: NOI divided by total price, with no loan involved. Cash-on-cash return measures your money: annual cash flow after mortgage payments, divided by the cash you actually invested, such as the down payment and closing costs. Leverage can make cash-on-cash higher or lower than the cap rate.',
  },
  {
    question: 'How do I use cap rate to value a property?',
    answer:
      'Rearrange the formula: value equals NOI divided by the cap rate buyers accept for similar properties. If a building produces $25,200 of NOI and comparable properties sell at a 6.3% cap rate, the indicated value is $25,200 divided by 0.063, which is $400,000.',
  },
  {
    question: 'Does a higher cap rate mean a better investment?',
    answer:
      'Not always. A high cap rate can mean a low price, but it can also signal vacancy risk, deferred maintenance, a weak location, or income that is hard to sustain. Check the rent roll, expense history, and local demand before treating a high cap rate as a bargain.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Cap Rate Calculator',
  url: 'https://calcufintor.com/calculators/cap-rate-calculator',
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
  { price: '$250,000', noi: '$15,000', cap: '6.00%' },
  { price: '$400,000', noi: '$25,200', cap: '6.30%' },
  { price: '$500,000', noi: '$25,000', cap: '5.00%' },
  { price: '$750,000', noi: '$60,000', cap: '8.00%' },
  { price: '$1,000,000', noi: '$55,000', cap: '5.50%' },
]

export default function CapRateCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Cap Rate Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Cap Rate Calculator 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          The capitalization rate, or cap rate, compares a rental property income with its price: net
          operating income divided by price. Enter the price, annual rent, vacancy rate, and operating
          expenses to see the cap rate, NOI, and gross rental yield.
        </p>

        <div className="mb-10">
          <CapRateCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            Suppose a rental property costs $400,000 and rents for $36,000 per year. With a 5% vacancy
            allowance, effective rental income is $34,200. Operating expenses of $9,000 for taxes,
            insurance, maintenance, and management leave net operating income of $25,200. The cap rate
            is $25,200 divided by $400,000, which is 6.30%, or about $2,100 of NOI per month.
          </p>
          <p>
            Because the mortgage is excluded, cap rate lets you compare properties on equal footing
            before financing enters the picture. Once you add a loan, use cash-on-cash return to judge
            what your own invested cash earns.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">Cap Rate Examples</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-4 py-3">Property Price</th>
                  <th className="text-left px-4 py-3">Net Operating Income</th>
                  <th className="text-left px-4 py-3">Cap Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3 font-bold text-primary">{row.price}</td>
                    <td className="px-4 py-3 text-gray-700">{row.noi} / year</td>
                    <td className="px-4 py-3 text-gray-700">{row.cap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            Each row is simple division of NOI by price. The same income on a cheaper property produces
            a higher cap rate, which is why price discipline matters as much as rent.
          </p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Cap Rate, ROI, and Rent Affordability</h2>
          <p>
            Cap rate is a snapshot of one year of income against price. For total return including
            appreciation and selling costs, use our{' '}
            <a href="/calculators/roi-calculator" className="text-primary hover:underline">
              ROI Calculator
            </a>
            . If you are judging the tenant side of the same market, the{' '}
            <a href="/calculators/rent-affordability" className="text-primary hover:underline">
              Rent Affordability Calculator
            </a>{' '}
            shows what rent local incomes can support, and the{' '}
            <a href="/calculators/capital-gains-tax-calculator" className="text-primary hover:underline">
              Capital Gains Tax Calculator
            </a>{' '}
            estimates tax when you eventually sell.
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
              for total and annualized return
            </li>
            <li>
              <a href="/calculators/rent-affordability" className="text-primary hover:underline">
                Rent Affordability Calculator
              </a>{' '}
              for the 30% rent rule by city
            </li>
            <li>
              <a href="/calculators/dividend-calculator" className="text-primary hover:underline">
                Dividend Calculator
              </a>{' '}
              for income from shares instead of property
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
