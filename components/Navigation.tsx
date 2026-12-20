'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { usaData } from '@/data/usa'

const COUNTRIES = [
  { id: 'usa', label: '🇺🇸 United States', href: '/countries/usa' },
  { id: 'canada', label: '🇨🇦 Canada', href: '/countries/canada' },
  { id: 'uk', label: '🇬🇧 United Kingdom', href: '/countries/uk' },
  { id: 'australia', label: '🇦🇺 Australia', href: '/countries/australia' },
]

const CALCULATORS = [
  { label: 'Living Wage', href: '/calculators/living-wage' },
  { label: 'Cost of Living', href: '/calculators/cost-of-living' },
  { label: 'Salary Comparison', href: '/calculators/salary-comparison' },
  { label: 'Tax Calculator', href: '/calculators/tax-calculator' },
  { label: 'Rent Affordability', href: '/calculators/rent-affordability' },
  { label: 'Hourly to Salary', href: '/calculators/hourly-to-salary' },
  { label: 'Savings Rate', href: '/calculators/savings-rate' },
  { label: 'Dividend Calculator', href: '/calculators/dividend-calculator' },
  { label: 'Capital Gains Tax', href: '/calculators/capital-gains-tax-calculator' },
  { label: 'ROI Calculator', href: '/calculators/roi-calculator' },
  { label: 'Cap Rate Calculator', href: '/calculators/cap-rate-calculator' },
  { label: 'Credit Card Payoff Calculator', href: '/calculators/credit-card-payoff-calculator' },
  { label: 'Boat Loan Calculator', href: '/calculators/boat-loan-calculator' },
  { label: 'APY Calculator', href: '/calculators/apy-calculator' },
  { label: 'TVM Calculator', href: '/calculators/tvm-calculator' },
  { label: 'Debt-to-Income Calculator', href: '/calculators/debt-to-income-calculator' },
  { label: 'Take Home Pay Calculator', href: '/calculators/take-home-pay-calculator' },
  { label: 'Texas Paycheck Calculator', href: '/calculators/texas-paycheck-calculator' },
  { label: 'Gas Calculator', href: '/calculators/gas-calculator' },
  { label: 'Annual Income Calculator', href: '/calculators/annual-income-calculator' },
  { label: 'Discount Calculator', href: '/calculators/discount-calculator' },
  { label: 'Gold Calculator', href: '/calculators/gold-calculator' },
  { label: 'California Paycheck Calculator', href: '/calculators/california-paycheck-calculator' },
  { label: '2023 Tax Calculator', href: '/calculators/2023-tax-calculator' },
  { label: 'Lottery Calculator', href: '/calculators/lottery-calculator' },
  { label: 'Florida Paycheck Calculator', href: '/calculators/florida-paycheck-calculator' },
  { label: 'Stock Calculator', href: '/calculators/stock-calculator' },
  { label: 'Income Calculator', href: '/calculators/income-calculator' },
  { label: 'eBay Fee Calculator', href: '/calculators/ebay-fee-calculator' },
  { label: 'CPM Calculator', href: '/calculators/cpm-calculator' },
  { label: 'Bitcoin Calculator', href: '/calculators/bitcoin-calculator' },
  { label: 'Dave Ramsey Retirement Calculator', href: '/calculators/dave-ramsey-retirement-calculator' },
  { label: 'Ohio Paycheck Calculator', href: '/calculators/ohio-paycheck-calculator' },
  { label: 'Crypto Calculator', href: '/calculators/crypto-calculator' },
  { label: 'Savings Bond Calculator', href: '/calculators/savings-bond-calculator' },
  { label: 'Lottery Tax Calculator', href: '/calculators/lottery-tax-calculator' },
  { label: 'Hourly Paycheck Calculator', href: '/calculators/hourly-paycheck-calculator' },
  { label: 'Annual Salary Calculator', href: '/calculators/annual-salary-calculator' },
  { label: 'XRP Calculator', href: '/calculators/xrp-calculator' },
  { label: 'VA Disability Calculator', href: '/calculators/va-disability-calculator' },
]

