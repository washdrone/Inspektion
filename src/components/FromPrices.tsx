/** Från-priser exkl. moms. Underlag: skickade och utförda offerter 2026. Ändra beloppen här. Sök även efter beloppen i metadata och i kunskapsbanken, där de står som text. */
const PRICES = [
  { sv: 'Takbesiktning med drönare', en: 'Roof inspection', sizes: [{ sv: 'Tak på ca 1 000 m²', en: 'Roof of about 1,000 m²', from: 11000 }, { sv: 'Tak på ca 10 000 m²', en: 'Roof of about 10,000 m²', from: 45000 }] },
  { sv: 'Fasadbesiktning med drönare', en: 'Facade inspection', sizes: [{ sv: 'Fasad på ca 3 000 m²', en: 'Facade of about 3,000 m²', from: 14000 }, { sv: 'Fasad på ca 7 000 m²', en: 'Facade of about 7,000 m²', from: 30000 }] },
  { sv: 'Termografering av byggnader', en: 'Building thermography', sizes: [{ sv: 'Byggnad med ca 1 000 m² tak och fasad', en: 'Building with about 1,000 m² of roof and facade', from: 12000 }] },
  { sv: 'Termografering av solceller', en: 'Solar panel thermography', sizes: [{ sv: 'Anläggning på ca 500 kWp', en: 'System of about 500 kWp', from: 25000 }] },
  { sv: 'Inspektion av rotorblad', en: 'Rotor blade inspection', sizes: [{ sv: 'Två vindkraftverk', en: 'Two wind turbines', from: 13000 }] },
  { sv: 'LiDAR-skanning', en: 'LiDAR scanning', sizes: [{ sv: 'Område på ca 5 hektar', en: 'Area of about 5 hectares', from: 47000 }] },
] as const

const sek = (n: number) => String(n).replace(/(\d)(?=(\d{3})+$)/g, '$1\u00a0')
const [tak, fasad, termo, sol, vind, lidar] = PRICES
/** Färdiga belopp för löpande text, t.ex. "11 000 kr". */
export const PRICE_SV = {
  takLiten: sek(tak.sizes[0].from) + '\u00a0kr',
  takStor: sek(tak.sizes[1].from) + '\u00a0kr',
  fasadLiten: sek(fasad.sizes[0].from) + '\u00a0kr',
  fasadStor: sek(fasad.sizes[1].from) + '\u00a0kr',
  termo: sek(termo.sizes[0].from) + '\u00a0kr',
  sol: sek(sol.sizes[0].from) + '\u00a0kr',
  vind: sek(vind.sizes[0].from) + '\u00a0kr',
  lidar: sek(lidar.sizes[0].from) + '\u00a0kr',
}

const TEXT = {
  sv: { heading: 'Från-priser', price: (n: string) => `från ${n} kr`, note: 'Alla priser är exklusive moms. Slutpriset beror på uppdraget och vad leveransen ska innehålla, till exempel storlek, plats, metod och typ av rapport. Ni får alltid ett pris i offerten innan något bokas.' },
  en: { heading: 'Prices from', price: (n: string) => `from SEK ${n}`, note: 'All prices exclude VAT. The final price depends on the assignment and what the delivery should include, such as size, location, method and type of report. You always get a price in the quote before anything is booked.' },
}

export function FromPrices({ locale = 'sv' }: { locale?: 'sv' | 'en' }) {
  const t = TEXT[locale]
  const format = (n: number) => String(n).replace(/(\d)(?=(\d{3})+$)/g, locale === 'sv' ? '$1\u00a0' : '$1,')
  return (
    <section className="section-padding">
      <div className="container-content max-w-3xl">
        <h2 className="section-heading text-center">{t.heading}</h2>
        <div className="mt-8 divide-y divide-dark-200 border-y border-dark-200">
          {PRICES.map(item => (
            <div key={item.sv} className="py-5">
              <h3 className="text-lg font-semibold text-dark-900">{item[locale]}</h3>
              <dl className="mt-2 space-y-2">
                {item.sizes.map(size => (
                  <div key={size.sv} className="flex items-baseline justify-between gap-4">
                    <dt className="text-base text-dark-600">{size[locale].replace(/(\d) (\d)/g, '$1\u00a0$2')}</dt>
                    <dd className="whitespace-nowrap text-base font-semibold text-dark-900">{t.price(format(size.from))}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <p className="mt-6 text-base leading-relaxed text-dark-600">{t.note}</p>
      </div>
    </section>
  )
}
