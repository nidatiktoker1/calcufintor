import type { Metadata } from 'next'
import GasCalc from '@/components/GasCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Gas Calculator: Trip Fuel Cost 2026 | CALCUFINTOR',
  description:
    'Calculate gas cost for any trip: enter distance, MPG, and gas price to get total fuel cost, gallons needed, and cost per mile.',
  alternates: { canonical: 'https://calcufintor.com/calculators/gas-calculator' },
  openGraph: {
    title: 'Gas Calculator: Trip Fuel Cost 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/gas-calculator',
  },
}

const FAQS = [
  {
    question: 'How do I calculate gas cost for a trip?',
    answer:
      'Divide trip distance by your car fuel economy in MPG to get gallons, then multiply by the gas price. A 300 mile trip at 30 MPG uses 10 gallons, and at $3.50 per gallon the trip costs $35, about $0.12 per mile.',
  },
  {
    question: 'How much gas money for a 500 mile trip?',
    answer:
      'At 25 MPG a 500 mile trip uses 20 gallons. At $3.80 per gallon that is $76 one way, or $152 round trip. Tick the round trip box in the calculator to double any one-way distance automatically.',
  },
  {
    question: 'How do I find my car MPG?',
    answer:
      'Check the EPA rating for your model, or measure it: fill the tank, note the odometer, drive normally, then divide miles driven by gallons used at the next fill-up. Highway MPG is usually higher than city MPG, so use the figure that matches your trip.',
  },
  {
    question: 'How much does commuting cost per month in gas?',
    answer:
      'A 40 mile daily round trip, 22 workdays a month, is 880 miles. At 30 MPG that is about 29 gallons, roughly $103 per month at $3.50 per gallon. Enter your monthly miles as the distance to get your own number.',
  },
  {
    question: 'How can I split gas cost with passengers?',
    answer:
      'Divide the total trip cost by the number of people sharing. The calculator shows the per-person cost for four people; a $35 trip split four ways is under $9 each, far cheaper than separate cars.',
  },
  {
    question: 'Why is my real fuel use higher than the estimate?',
    answer:
      'Speed above 65 mph, heavy loads, roof racks, air conditioning, cold weather, and stop-and-go traffic all cut MPG. For long trips, budget 10% extra fuel and plan stops before the tank runs low.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Gas Calculator',
  url: 'https://calcufintor.com/calculators/gas-calculator',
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
  { distance: '100 miles', mpg: '30 MPG', price: '$3.50', gallons: '3.3', cost: '$12' },
  { distance: '300 miles', mpg: '30 MPG', price: '$3.50', gallons: '10.0', cost: '$35' },
  { distance: '500 miles', mpg: '25 MPG', price: '$3.80', gallons: '20.0', cost: '$76' },
  { distance: '1,000 miles', mpg: '35 MPG', price: '$3.50', gallons: '28.6', cost: '$100' },
]

export default function GasCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Gas Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Gas Calculator: Trip Fuel Cost
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Enter your trip distance, car fuel economy in MPG, and the gas price to see total fuel cost,
          gallons needed, and cost per mile. Works for road trips, commutes, and splitting gas money
          with passengers.
        </p>

        <div className="mb-10">
          <GasCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            A 300 mile trip in a car that gets 30 MPG uses 10 gallons of gas. At $3.50 per gallon, the
            trip costs $35, which is about $0.12 per mile. Make it a round trip and the same drive is
            600 miles, 20 gallons, and $70.
          </p>
          <p>
            Fuel economy matters more than small price differences: the same 300 miles at 20 MPG uses
            15 gallons and costs $52.50, half again as much.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">Trip Cost Examples</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Distance</th>
                  <th className="text-left px-2 sm:px-4 py-3">MPG</th>
                  <th className="text-left px-2 sm:px-4 py-3">Gas Price</th>
                  <th className="text-left px-2 sm:px-4 py-3">Gallons</th>
                  <th className="text-left px-2 sm:px-4 py-3">Total Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.distance}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.mpg}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.price}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.gallons}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            Examples rounded to the nearest dollar. Enter your own numbers above for an exact figure.
          </p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Budget the Whole Trip</h2>
          <p>
            Gas is only one part of travel cost. Check what share of your income a move or commute
            takes with the{' '}
            <a href="/calculators/cost-of-living" className="text-primary hover:underline">
              Cost of Living Calculator
            </a>{' '}
            and keep monthly debts in line with the{' '}
            <a href="/calculators/debt-to-income-calculator" className="text-primary hover:underline">
              Debt-to-Income Ratio Calculator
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
              <a href="/calculators/boat-loan-calculator" className="text-primary hover:underline">
                Boat Loan Calculator
              </a>{' '}
              for financing a boat
            </li>
            <li>
              <a href="/calculators/cost-of-living" className="text-primary hover:underline">
                Cost of Living Calculator
              </a>{' '}
              for city cost comparisons
            </li>
            <li>
              <a href="/calculators/savings-rate" className="text-primary hover:underline">
                Savings Rate Calculator
              </a>{' '}
              for what is left after expenses
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
