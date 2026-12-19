import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import CostBreakdown from '@/components/CostBreakdown'
import LivingWageCalc from '@/components/LivingWageCalc'
import { usaData } from '@/data/usa'
import FAQBlock from '@/components/FAQBlock'
import { generateCityTitle, generateCityDescription } from '@/lib/utils'
import { formatCurrency } from '@/lib/calculations'

interface CityPageProps {
  params: { city: string }
}

export async function generateStaticParams() {
  return usaData.cities.map(city => ({ city: city.id }))
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const city = usaData.cities.find(c => c.id === params.city)
  if (!city) return {}
  return {
    title: generateCityTitle(city.name),
    description: generateCityDescription(city),
    alternates: { canonical: `https://calcufintor.com/countries/usa/${city.id}` },
    openGraph: {
      title: generateCityTitle(city.name),
      description: generateCityDescription(city),
      url: `https://calcufintor.com/countries/usa/${city.id}`,
    },
  }
}

export default function CityPage({ params }: CityPageProps) {
  const city = usaData.cities.find(c => c.id === params.city)
  if (!city) notFound()

  const year = new Date().getFullYear()

  const citySchema = {
    '@context': 'https://schema.org',
    '@type': 'City',
    name: city.name,
    url: `https://calcufintor.com/countries/usa/${city.id}`,
    description: generateCityDescription(city),
    containedInPlace: {
      '@type': 'Country',
      name: 'United States',
    },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://calcufintor.com' },
      { '@type': 'ListItem', position: 2, name: 'USA', item: 'https://calcufintor.com/countries/usa' },
      { '@type': 'ListItem', position: 3, name: city.name, item: `https://calcufintor.com/countries/usa/${city.id}` },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(citySchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb items={[
          { label: 'Home', href: '/' },
          { label: 'USA', href: '/countries/usa' },
          { label: city.name },
        ]} />

        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-1">
              Living Wage & Cost of Living in {city.name} {year}
            </h1>
            <p className="text-gray-500">{city.name}, {city.state} · Population {city.population.toLocaleString()}</p>
          </div>
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold ${
            city.vsNationalAvg.startsWith('+') ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'
          }`}>
            {city.vsNationalAvg} vs national avg
          </div>
        </div>

        {/* Key stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
            <p className="text-xl font-bold text-primary">${city.livingWage.single.hourly}/hr</p>
            <p className="text-xs text-gray-500 mt-1">Living Wage (Single)</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
            <p className="text-xl font-bold text-primary">{formatCurrency(city.livingWage.single.annual)}</p>
            <p className="text-xs text-gray-500 mt-1">Annual Need</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
            <p className="text-xl font-bold text-primary">{formatCurrency(city.costs.rent1br)}/mo</p>
            <p className="text-xs text-gray-500 mt-1">1BR Rent</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
            <p className="text-xl font-bold text-primary">{city.costIndex}</p>
            <p className="text-xs text-gray-500 mt-1">Cost Index (US avg=100)</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-10">
          {/* Cost breakdown */}
          <CostBreakdown costs={city.costs} cityName={city.name} />

          {/* Living wage calculator pre-set to this city */}
          <div>
            <LivingWageCalc />
          </div>
        </div>

        {/* Living wage by family type */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-10">
          <div className="bg-primary px-5 py-4">
            <h2 className="font-bold text-white font-heading">Living Wage by Family Type — {city.name}</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {[
              { key: 'single', label: 'Single Adult' },
              { key: 'coupleOneWorker', label: 'Couple (1 Working)' },
              { key: 'singleParent1Child', label: 'Single Parent, 1 Child' },
            ].map(({ key, label }) => {
              const wages = city.livingWage[key as keyof typeof city.livingWage]
              return (
                <div key={key} className="grid grid-cols-4 px-5 py-3 text-sm">
                  <span className="text-gray-700 font-medium">{label}</span>
                  <span className="text-gray-900 font-semibold text-center">${wages.hourly}/hr</span>
                  <span className="text-gray-900 font-semibold text-center">{formatCurrency(wages.monthly)}/mo</span>
                  <span className="text-gray-900 font-semibold text-center">{formatCurrency(wages.annual)}/yr</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* SEO content */}
        <div className="text-gray-700">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-3">
            Is {city.name} Affordable?
          </h2>
          <p className="mb-3">
            With a cost index of {city.costIndex} (where 100 = US average), {city.name} is{' '}
            {city.vsNationalAvg} more expensive than the national average. A single adult needs to earn
            at least ${city.livingWage.single.hourly}/hour (${city.livingWage.single.annual.toLocaleString()}/year)
            to cover basic living expenses.
          </p>
          <p className="mb-3">
            The average 1-bedroom apartment in {city.name} rents for {formatCurrency(city.costs.rent1br)}/month,
            and total estimated monthly expenses (excluding 2BR rent and childcare) come to approximately{' '}
            {formatCurrency(city.costs.total)}/month.
          </p>
          <p>
            Compare {city.name} with other cities in our{' '}
            <Link href="/calculators/living-wage" className="text-primary font-medium hover:underline">
              living wage calculator
            </Link>
            , or check what rent fits your income with the{' '}
            <Link href="/calculators/rent-affordability" className="text-primary font-medium hover:underline">
              rent affordability calculator
            </Link>
            .
          </p>
        </div>

        <FAQBlock
          items={[
            {
              q: `What is the living wage in ${city.name}?`,
              a: `The living wage in ${city.name} is $${city.livingWage.single.hourly}/hour for a single adult (${formatCurrency(city.livingWage.single.annual)}/year). A couple with one worker needs $${city.livingWage.coupleOneWorker.hourly}/hour, and a single parent with one child needs $${city.livingWage.singleParent1Child.hourly}/hour, based on local housing, food, transport, healthcare and childcare costs.`,
            },
            {
              q: `How much does it cost to live in ${city.name}?`,
              a: `Basic living expenses in ${city.name} total approximately ${formatCurrency(city.costs.total)}/month for a single adult, including a 1-bedroom rent of ${formatCurrency(city.costs.rent1br)}. The cost index is ${city.costIndex} (US average = 100), so ${city.name} is ${city.vsNationalAvg} versus the national average.`,
            },
            {
              q: `What is the average rent in ${city.name}?`,
              a: `A 1-bedroom apartment in ${city.name} rents for about ${formatCurrency(city.costs.rent1br)}/month and a 2-bedroom for about ${formatCurrency(city.costs.rent2br)}/month. At the local living wage, the 1-bedroom rent takes up roughly ${Math.round((city.costs.rent1br / city.livingWage.single.monthly) * 100)}% of a single adult's monthly income.`,
            },
            {
              q: `Is ${city.name} more expensive than the average US city?`,
              a: city.vsNationalAvg.startsWith('+')
                ? `Yes. With a cost index of ${city.costIndex} against a US average of 100, ${city.name} is ${city.vsNationalAvg} more expensive than the national average, which is why its living wage of $${city.livingWage.single.hourly}/hour sits above the national figure.`
                : `No. With a cost index of ${city.costIndex} against a US average of 100, ${city.name} is ${city.vsNationalAvg} compared with the national average, so its living wage of $${city.livingWage.single.hourly}/hour sits below the national figure.`,
            },
          ]}
        />
      </div>
    </>
  )
}
