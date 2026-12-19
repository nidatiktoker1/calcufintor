import type { Metadata } from 'next'
import RentAffordabilityCalc from '@/components/RentAffordabilityCalc'
import Breadcrumb from '@/components/Breadcrumb'
import Link from 'next/link'
import FAQBlock from '@/components/FAQBlock'
import { usaData } from '@/data/usa'
import { formatCurrency } from '@/lib/calculations'

export const metadata: Metadata = {
  title: 'Rent Affordability Calculator USA 2026 | CALCUFINTOR',
  description: 'Find out how much rent you can afford in any US city. Based on the 30% rule and 50/30/20 budget method. Compare affordability across 25 US cities.',
  alternates: { canonical: 'https://calcufintor.com/calculators/rent-affordability' },
  openGraph: {
    title: 'Rent Affordability Calculator USA 2026 | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/rent-affordability',
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Rent Affordability Calculator USA 2026',
  url: 'https://calcufintor.com/calculators/rent-affordability',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Web',
  description: 'Find out how much rent you can afford in US cities using the 30% rule',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

export default function RentAffordabilityPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb items={[
          { label: 'Home', href: '/' },
          { label: 'Calculators', href: '/calculators' },
          { label: 'Rent Affordability' },
        ]} />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Rent Affordability Calculator USA 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          How much rent can you afford? Enter your income and instantly see which US cities fit your budget
          based on the widely-used 30% rule.
        </p>

        <div className="mb-10">
          <RentAffordabilityCalc />
        </div>

        <div className="text-gray-700">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-3">The 30% Rule Explained</h2>
          <p className="mb-3">
            The 30% rule says you should spend no more than 30% of your gross monthly income on rent.
            So if you earn $60,000/year ($5,000/month), your maximum rent should be $1,500/month.
          </p>
          <p className="mb-3">
            The 50/30/20 budget rule is an alternative: spend 50% of take-home on needs (rent + bills + food),
            30% on wants, and 20% on savings. In high-cost cities like San Francisco or New York, even the
            50% allocation may not cover rent alone.
          </p>
          <p>
            Many financial advisors now recommend the 25% rule in high-cost cities to leave more room
            for savings, emergencies, and other living costs.
          </p>
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">How Much Rent Can I Afford? Rent by Income (2026)</h2>
          <p className="text-gray-600 mb-4 max-w-2xl">
            The reference table below applies the 30% rule to common US salaries. The 40% column shows the
            stretch level many renters in high-cost cities actually use — workable only if other costs stay low.
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-4 py-3">Annual income</th>
                  <th className="text-right px-4 py-3">Monthly income</th>
                  <th className="text-right px-4 py-3">Max rent — 30% rule</th>
                  <th className="text-right px-4 py-3">Max rent — 40% stretch</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[30000, 40000, 50000, 60000, 75000, 90000, 100000, 120000, 150000].map((annual, i) => (
                  <tr key={annual} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3 font-medium">{formatCurrency(annual)}/yr</td>
                    <td className="text-right px-4 py-3">{formatCurrency(Math.round(annual / 12))}/mo</td>
                    <td className="text-right px-4 py-3 font-semibold">{formatCurrency(Math.round((annual / 12) * 0.3))}/mo</td>
                    <td className="text-right px-4 py-3">{formatCurrency(Math.round((annual / 12) * 0.4))}/mo</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">Average 1-Bedroom Rent in Major US Cities</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-4 py-3">City</th>
                  <th className="text-right px-4 py-3">1BR rent</th>
                  <th className="text-right px-4 py-3">Income needed (30% rule)</th>
                  <th className="text-right px-4 py-3 hidden sm:table-cell">Living wage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[...usaData.cities].sort((a, b) => b.costs.rent1br - a.costs.rent1br).slice(0, 10).map((city, i) => (
                  <tr key={city.id} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3">
                      <Link href={`/countries/usa/${city.id}`} className="font-medium text-primary hover:underline">{city.name}</Link>
                      <span className="text-gray-500 text-xs ml-1">{city.state}</span>
                    </td>
                    <td className="text-right px-4 py-3 font-semibold">{formatCurrency(city.costs.rent1br)}/mo</td>
                    <td className="text-right px-4 py-3">{formatCurrency(Math.round((city.costs.rent1br / 0.3) * 12))}/yr</td>
                    <td className="text-right px-4 py-3 hidden sm:table-cell">${city.livingWage.single.hourly}/hr</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <FAQBlock
          items={[
            {
              q: 'How much rent can I afford on a $60,000 salary?',
              a: 'Using the 30% rule, a $60,000 salary ($5,000/month gross) supports up to $1,500/month in rent. At a 40% stretch level that rises to $2,000/month, but leaves much less room for savings and other costs.',
            },
            {
              q: 'What is the 30% rule for rent?',
              a: 'The 30% rule says housing should cost no more than 30% of your gross monthly income. It comes from US housing policy and is the most common affordability benchmark landlords and advisors use.',
            },
            {
              q: 'How much income do landlords require for an apartment?',
              a: 'Most landlords require a gross income of 2.5 to 3 times the monthly rent. For a $1,800/month apartment, that means an income of roughly $54,000-$64,800 per year, plus a credit check.',
            },
            {
              q: 'Is the 30% rule realistic in New York or San Francisco?',
              a: 'Barely. A typical 1-bedroom in New York City rents for about $3,500/month, which needs an income near $140,000/year at the 30% rule. Many renters in these cities use 40% of income, share housing, or live further from the center.',
            },
            {
              q: 'What is the 50/30/20 rule for rent?',
              a: 'The 50/30/20 budget puts 50% of take-home pay toward all needs combined — rent, bills, food and transport — 30% toward wants, and 20% toward savings. Rent alone should ideally stay well under the 50% needs bucket.',
            },
          ]}
        />
      </div>
    </>
  )
}
