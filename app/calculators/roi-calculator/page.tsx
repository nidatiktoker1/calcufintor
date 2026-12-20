import type { Metadata } from 'next'
import RoiCalc from '@/components/RoiCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'ROI Calculator 2026 | CALCUFINTOR',
  description:
    'Calculate return on investment, net profit, money multiple, and annualized ROI from your initial investment, final value, costs, and holding period.',
  alternates: { canonical: 'https://calcufintor.com/calculators/roi-calculator' },
  openGraph: {
    title: 'ROI Calculator 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/roi-calculator',
  },
}

const FAQS = [
  {
    question: 'How is ROI calculated?',
    answer:
      'ROI equals net profit divided by total cost, multiplied by 100. Net profit is the final value minus everything you put in, including fees and other costs. If you invest $10,000 and get back $15,000, your net profit is $5,000 and your ROI is 50%.',
  },
  {
    question: 'What is annualized ROI?',
    answer:
      'Annualized ROI converts a total return into an equivalent yearly rate. A 50% total return earned over 3 years equals about 14.5% per year, while the same 50% over 10 years equals about 4.1% per year. Annualizing makes investments held for different lengths of time comparable.',
  },
  {
    question: 'What is a good ROI?',
    answer:
      'There is no single good ROI. It depends on the risk taken, how long the money was tied up, taxes, and inflation. A return should be judged against safer alternatives available over the same period: a high return that required high risk may be worse value than a lower, steadier return.',
  },
  {
    question: 'Should costs and fees be included in ROI?',
    answer:
      'Yes. Brokerage fees, closing costs, repairs, advertising spend, and other costs reduce the real return. This calculator adds additional costs to your initial investment before working out ROI, so the result reflects what the investment actually cost you.',
  },
  {
    question: 'Can ROI be negative?',
    answer:
      'Yes. If the final value is lower than your total cost, ROI is negative. Getting back $8,000 on a $10,000 investment is a $2,000 loss and an ROI of -20%.',
  },
  {
    question: 'What is the difference between ROI and money multiple?',
    answer:
      'ROI measures profit as a percentage of cost, while money multiple measures total value returned for each dollar invested. Turning $10,000 into $15,000 is a 50% ROI and a 1.50x money multiple. Both describe the same result in different units.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'ROI Calculator',
  url: 'https://calcufintor.com/calculators/roi-calculator',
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

const ANNUALIZED_ROWS = [
  { years: '1 year', annualized: '50.0%' },
  { years: '3 years', annualized: '14.5%' },
  { years: '5 years', annualized: '8.4%' },
  { years: '10 years', annualized: '4.1%' },
]

export default function RoiCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'ROI Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          ROI Calculator 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Return on investment measures profit as a percentage of what an investment cost you. Enter
          your initial investment, final value, any extra costs, and how long you held it to see total
          ROI, net profit, and annualized ROI.
        </p>

        <div className="mb-10">
          <RoiCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            Suppose you invest $10,000 and the investment is worth $15,000 three years later, with no
            extra costs. Your net profit is $5,000. ROI is $5,000 divided by $10,000, multiplied by
            100, which equals 50%. Your money multiple is 1.50x, meaning you got back $1.50 for every
            $1 invested.
          </p>
          <p>
            Costs change the picture. If you also paid $500 in fees, your total cost is $10,500 and
            your net profit falls to $4,500. ROI is then $4,500 divided by $10,500, which equals about
            42.9%. Leaving costs out overstates the return, which is why this calculator includes
            them.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">
            Why Annualized ROI Matters
          </h2>
          <p className="text-gray-700 mb-4">
            A 50% total return sounds the same in every case, but the time it took changes its value.
            The table shows what a 50% total ROI equals per year at different holding periods.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-4 py-3">Holding Period</th>
                  <th className="text-left px-4 py-3">Total ROI</th>
                  <th className="text-left px-4 py-3">Annualized ROI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {ANNUALIZED_ROWS.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3 font-bold text-primary">{row.years}</td>
                    <td className="px-4 py-3 text-gray-700">50%</td>
                    <td className="px-4 py-3 text-gray-700">{row.annualized} per year</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            Annualized ROI assumes the return compounds evenly each year. Real investments rarely grow
            in a straight line, so treat it as a comparison tool, not a record of each year.
          </p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">What ROI Does Not Show</h2>
          <p>
            ROI says nothing about risk. Two investments can both return 50%, while one was steady and
            the other nearly lost everything on the way. ROI also ignores taxes and inflation, so a
            positive ROI can still lose buying power if prices rose faster than the return.
          </p>
          <p>
            For shares that pay income while you hold them, use our{' '}
            <a href="/calculators/dividend-calculator" className="text-primary hover:underline">
              Dividend Calculator
            </a>
            . When you sell an investment at a profit, the{' '}
            <a href="/calculators/capital-gains-tax-calculator" className="text-primary hover:underline">
              Capital Gains Tax Calculator
            </a>{' '}
            estimates the federal tax on that gain.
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
              <a href="/calculators/dividend-calculator" className="text-primary hover:underline">
                Dividend Calculator
              </a>{' '}
              for dividend income, yield, and DRIP growth
            </li>
            <li>
              <a href="/calculators/capital-gains-tax-calculator" className="text-primary hover:underline">
                Capital Gains Tax Calculator
              </a>{' '}
              for tax on investment profits
            </li>
            <li>
              <a href="/calculators/savings-rate" className="text-primary hover:underline">
                Savings Rate Calculator
              </a>{' '}
              for years to retirement
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
