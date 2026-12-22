/** Från-priser exkl. moms. Underlag: skickade och utförda offerter 2026. Ändra beloppen bara här. */
const PRICES = [
  { sv: 'Takinspektion', en: 'Roof inspection', from: 11000 },
  { sv: 'Inspektion av rotorblad', en: 'Rotor blade inspection', from: 13000 },
  { sv: 'Fasadinspektion', en: 'Facade inspection', from: 14000 },
  { sv: 'Termografering av solceller', en: 'Solar panel thermography', from: 25000 },
  { sv: 'LiDAR-skanning', en: 'LiDAR scanning', from: 47000 },
] as const

const TEXT = {
  sv: { heading: 'Från-priser', price: (n: string) => `från ${n} kr`, note: 'Alla priser är exklusive moms. Slutpriset beror på uppdraget och vad leveransen ska innehålla, till exempel yta, plats, metod och typ av rapport. Ni får alltid ett pris i offerten innan något bokas.' },
  en: { heading: 'Prices from', price: (n: string) => `from SEK ${n}`, note: 'All prices exclude VAT. The final price depends on the assignment and what the delivery should include, such as area, location, method and type of report. You always get a price in the quote before anything is booked.' },
}

export function FromPrices({ locale = 'sv' }: { locale?: 'sv' | 'en' }) {
  const t = TEXT[locale]
  const format = (n: number) => String(n).replace(/(\d)(?=(\d{3})+$)/g, locale === 'sv' ? '$1\u00a0' : '$1,')
  return (
    <section className="section-padding">
      <div className="container-content max-w-3xl">
        <h2 className="section-heading text-center">{t.heading}</h2>
        <dl className="mt-8 divide-y divide-dark-200 border-y border-dark-200">
          {PRICES.map(item => (
            <div key={item.sv} className="flex items-baseline justify-between gap-4 py-4">
              <dt className="text-base text-dark-900">{item[locale]}</dt>
              <dd className="whitespace-nowrap text-base font-semibold text-dark-900">{t.price(format(item.from))}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-base leading-relaxed text-dark-600">{t.note}</p>
      </div>
    </section>
  )
}
