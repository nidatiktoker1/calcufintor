import type { Metadata } from 'next'
import CostOfLivingCalc from '@/components/CostOfLivingCalc'
import CityCompareTable from '@/components/CityCompareTable'
import Breadcrumb from '@/components/Breadcrumb'
import FAQBlock from '@/components/FAQBlock'
import { usaData } from '@/data/usa'

export const metadata: Metadata = {
  title: 'Cost of Living Calculator USA 2026 | CALCUFINTOR',
  description: 'Compare cost of living between US cities. Find out how your salary adjusts when moving from New York, LA, Chicago, Houston, or Phoenix.',
  alternates: { canonical: 'https://calcufintor.vercel.app/calculators/cost-of-living' },
  openGraph: {
    title: 'Cost of Living Calculator USA 2026 | CALCUFINTOR',
    url: 'https://calcufintor.vercel.app/calculators/cost-of-living',
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Cost of Living Calculator USA',
  url: 'https://calcufintor.vercel.app/calculators/cost-of-living',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Web',
  description: 'Compare cost of living between major US cities',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

export default function CostOfLivingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb items={[
          { label: 'Home', href: '/' },
          { label: 'Calculators', href: '/calculators' },
          { label: 'Cost of Living' },
        ]} />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Cost of Living Calculator USA 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Compare the cost of living between major US cities. Enter your current salary to see how much you&apos;d
          need to maintain the same lifestyle in a new city.
        </p>

        <div className="mb-10">
          <CostOfLivingCalc />
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">
            City Cost Index Comparison
          </h2>
          <CityCompareTable cities={usaData.cities} />
        </div>

        <div className="text-gray-700">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-3">How Cost of Living Is Calculated</h2>
          <p className="mb-3">
            Our cost of living index uses 100 as the national average. A city with an index of 187 (like New
            York City) costs 87% more than the national average, while Houston at 96 costs 4% less.
          </p>
          <p>
            The formula to compare cities is: <code className="bg-gray-100 px-1 rounded text-sm">
            Equivalent Salary = Current Salary × (Target City Index ÷ Current City Index)
            </code>
          </p>
        </div>

        <FAQBlock
          items={[
            {
              q: 'What is a cost of living index?',
              a: 'A cost of living index compares everyday prices — housing, food, transport, healthcare and other essentials — between places. The US average is set to 100: New York City scores 187 (87% more expensive than average) and Houston 96 (4% cheaper).',
            },
            {
              q: 'Which US city has the highest cost of living?',
              a: 'New York City is the most expensive major US city in our data, with a cost index of 187 and a typical 1-bedroom rent of $3,500/month. San Francisco and San Jose in California are close behind, driven by housing.',
            },
            {
              q: 'How do I compare salaries between two cities?',
              a: 'Multiply your salary by the target city index and divide by your current city index. Example: $80,000 in Houston (index 96) needs about $80,000 x 187 / 96 = $155,800 in New York City (index 187) to keep the same standard of living. The calculator above does this for you.',
            },
            {
              q: 'What salary do I need to live in New York City?',
              a: 'A single adult needs about $75,120/year (a living wage of $36.12/hour) to cover basic costs in New York City on our 2026 estimates. A family needs substantially more — see the New York City page for household breakdowns.',
            },
            {
              q: 'Is cost of living the same as living wage?',
              a: 'No. The cost of living index is a comparison score between places. The living wage converts actual local costs into the hourly pay a worker needs — the two are related, but the living wage is the number that matters for judging a job offer.',
            },
          ]}
        />
      </div>
    </>
  )
}
