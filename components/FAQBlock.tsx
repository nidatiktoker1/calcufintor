interface FAQItem {
  q: string
  a: string
}

export default function FAQBlock({ items, heading = 'Frequently Asked Questions' }: { items: FAQItem[]; heading?: string }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  return (
    <section className="mt-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <h2 className="text-2xl font-bold font-heading text-gray-900 mb-4">{heading}</h2>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.q} className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="font-semibold text-gray-900 mb-1">{item.q}</h3>
            <p className="text-gray-600 text-sm leading-6">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
