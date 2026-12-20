import type { Metadata } from 'next'
import SavingsBondCalc from '@/components/SavingsBondCalc'
import Breadcrumb from '@/components/Breadcrumb'

export const metadata: Metadata = {
  title: 'Savings Bond Calculator: I Bond and EE Bond | CALCUFINTOR',
  description:
    'Calculate Series I and EE savings bond value and interest at current TreasuryDirect rates, including the early redemption penalty.',
  alternates: { canonical: 'https://calcufintor.com/calculators/savings-bond-calculator' },
  openGraph: {
    title: 'Savings Bond Calculator: I Bond and EE Bond | CALCUFINTOR',
    url: 'https://calcufintor.com/calculators/savings-bond-calculator',
  },
}

const FAQS = [
  {
    question: 'What is the current I bond rate?',
    answer:
      'I bonds bought from November 2026 to April 2027 earn 5.51% for the first six months, combining a 1.40% fixed rate with inflation. The inflation part resets every six months, so your rate changes over time.',
  },
  {
    question: 'How much will a $10,000 I bond be worth in 5 years?',
    answer:
      'If the 5.51% rate stayed the same, about $13,123, earning $3,123 interest. In reality the inflation rate resets twice a year, so the final value will differ. After 5 years there is no early penalty.',
  },
  {
    question: 'I bond vs EE bond: which is better?',
    answer:
      'I bonds protect against inflation and currently pay more (5.51%). EE bonds pay a fixed 2.90% but are guaranteed to double in value at 20 years, an effective 3.53% if held that long. I bonds suit shorter holds, EE bonds only make sense held the full 20 years.',
  },
  {
    question: 'When can I cash a savings bond?',
    answer:
      'Not in the first 12 months. Cashing between 1 and 5 years loses the last 3 months of interest. After 5 years there is no penalty, and bonds earn interest for up to 30 years.',
  },
  {
    question: 'How much can I buy and where?',
    answer:
      'Up to $10,000 per person per year in electronic I bonds and $10,000 in EE bonds, bought only through TreasuryDirect.gov, starting from $25.',
  },
  {
    question: 'Are savings bonds taxed?',
    answer:
      'Interest is subject to federal income tax but exempt from state and local tax. You can defer federal tax until you cash the bond, and interest may be tax-free if used for qualified education expenses.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Savings Bond Calculator',
  url: 'https://calcufintor.com/calculators/savings-bond-calculator',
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

const EXAMPLES = [
  { bond: '$10,000 I bond, 1 year at 5.51%', value: '$10,559' },
  { bond: '$10,000 I bond, 5 years at 5.51%', value: '$13,123' },
  { bond: '$1,000 I bond, 10 years at 5.51%', value: '$1,722' },
  { bond: '$10,000 EE bond, 20 years (guaranteed)', value: '$20,000' },
]

export default function SavingsBondCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Calculators', href: '/calculators' },
            { label: 'Savings Bond Calculator' },
          ]}
        />
        <h1 className="text-3xl sm:text-4xl font-bold font-heading text-gray-900 mb-3">
          Savings Bond Calculator: I Bond and EE Bond
        </h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Project Series I and EE savings bond value at current TreasuryDirect rates, with interest
          earned and the early redemption penalty shown.
        </p>

        <div className="mb-10">
          <SavingsBondCalc />
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Worked Example</h2>
          <p>
            A $10,000 I bond at the current 5.51% rate, held 5 years with the rate unchanged, grows
            to about $13,123. That is $3,123 of interest, free of state tax, and cashing at 5 years
            avoids the 3-month interest penalty.
          </p>
          <p>
            An EE bond at 2.90% grows slower, but Treasury guarantees it doubles at 20 years: $10,000
            becomes at least $20,000 if you hold the full term.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">Savings Bond Examples</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-2 sm:px-4 py-3">Bond</th>
                  <th className="text-left px-2 sm:px-4 py-3">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {EXAMPLES.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-2 sm:px-4 py-3 font-bold text-primary">{row.bond}</td>
                    <td className="px-2 sm:px-4 py-3 text-gray-700">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">I bond projections assume the current rate continues.</p>
        </div>

        <div className="text-gray-700 space-y-3 mb-10">
          <h2 className="text-2xl font-bold font-heading text-gray-900">Compare Safe Savings</h2>
          <p>
            Compare with bank yields using the{' '}
            <a href="/calculators/apy-calculator" className="text-primary hover:underline">
              APY Calculator
            </a>{' '}
            and plan long-term growth with the{' '}
            <a href="/calculators/tvm-calculator" className="text-primary hover:underline">
              TVM Calculator
            </a>
            .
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
              <a href="/calculators/apy-calculator" className="text-primary hover:underline">
                APY Calculator
              </a>{' '}
              for bank savings yields
            </li>
            <li>
              <a href="/calculators/tvm-calculator" className="text-primary hover:underline">
                TVM Calculator
              </a>{' '}
              for future value
            </li>
            <li>
              <a href="/calculators/dividend-calculator" className="text-primary hover:underline">
                Dividend Calculator
              </a>{' '}
              for income investing
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
