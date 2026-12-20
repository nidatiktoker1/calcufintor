import type { Metadata } from 'next'
import CalculatorCard from '@/components/CalculatorCard'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Financial Calculators USA 2026 | CALCUFINTOR',
  description: 'Free USA financial calculators: living wage, cost of living, salary comparison, tax, rent affordability, hourly to salary, savings rate, dividend, capital gains tax, and ROI tools.',
  alternates: { canonical: 'https://calcufintor.com/calculators' },
  openGraph: { title: 'Financial Calculators USA 2026 | CALCUFINTOR', url: 'https://calcufintor.com/calculators' },
}

const CALCULATORS = [
  {
    title: 'Living Wage Calculator',
    description: 'Find the minimum hourly wage needed to cover basic living expenses for different family types in major US cities.',
    href: '/calculators/living-wage',
    icon: '💰',
    keywords: ['living wage', 'hourly wage', 'basic needs'],
  },
  {
    title: 'Cost of Living Calculator',
    description: 'Compare the cost of living between major US cities. Find out how much more or less you need in a new city.',
    href: '/calculators/cost-of-living',
    icon: '🏙️',
    keywords: ['cost comparison', 'relocation', 'city budget'],
  },
  {
    title: 'Salary Comparison Calculator',
    description: 'Calculate the equivalent salary you need in any US city to maintain your current standard of living.',
    href: '/calculators/salary-comparison',
    icon: '📊',
    keywords: ['salary', 'pay', 'compensation'],
  },
  {
    title: 'Tax Calculator',
    description: 'Estimate your 2026 federal income tax, effective tax rate, take-home pay, and FICA taxes in seconds.',
    href: '/calculators/tax-calculator',
    icon: '🧾',
    keywords: ['income tax', 'federal tax', 'take-home pay'],
  },
  {
    title: 'Rent Affordability Calculator',
    description: 'Find out how much rent you can afford in any US city based on the 30% rule. See which cities fit your budget.',
    href: '/calculators/rent-affordability',
    icon: '🏠',
    keywords: ['rent', 'affordability', '30% rule'],
  },
  {
    title: 'Hourly to Salary',
    description: 'Convert any hourly wage to annual, monthly, weekly, and daily pay. Adjust hours per week and weeks per year.',
    href: '/calculators/hourly-to-salary',
    icon: '⏰',
    keywords: ['hourly rate', 'annual salary', 'wage conversion'],
  },
  {
    title: 'Savings Rate Calculator',
    description: 'Calculate your savings rate, monthly savings, and estimated years to retirement using the 4% rule.',
    href: '/calculators/savings-rate',
    icon: '📈',
    keywords: ['savings rate', 'FIRE', 'retirement'],
  },
  {
    title: 'Dividend Calculator',
    description: 'Calculate dividend income, yield, and DRIP growth. See monthly payouts and projected income over time.',
    href: '/calculators/dividend-calculator',
    icon: '💵',
    keywords: ['dividend income', 'dividend yield', 'DRIP'],
  },
  {
    title: 'Capital Gains Tax Calculator',
    description: 'Estimate 2026 federal capital gains tax at 0%, 15%, or 20% long-term rates, plus short-term tax and NIIT.',
    href: '/calculators/capital-gains-tax-calculator',
    icon: '📉',
    keywords: ['capital gains', 'long-term gains', 'NIIT'],
  },
  {
    title: 'ROI Calculator',
    description: 'Calculate return on investment, net profit, money multiple, and annualized ROI including costs and fees.',
    href: '/calculators/roi-calculator',
    icon: '🎯',
    keywords: ['return on investment', 'annualized ROI', 'net profit'],
  },
  {
    title: 'Cap Rate Calculator',
    description: 'Calculate the capitalization rate, NOI, and gross rental yield of a rental property from price, rent, vacancy, and expenses.',
    href: '/calculators/cap-rate-calculator',
    icon: '🏠',
    keywords: ['cap rate', 'capitalization rate', 'NOI', 'rental property'],
  },
  {
    title: 'Credit Card Payoff Calculator',
    description: 'See how long it takes to pay off a credit card balance at your APR and monthly payment, plus total interest.',
    href: '/calculators/credit-card-payoff-calculator',
    icon: '💳',
    keywords: ['credit card payoff', 'debt payoff', 'APR', 'minimum payment'],
  },
  {
    title: 'Boat Loan Calculator',
    description: 'Calculate your monthly boat loan payment, total interest, and all-in cost from price, down payment, APR, and term.',
    href: '/calculators/boat-loan-calculator',
    icon: '⛵',
    keywords: ['boat loan', 'boat payment', 'marine loan', 'boat financing'],
  },
  {
    title: 'APY Calculator',
    description: 'Convert any interest rate and compounding frequency into APY, with interest earned and ending balance on your deposit.',
    href: '/calculators/apy-calculator',
    icon: '📈',
    keywords: ['APY', 'annual percentage yield', 'compound interest', 'savings'],
  },
  {
    title: 'TVM Calculator',
    description: 'Time value of money: grow a starting amount plus monthly contributions and see future value, growth, and doubling time.',
    href: '/calculators/tvm-calculator',
    icon: '⏳',
    keywords: ['TVM', 'time value of money', 'future value', 'present value'],
  },
  {
    title: 'Debt-to-Income Ratio Calculator',
    description: 'Calculate front-end and back-end DTI, compare with the 28/36 rule and lender limits, and see your guideline maximums.',
    href: '/calculators/debt-to-income-calculator',
    icon: '⚖️',
    keywords: ['debt to income', 'DTI ratio', '28/36 rule', 'mortgage'],
  },
  {
    title: 'Take Home Pay Calculator',
    description: 'Calculate 2026 take home pay and net pay per month, biweekly, and weekly after federal tax, FICA, and state tax.',
    href: '/calculators/take-home-pay-calculator',
    icon: '🧾',
    keywords: ['take home pay', 'net pay', 'paycheck', 'after tax'],
  },
  {
    title: 'Texas Paycheck Calculator',
    description: 'Calculate your 2026 Texas paycheck and take home pay. No state income tax, only federal tax and FICA.',
    href: '/calculators/texas-paycheck-calculator',
    icon: '⭐',
    keywords: ['texas paycheck', 'texas take home pay', 'no state tax'],
  },
  {
    title: 'Gas Calculator',
    description: 'Calculate trip gas cost from distance, MPG, and gas price, with gallons needed and cost per mile.',
    href: '/calculators/gas-calculator',
    icon: '⛽',
    keywords: ['gas cost', 'trip cost', 'fuel cost', 'MPG'],
  },
  {
    title: 'Annual Income Calculator',
    description: 'Convert hourly wage to annual income with monthly, biweekly, weekly, and daily gross pay.',
    href: '/calculators/annual-income-calculator',
    icon: '💵',
    keywords: ['annual income', 'hourly to annual', 'yearly pay'],
  },
  {
    title: 'Discount Calculator',
    description: 'Calculate percent off any price: sale price, amount saved, and final price with sales tax.',
    href: '/calculators/discount-calculator',
    icon: '🏷️',
    keywords: ['discount', 'percent off', 'sale price', 'you save'],
  },
  {
    title: 'Gold Calculator',
    description: 'Calculate gold melt value by weight, karat purity, and spot price before you sell.',
    href: '/calculators/gold-calculator',
    icon: '🥇',
    keywords: ['gold value', 'melt value', 'karat', 'scrap gold'],
  },
  {
    title: 'California Paycheck Calculator',
    description: 'Calculate 2026 California take home pay after federal tax, CA state tax, SDI, and FICA.',
    href: '/calculators/california-paycheck-calculator',
    icon: '🌴',
    keywords: ['california paycheck', 'ca take home pay', 'ca sdi'],
  },
  {
    title: '2023 Tax Calculator',
    description: 'Calculate 2023 federal income tax with 2023 brackets and standard deduction.',
    href: '/calculators/2023-tax-calculator',
    icon: '🗓️',
    keywords: ['2023 tax', '2023 brackets', 'late return'],
  },
  {
    title: 'Lottery Calculator',
    description: 'Compare lottery lump sum vs annuity payout after federal and state tax.',
    href: '/calculators/lottery-calculator',
    icon: '🎟️',
    keywords: ['lottery payout', 'lump sum', 'jackpot after tax'],
  },
  {
    title: 'Florida Paycheck Calculator',
    description: 'Calculate 2026 Florida take home pay. No state income tax, only federal tax and FICA.',
    href: '/calculators/florida-paycheck-calculator',
    icon: '☀️',
    keywords: ['florida paycheck', 'fl take home pay', 'no state tax'],
  },
  {
    title: 'Stock Calculator',
    description: 'Calculate stock profit, return percentage, and break-even price including commissions.',
    href: '/calculators/stock-calculator',
    icon: '📈',
    keywords: ['stock profit', 'stock return', 'break even'],
  },
  {
    title: 'Income Calculator',
    description: 'Add salary, side, rental, and other income to see total annual and monthly income.',
    href: '/calculators/income-calculator',
    icon: '💵',
    keywords: ['total income', 'annual income', 'monthly income'],
  },
  {
    title: 'eBay Fee Calculator',
    description: 'Calculate eBay final value fees, payout, and profit by category at 2026 rates.',
    href: '/calculators/ebay-fee-calculator',
    icon: '🛒',
    keywords: ['ebay fees', 'final value fee', 'ebay profit'],
  },
  {
    title: 'CPM Calculator',
    description: 'Calculate cost per 1,000 impressions from campaign cost and impressions.',
    href: '/calculators/cpm-calculator',
    icon: '📣',
    keywords: ['cpm', 'cost per mille', 'ad impressions'],
  },
  {
    title: 'Bitcoin Calculator',
    description: 'Convert BTC to USD and USD to BTC at any price, with satoshis included.',
    href: '/calculators/bitcoin-calculator',
    icon: '₿',
    keywords: ['bitcoin', 'btc to usd', 'satoshi'],
  },
  {
    title: 'Dave Ramsey Retirement Calculator',
    description: 'Project your nest egg investing 15% of income in growth stock mutual funds.',
    href: '/calculators/dave-ramsey-retirement-calculator',
    icon: '🌴',
    keywords: ['ramsey retirement', 'baby step 4', 'nest egg'],
  },
  {
    title: 'Ohio Paycheck Calculator',
    description: 'Ohio take home pay with the 2026 flat 2.75% state tax.',
    href: '/calculators/ohio-paycheck-calculator',
    icon: '🌰',
    keywords: ['ohio paycheck', 'ohio tax', 'take home pay'],
  },
  {
    title: 'Crypto Calculator',
    description: 'Crypto profit, loss, ROI, and break-even price for any coin.',
    href: '/calculators/crypto-calculator',
    icon: '🪙',
    keywords: ['crypto profit', 'crypto roi', 'break even'],
  },
  {
    title: 'Savings Bond Calculator',
    description: 'Series I and EE bond value at current TreasuryDirect rates.',
    href: '/calculators/savings-bond-calculator',
    icon: '🏦',
    keywords: ['i bond', 'ee bond', 'treasurydirect'],
  },
  {
    title: 'Lottery Tax Calculator',
    description: 'Federal and state tax on lottery winnings at 2026 brackets.',
    href: '/calculators/lottery-tax-calculator',
    icon: '🎟️',
    keywords: ['lottery tax', 'winnings tax', '24% withholding'],
  },
  {
    title: 'Hourly Paycheck Calculator',
    description: 'Weekly and annual pay from hourly wage with overtime.',
    href: '/calculators/hourly-paycheck-calculator',
    icon: '⏰',
    keywords: ['hourly paycheck', 'overtime pay', 'weekly pay'],
  },
  {
    title: 'Annual Salary Calculator',
    description: 'Convert any pay schedule into annual salary.',
    href: '/calculators/annual-salary-calculator',
    icon: '💼',
    keywords: ['annual salary', 'salary conversion', 'yearly pay'],
  },
  {
    title: 'XRP Calculator',
    description: 'Convert XRP to USD and USD to XRP at any price.',
    href: '/calculators/xrp-calculator',
    icon: '✖️',
    keywords: ['xrp to usd', 'xrp converter', 'ripple'],
  },
  {
    title: 'VA Disability Calculator',
    description: 'Monthly VA disability pay by rating and dependents, 2027 rates.',
    href: '/calculators/va-disability-calculator',
    icon: '🎖️',
    keywords: ['va disability', 'va rating', 'veteran pay'],
  },
]

export default function CalculatorsPage() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Calculators' }]} />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          USA Financial Calculators 2026
        </h1>
        <p className="text-gray-600 mb-10 max-w-2xl">
          {CALCULATORS.length} free tools for understanding living costs, comparing cities, planning salaries, and building wealth.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CALCULATORS.map(calc => (
            <CalculatorCard key={calc.href} {...calc} />
          ))}
        </div>
      </div>
    </>
  )
}