export default function Navigation() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [calcOpen, setCalcOpen] = useState(false)
  const [countriesOpen, setCountriesOpen] = useState(false)

  const isActive = (href: string) =>
    pathname === href ? 'text-primary font-semibold' : 'text-gray-700'

  return (
    <nav role="navigation" className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-primary font-heading" aria-label="CALCUFINTOR home">
            CALCUFINTOR
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className={`hover:text-primary transition-colors text-sm ${isActive('/')}`}>Home</Link>
            <Link href="/blog" className={`hover:text-primary transition-colors text-sm ${isActive('/blog')}`}>Blog</Link>

            {/* Calculators dropdown */}
            <div className="relative" onMouseEnter={() => setCalcOpen(true)} onMouseLeave={() => setCalcOpen(false)}>
              <button className="text-gray-700 hover:text-primary transition-colors text-sm flex items-center gap-1">
                Calculators
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {calcOpen && (
                <div className="absolute top-full left-0 mt-1 w-52 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50">
                  {CALCULATORS.map(c => (
                    <Link key={c.href} href={c.href} className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-primary transition-colors">
                      {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Countries dropdown */}
            <div className="relative" onMouseEnter={() => setCountriesOpen(true)} onMouseLeave={() => setCountriesOpen(false)}>
              <button className="text-gray-700 hover:text-primary transition-colors text-sm flex items-center gap-1">
                Countries
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {countriesOpen && (
                <div className="absolute top-full right-0 mt-1 w-52 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50">
                  {COUNTRIES.map(c => (
                    <Link key={c.id} href={c.href} className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-primary transition-colors">
                      {c.label}
                    </Link>
                  ))}
                  <div className="border-t border-gray-100 mt-1 pt-1">
                    <p className="px-4 py-1 text-xs text-gray-400 font-semibold uppercase tracking-wider">US Cities</p>
                    {usaData.cities.slice(0, 5).map(city => (
                      <Link key={city.id} href={`/countries/usa/${city.id}`} className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-primary transition-colors">
                        {city.name}, {city.state}
                      </Link>
                    ))}
                    <Link href="/countries/usa" className="block px-4 py-2 text-sm text-primary font-medium hover:bg-blue-50 transition-colors">
                      View all 25 cities →
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-primary"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-gray-200 py-3 max-h-96 overflow-y-auto">
            <div className="flex flex-col gap-1">
              <Link href="/" className="block px-4 py-2 text-gray-700 hover:text-primary hover:bg-blue-50 rounded-md text-sm">Home</Link>
              <Link href="/blog" className="block px-4 py-2 text-gray-700 hover:text-primary hover:bg-blue-50 rounded-md text-sm">Blog</Link>

              <p className="px-4 py-1 text-xs text-gray-400 font-semibold uppercase tracking-wider mt-2">Calculators</p>
              {CALCULATORS.map(c => (
                <Link key={c.href} href={c.href} className="block px-6 py-2 text-sm text-gray-700 hover:text-primary hover:bg-blue-50 rounded-md">
                  {c.label}
                </Link>
              ))}

              <p className="px-4 py-1 text-xs text-gray-400 font-semibold uppercase tracking-wider mt-2">Countries</p>
              {COUNTRIES.map(c => (
                <Link key={c.id} href={c.href} className="block px-6 py-2 text-sm text-gray-700 hover:text-primary hover:bg-blue-50 rounded-md">
                  {c.label}
                </Link>
              ))}

              <p className="px-4 py-1 text-xs text-gray-400 font-semibold uppercase tracking-wider mt-2">US Cities</p>
              {usaData.cities.slice(0, 10).map(city => (
                <Link key={city.id} href={`/countries/usa/${city.id}`} className="block px-6 py-2 text-sm text-gray-700 hover:text-primary hover:bg-blue-50 rounded-md">
                  {city.name}, {city.state}
                </Link>
              ))}
              <Link href="/countries/usa" className="block px-6 py-2 text-sm text-primary font-medium hover:bg-blue-50 rounded-md">
                View all 25 cities →
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
