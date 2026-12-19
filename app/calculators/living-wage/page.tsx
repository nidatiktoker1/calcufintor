import type { Metadata } from 'next'
import LivingWageCalc from '@/components/LivingWageCalc'
import CityCompareTable from '@/components/CityCompareTable'
import Breadcrumb from '@/components/Breadcrumb'
import { usaData } from '@/data/usa'
import FAQBlock from '@/components/FAQBlock'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'MIT Living Wage Calculator 2026 — Living Wage by City and Family Size',
  description: 'MIT living wage calculator for US cities by family type. Compare hourly, monthly, and annual living wages across New York, LA, Chicago, Houston, Phoenix.',
  alternates: { canonical: 'https://calcufintor.com/calculators/living-wage' },
  openGraph: {
    title: 'MIT Living Wage Calculator 2026 — Living Wage by City and Family Size',
    url: 'https://calcufintor.com/calculators/living-wage',
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'MIT Living Wage Calculator 2026',
  url: 'https://calcufintor.com/calculators/living-wage',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Web',
  description: 'Calculate the living wage for US cities by family type',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

export default function LivingWagePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb items={[
          { label: 'Home', href: '/' },
          { label: 'Calculators', href: '/calculators' },
          { label: 'Living Wage' },
        ]} />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          MIT Living Wage Calculator USA 2026
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Find the minimum hourly wage needed to cover basic living expenses for different family types in major US cities.
          Updated with {new Date().getFullYear()} cost data.
        </p>

        <div className="mb-10">
          <LivingWageCalc />
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">
            Living Wage by City — Quick Reference
          </h2>
          <CityCompareTable cities={usaData.cities} />
        </div>

        <div className="prose max-w-none text-gray-700">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-3">What Is a Living Wage?</h2>
          <p className="mb-3">
            A living wage is the minimum income necessary for a worker to meet their basic needs — including
            housing, food, healthcare, transportation, and childcare. Unlike the federal minimum wage of
            ${usaData.country.minWage}/hour, a living wage reflects the actual cost of living in a specific location.
          </p>
          <p className="mb-3">
            The national average living wage for a single adult is approximately $
            {usaData.country.livingWage.single.hourly}/hour (${usaData.country.livingWage.single.annual.toLocaleString()}/year),
            but this varies dramatically by city. In{' '}
            <Link href="/countries/usa/new-york" className="text-primary font-medium hover:underline">
              New York City
            </Link>
            , a single adult needs over $36/hour — nearly 5x the federal minimum wage.
          </p>
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-3 mt-6">How We Calculate Living Wage</h2>
          <p className="mb-3">
            Our calculations are based on MIT&apos;s Living Wage framework, adjusted for current local
            cost-of-living data including rent, food, transportation, healthcare, and childcare costs.
            Wages are calculated for a standard 2,080 work hours per year (40 hours/week, 52 weeks).
          </p>
          <p>
            Rent is usually the biggest part of that budget, so check what you can actually afford with our{' '}
            <Link href="/calculators/rent-affordability" className="text-primary font-medium hover:underline">
              rent affordability calculator
            </Link>
            . Planning a move? Compare cities with the{' '}
            <Link href="/calculators/cost-of-living" className="text-primary font-medium hover:underline">
              cost of living calculator
            </Link>
            , and see what you keep after federal tax with the{' '}
            <Link href="/calculators/tax-calculator" className="text-primary font-medium hover:underline">
              income tax calculator
            </Link>
            .
          </p>
        </div>

        <FAQBlock
          items={[
            {
              q: 'What is a living wage?',
              a: `A living wage is the minimum hourly income needed to cover basic living costs — housing, food, healthcare, transport and childcare — in a specific place. The US national average for a single adult is about $${usaData.country.livingWage.single.hourly}/hour, but it ranges from under $18/hour in the cheapest major cities to over $43/hour in San Francisco.`,
            },
            {
              q: 'How is the living wage calculated?',
              a: 'We follow the MIT Living Wage framework: add up typical local costs (rent, food, transportation, healthcare, childcare and other necessities) for each household type, then convert the annual total into an hourly wage over 2,080 work hours per year.',
            },
            {
              q: 'What is the difference between the living wage and the minimum wage?',
              a: `The federal minimum wage is $${usaData.country.minWage}/hour and has not changed since 2009. The living wage is not a law — it is the amount a worker actually needs to live on in their city, which is two to five times the federal minimum in most major US cities.`,
            },
            {
              q: 'Which US city has the highest living wage?',
              a: 'San Francisco, at about $43/hour for a single adult, followed by New York City at about $36/hour. The cheapest major cities in our data are Memphis and Detroit, at about $18/hour.',
            },
            {
              q: 'How much does a family need to earn to live in New York City?',
              a: 'On our 2026 estimates, a single adult in New York City needs $36.12/hour ($75,120/year). A couple with one worker needs $72.24/hour, and a single parent with one child needs $65.50/hour, mainly because of rent and childcare costs.',
            },
          ]}
        />
      </div>
    </>
  )
}
