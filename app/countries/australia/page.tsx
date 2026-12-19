import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import { australiaData } from '@/data/australia'
import FAQBlock from '@/components/FAQBlock'

export const metadata: Metadata = {
  title: 'Living Wage in Australia 2026 | CALCUFINTOR',
  description: `Australia national living wage is A$${australiaData.country.livingWage.single.hourly}/hr. Compare wages and cost of living across Sydney, Melbourne, Brisbane, Perth and more.`,
  alternates: { canonical: 'https://calcufintor.com/countries/australia' },
  openGraph: { title: 'Living Wage in Australia 2026 | CALCUFINTOR', url: 'https://calcufintor.com/countries/australia' },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Living Wage in Australia 2026',
  url: 'https://calcufintor.com/countries/australia',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Web',
  description: 'Compare living wages and cost of living across Australian cities',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

export default function AustraliaPage() {
  const { country, cities } = australiaData
  const year = new Date().getFullYear()

  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Australia' }]} />

      <div className="flex items-center gap-3 mb-2">
        <span className="text-4xl">🇦🇺</span>
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900">
          Living Wage in Australia {year}
        </h1>
      </div>
      <p className="text-gray-600 mb-8 max-w-2xl">All figures in Australian dollars (AUD). Australia has one of the highest minimum wages in the world.</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Min. Wage', value: `A$${country.minWage}/hr` },
          { label: 'Average Wage', value: `A$${country.avgWage}/hr` },
          { label: 'Living Wage (Single)', value: `A$${country.livingWage.single.hourly}/hr` },
          { label: 'Annual (Single)', value: `A$${country.livingWage.single.annual.toLocaleString()}` },
        ].map(({ label, value }) => (
          <div key={label} className="bg-white border border-gray-200 rounded-xl p-5 text-center">
            <p className="text-2xl font-bold text-primary">{value}</p>
            <p className="text-xs text-gray-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">Major Australian Cities</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {cities.map(city => (
          <Link key={city.id} href={`/countries/australia/${city.id}`}>
            <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md hover:border-primary transition-all cursor-pointer h-full">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-gray-900 font-heading">{city.name}</h3>
                  <p className="text-gray-500 text-sm">{city.state}</p>
                </div>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${city.vsNationalAvg.startsWith('+') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                  {city.vsNationalAvg}
                </span>
              </div>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Living Wage</span>
                  <span className="font-semibold">A${city.livingWage.single.hourly}/hr</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">1BR Rent</span>
                  <span className="font-semibold">A${city.costs.rent1br.toLocaleString()}/mo</span>
                </div>
              </div>
              <p className="text-primary text-sm font-medium mt-3">View details →</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-sm">
          <thead className="bg-primary text-white">
            <tr>
              <th className="text-left px-4 py-3">City</th>
              <th className="text-right px-4 py-3">Living Wage/hr</th>
              <th className="text-right px-4 py-3 hidden sm:table-cell">Monthly Total</th>
              <th className="text-right px-4 py-3">vs Avg</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {cities.map((city, i) => (
              <tr key={city.id} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-4 py-3">
                  <Link href={`/countries/australia/${city.id}`} className="font-medium text-primary hover:underline">{city.name}</Link>
                  <span className="text-gray-500 text-xs ml-1">{city.state}</span>
                </td>
                <td className="text-right px-4 py-3 font-semibold">A${city.livingWage.single.hourly}/hr</td>
                <td className="text-right px-4 py-3 hidden sm:table-cell">A${city.costs.total.toLocaleString()}/mo</td>
                <td className={`text-right px-4 py-3 font-semibold ${city.vsNationalAvg.startsWith('+') ? 'text-red-600' : 'text-green-600'}`}>{city.vsNationalAvg}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose max-w-none text-gray-700 mt-12">
        <h2 className="text-2xl font-bold font-heading text-gray-900 mb-3">What Is a Living Wage in Australia?</h2>
        <p className="mb-3">
          A living wage is the hourly pay a worker needs to cover the basic cost of living — rent, food,
          transport, healthcare and, for parents, childcare — in the place they actually live. Australia&apos;s
          legal minimum wage is set nationally, but living costs are not: a single adult in Sydney needs
          A${cities[0].livingWage.single.hourly}/hour on our estimates, while Adelaide needs
          A${cities[4].livingWage.single.hourly}/hour. That gap is exactly what a living wage measures.
        </p>
        <h2 className="text-2xl font-bold font-heading text-gray-900 mb-3 mt-6">Living Wage vs Minimum Wage in Australia</h2>
        <p className="mb-3">
          From 1 July 2026, the National Minimum Wage is <strong>A$26.44/hour</strong> (A$1,004.90/week),
          set by the Fair Work Commission&apos;s annual wage review. Our national living wage estimate for a
          single adult is A${country.livingWage.single.hourly}/hour — slightly above the legal minimum
          nationally, but well above it in Sydney (A${cities[0].livingWage.single.hourly}/hour) and Melbourne
          (A${cities[1].livingWage.single.hourly}/hour), where rent absorbs the largest share of income. For
          families the gap widens: a single parent with one child needs an estimated
          A${country.livingWage.singleParent1Child.hourly}/hour nationally.
        </p>
        <h2 className="text-2xl font-bold font-heading text-gray-900 mb-3 mt-6">How We Calculate It</h2>
        <p>
          Each city&apos;s living wage is built from local costs: median 1-bedroom rent, groceries, public
          transport, utilities, healthcare and childcare, divided across a standard full-time working year.
          Figures are estimates for comparison between cities and household types — your own number will
          vary with your suburb, housing and family situation. Sources: Fair Work Ombudsman (minimum wage),
          ABS earnings data, and published city rent and cost data, reviewed for {year}.
        </p>
        <p className="mt-3">
          Rent is the largest single cost in every city above. If you are weighing a move to the US,
          our{' '}
          <Link href="/calculators/rent-affordability" className="text-primary font-medium hover:underline">
            rent affordability calculator
          </Link>{' '}
          shows how much rent a given income supports across 25 US cities.
        </p>
      </div>

      <FAQBlock
        items={[
          {
            q: 'What is the living wage in Australia in 2026?',
            a: `Our estimate for a single adult is A${country.livingWage.single.hourly}/hour nationally (A${country.livingWage.single.annual.toLocaleString()}/year), ranging from A${cities[4].livingWage.single.hourly}/hour in Adelaide to A${cities[0].livingWage.single.hourly}/hour in Sydney.`,
          },
          {
            q: 'What is the minimum wage in Australia in 2026?',
            a: 'The National Minimum Wage is A$26.44/hour (A$1,004.90 per week for a full-time employee) from 1 July 2026, set by the Fair Work Commission. Most employees are covered by an award, which may set a higher rate for their job.',
          },
          {
            q: 'Which Australian city has the highest living wage?',
            a: `Sydney, at A${cities[0].livingWage.single.hourly}/hour for a single adult, driven by the country's highest rents (about A${cities[0].costs.rent1br.toLocaleString()}/month for a 1-bedroom home). Melbourne is second at A${cities[1].livingWage.single.hourly}/hour.`,
          },
          {
            q: 'Is the minimum wage a living wage in Australia?',
            a: `Nationally the two are now close for a single adult (A$26.44 minimum vs A${country.livingWage.single.hourly}/hour living wage), but in Sydney and Melbourne the living wage is far above the minimum, and for couples and single parents the gap is large everywhere.`,
          },
          {
            q: 'How is a living wage different from the minimum wage?',
            a: 'The minimum wage is a legal floor set by the Fair Work Commission. A living wage is calculated from actual living costs in each city and household type, so it changes by location — the minimum wage does not.',
          },
        ]}
      />
    </div>
    </>
  )
}
