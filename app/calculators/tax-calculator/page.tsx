import type { Metadata } from 'next'
import TaxCalc from '@/components/TaxCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Federal Income Tax Calculator USA 2026 | CALCUFINTOR',
  description: 'Calculate your 2026 US federal income tax, effective tax rate, and take-home pay. Based on official IRS 2026 tax brackets for single, married filing jointly, and head of household.',
  alternates: { canonical: 'https://calcufintor.com/calculators/tax-calculator' },
  openGraph: {
    title: 'Federal Income Tax Calculator USA 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/tax-calculator',
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Federal Income Tax Calculator USA 2026',
  url: 'https://calcufintor.com/calculators/tax-calculator',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Web',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

const TAX_BRACKETS = [
  { rate: '10%', single: '$0 – $12,400', marriedJoint: '$0 – $24,800', headOfHousehold: '$0 – $17,700' },
  { rate: '12%', single: '$12,400 – $50,400', marriedJoint: '$24,800 – $100,800', headOfHousehold: '$17,700 – $67,450' },
  { rate: '22%', single: '$50,400 – $105,700', marriedJoint: '$100,800 – $211,400', headOfHousehold: '$67,450 – $105,700' },
  { rate: '24%', single: '$105,700 – $201,775', marriedJoint: '$211,400 – $403,550', headOfHousehold: '$105,700 – $201,750' },
  { rate: '32%', single: '$201,775 – $256,225', marriedJoint: '$403,550 – $512,450', headOfHousehold: '$201,750 – $256,200' },
  { rate: '35%', single: '$256,225 – $640,600', marriedJoint: '$512,450 – $768,700', headOfHousehold: '$256,200 – $640,600' },
  { rate: '37%', single: 'Over $640,600', marriedJoint: 'Over $768,700', headOfHousehold: 'Over $640,600' },
]

export default function TaxCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb items={[
          { label: 'Home', href: '/' },
          { label: 'Calculators', href: '/calculators' },
          { label: 'Tax Calculator' },
        ]} />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Federal Income Tax Calculator USA 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Estimate your 2026 US federal income tax, effective tax rate, and monthly take-home pay.
          Includes Social Security and Medicare (FICA) taxes.
        </p>

        <div className="mb-10">
          <TaxCalc />
        </div>

        {/* Tax bracket table */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">2026 Federal Tax Brackets by Filing Status</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-4 py-3">Tax Rate</th>
                  <th className="text-left px-4 py-3">Single</th>
                  <th className="text-left px-4 py-3">Married Filing Jointly</th>
                  <th className="text-left px-4 py-3">Head of Household</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {TAX_BRACKETS.map((b, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3 font-semibold text-primary">{b.rate}</td>
                    <td className="px-4 py-3 text-gray-700">{b.single}</td>
                    <td className="px-4 py-3 text-gray-700">{b.marriedJoint}</td>
                    <td className="px-4 py-3 text-gray-700">{b.headOfHousehold}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="text-gray-700">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-3">How Federal Tax Is Calculated</h2>
          <p className="mb-3">
            The US uses a progressive tax system — you only pay each rate on the income within that bracket.
            For example, a single filer earning $60,000 in 2026 first subtracts the $16,100 standard
            deduction, leaving $43,900 of taxable income. They pay 10% on the first $12,400 and 12% on the
            remaining $31,500 — the 22% rate only applies to taxable income above $50,400.
          </p>
          <p>
            This calculator also includes FICA taxes: 6.2% Social Security (on the first $184,500 of wages in 2026) and 1.45% Medicare on all wages. Brackets and standard deductions are the official IRS 2026 figures (Rev. Proc. 2025-32).
            State and local taxes vary by location and are not included here.
          </p>
        </div>
      </div>
    </>
  )
}
