import type { Metadata } from 'next'
import Link from 'next/link'
import { createMetadata } from '@/lib/metadata'
import { cityPath } from '@/lib/cities'
import { CITY_REGIONS } from '@/lib/city-links'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { CtaBand } from '@/components/CtaBand'

export const metadata: Metadata = createMetadata({
  title: 'Orter där vi arbetar – från Malmö till Luleå',
  description: 'Hitta er ort. Vi besiktar tak och fasader och mäter in mark i hela Sverige. Läs om hustyper, klimat och pris på 28 orter.',
  path: '/platser',
})

export default function OrterPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Hem', url: '/' }, { name: 'Orter', url: '/platser' }]} />
      <div className="section-padding"><div className="container-content mx-auto max-w-4xl">
        <h1 className="text-heading-lg sm:text-display">Orter där vi arbetar</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-dark-600">Vi tar uppdrag i hela landet. Välj er ort för att läsa vad tak och fasader brukar utsättas för just där. Saknas orten kommer vi ändå, skicka bara adressen.</p>
        <div className="mt-12 space-y-12">
          {CITY_REGIONS.map(region => (
            <section key={region.name}>
              <h2 className="section-heading">{region.name}</h2>
              <ul className="mt-5 grid gap-x-8 border-t border-dark-200 sm:grid-cols-2">
                {region.cities.map(city => (
                  <li key={city.slug} className="border-b border-dark-200 py-4">
                    <Link href={cityPath(city.slug)} className="link-inline font-semibold">Takbesiktning i {city.name}</Link>
                    <p className="mt-1 text-sm text-dark-600">Även {city.near}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div></div>
      <CtaBand headline="Finns inte er ort med?" description="Skicka adressen och vad ni behöver hjälp med. Pris och eventuell resa står i offerten." ctaLabel="Begär offert" ctaHref="/kontakt" />
    </>
  )
}
