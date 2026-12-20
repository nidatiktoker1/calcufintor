import Link from 'next/link'
import { usaData } from '@/data/usa'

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

const COUNTRIES = [
  { label: '🇺🇸 United States', href: '/countries/usa' },
  { label: '🇨🇦 Canada', href: '/countries/canada' },
  { label: '🇬🇧 United Kingdom', href: '/countries/uk' },
  { label: '🇦🇺 Australia', href: '/countries/australia' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#1a1a2e] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold font-heading text-primary mb-2">CALCUFINTOR</h3>
            <p className="text-gray-400 text-sm mb-3">Calculate Your Financial Future, Everywhere</p>
            <p className="text-gray-500 text-xs">
              Free financial calculators for USA, Canada, UK, and Australia.
            </p>
            <Link href="/blog" className="text-primary hover:text-blue-300 text-sm transition-colors font-medium inline-block mt-3">
              Read our Blog →
            </Link>
          </div>

          {/* Calculators */}
          <div>
            <h4 className="font-semibold text-gray-200 mb-3">Calculators</h4>
            <ul className="space-y-2">
              {CALCULATORS.map(c => (
                <li key={c.href}>
                  <Link href={c.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Countries */}
          <div>
            <h4 className="font-semibold text-gray-200 mb-3">Countries</h4>
            <ul className="space-y-2 mb-4">
              {COUNTRIES.map(c => (
                <li key={c.href}>
                  <Link href={c.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* US Cities */}
          <div>
            <h4 className="font-semibold text-gray-200 mb-3">Popular US Cities</h4>
            <ul className="space-y-2">
              {usaData.cities.slice(0, 8).map(city => (
                <li key={city.id}>
                  <Link href={`/countries/usa/${city.id}`} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {city.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/countries/usa" className="text-primary hover:text-blue-300 text-sm transition-colors font-medium">
                  View all 25 cities →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-700 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-gray-500 text-sm">© {year} CALCUFINTOR. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/about" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">About</Link>
            <Link href="/privacy-policy" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">Privacy</Link>
            <Link href="/terms-of-service" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
