import Link from 'next/link'
import { faqSchema, regionalServiceSchemaSv } from '@/lib/schema'
import { cityPath, type City } from '@/lib/cities'
import { nearbyCities } from '@/lib/city-links'
import { Hero } from './Hero'
import { TrustBar } from './TrustBar'
import { CtaBand } from './CtaBand'
import { Breadcrumbs } from './Breadcrumbs'
import { Block } from './ArticleBody'
import { PRICE_SV } from './FromPrices'

const PHOTO = {
  storstad: { key: 'commercial', alt: 'Drönarbild av ett stort plåttak på en kontorsbyggnad' },
  kust: { key: '24', alt: 'Drönarbild av hus vid kusten' },
  inland: { key: '16', alt: 'Närbild av en betongfasad med fönsterband, tagen från drönare' },
} as const

const TRUST = {
  storstad: ['Certifierad termograför', 'EASA-certifierade fjärrpiloter', 'Ansvarsförsäkrade'],
  kust: ['Bilder av varje väderstreck', 'EASA-certifierade fjärrpiloter', 'Ansvarsförsäkrade'],
  inland: ['Tak och fasad vid samma besök', 'EASA-certifierade fjärrpiloter', 'Ansvarsförsäkrade'],
} as const

const CTA = {
  storstad: 'Skicka adressen och ungefärlig takyta. Pris och tidplan får ni i offerten.',
  kust: 'Berätta om huset och hur nära vattnet det ligger. Vi svarar med ett pris.',
  inland: 'Skriv vilka byggnader det gäller, så räknar vi på alla samtidigt.',
} as const

const TITLE = { storstad: 'med drönare – pris', kust: '– tak och fasad', inland: 'med drönare' } as const
export const cityTitle = (c: City) => `Takbesiktning ${c.name} ${TITLE[c.layout]}`

function Text({ h, t, className = '' }: { h: string; t: string[]; className?: string }) {
  return (
    <div className={className}>
      <h2 className="section-heading">{h}</h2>
      {t.map(text => <Block key={text} block={{ type: 'p', text }} />)}
    </div>
  )
}

function Services({ city }: { city: City }) {
  // Menyn har redan alla tjänster. Här visas bara det som passar upplägget.
  const links = ({
    storstad: [
      ['/tjanster/fasadinspektion', 'Pris på fasadbesiktning'],
      ['/tjanster/dronarinmatning', 'Inmätning av mark och byggen'],
      ['/tjanster/fotogrammetri-3d-modell', 'Punktmoln och 3D-modell'],
    ],
    kust: [
      ['/tjanster/fasadinspektion', 'Så bedöms en fasad'],
      ['/tjanster/fuktinspektion', 'Taket läcker'],
    ],
    inland: [
      ['/tjanster/termisk-inspektion', 'Värmekamera på hus'],
      ['/tjanster/dronarinmatning', 'Mäta in en tomt'],
    ],
  } as const)[city.layout]
  return (
    <div>
      <h2 className="section-heading">Fler tjänster i {city.name}</h2>
      <ul className="mt-5 flex flex-wrap gap-2">
        {links.map(([href, label]) => (
          <li key={href}><Link href={href} className="block rounded-lg border border-dark-200 bg-white px-4 py-2 text-sm font-semibold text-brand-700 hover:border-brand-500">{label}</Link></li>
        ))}
      </ul>
      <p className="mt-5 text-dark-600">Vi arbetar även i {city.near}.</p>
      <h3 className="mt-8 text-xl font-semibold text-dark-900">Närmaste orter</h3>
      <ul className="mt-3 space-y-2">
        {nearbyCities(city.slug).map(c => <li key={c.slug}><Link href={cityPath(c.slug)} className="link-inline">Takbesiktning i {c.name}</Link></li>)}
      </ul>
    </div>
  )
}

/** Storstad: pris först, sedan husen. */
function Storstad({ city }: { city: City }) {
  const rows = [['Tak på cirka 1 000 m²', PRICE_SV.takLiten], ['Tak på cirka 10 000 m²', PRICE_SV.takStor], ['Fasad på cirka 3 000 m²', PRICE_SV.fasadLiten]]
  return (
    <div className="section-padding"><div className="container-content mx-auto max-w-3xl space-y-12">
      <div>
        <h2 className="section-heading">Pris på takbesiktning i {city.name}</h2>
        <dl className="mt-5 divide-y divide-dark-200 border-y border-dark-200">
          {rows.map(([size, price]) => (
            <div key={size} className="flex items-baseline justify-between gap-4 py-4">
              <dt className="text-dark-600">{size}</dt>
              <dd className="whitespace-nowrap font-semibold text-dark-900">från {price}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-dark-600">Exklusive moms. <Link href="/priser" className="link-inline">Alla från-priser</Link></p>
      </div>
      <Text h={`Takbesiktning i ${city.name}`} t={city.tak} />
      <Text h={`Fasadbesiktning i ${city.name}`} t={city.fasad} />
      <Text h={city.extra.h} t={city.extra.t} />
      {city.mer.map(x => <Text key={x.h} {...x} />)}
      <Text h={`Termografering i ${city.name}`} t={[city.termo]} />
      {city.faq?.map(item => <Text key={item.question} h={item.question} t={[item.answer]} />)}
      <Services city={city} />
    </div></div>
  )
}

/** Kust: tak och fasad sida vid sida, sedan en ruta med det som är särskilt för orten. */
function Kust({ city }: { city: City }) {
  return (
    <>
      <div className="section-padding"><div className="container-content grid gap-10 lg:grid-cols-2">
        <Text h={`Tak i ${city.name}`} t={city.tak} />
        <Text h={`Fasader i ${city.name}`} t={city.fasad} />
      </div></div>
      <div className="section-padding section-muted"><div className="container-content mx-auto max-w-3xl">
        <div className="space-y-12"><Text h={city.extra.h} t={city.extra.t} />{city.mer.map(x => <Text key={x.h} {...x} />)}</div>
      </div></div>
      <div className="section-padding"><div className="container-content mx-auto max-w-3xl space-y-12">
        <Text h={`Värmebilder i ${city.name}`} t={[city.termo]} />
        <Text h="Vad kostar det?" t={[`Takbesiktning i ${city.name} kostar från ${PRICE_SV.takLiten} exklusive moms för cirka 1 000 m². En fasad på cirka 3 000 m² kostar från ${PRICE_SV.fasadLiten}.`]} />
        <Services city={city} />
      </div></div>
    </>
  )
}

/** Inland: tabell per byggnadstyp först. */
function Inland({ city }: { city: City }) {
  return (
    <div className="section-padding"><div className="container-content mx-auto max-w-3xl space-y-12">
      <div>
        <h2 className="section-heading">Det här kontrollerar vi</h2>
        <Block block={{ type: 'table', caption: `Byggnader i ${city.name} och vad som kontrolleras`, headers: ['Byggnad', 'Kontroll'], rows: city.rows ?? [] }} />
      </div>
      <Text h={city.extra.h} t={city.extra.t} />
      <Text h={`Takbesiktning i ${city.name}: hus och läge`} t={[...city.tak, `Ett tak på cirka 1 000 m² kostar från ${PRICE_SV.takLiten} exklusive moms.`]} />
      <Text h={`Fasad och värmeläckage`} t={[...city.fasad, city.termo]} />
      {city.mer.map(x => <Text key={x.h} {...x} />)}
      <Services city={city} />
    </div></div>
  )
}

export function CityPage({ city }: { city: City }) {
  const schemas: object[] = [
    regionalServiceSchemaSv({ name: `Takbesiktning med drönare i ${city.name}`, description: city.desc, url: cityPath(city.slug), city: city.name }),
    ...(city.faq ? [faqSchema(city.faq)] : []),
  ]
  const Layout = { storstad: Storstad, kust: Kust, inland: Inland }[city.layout]
  return (
    <>
      {schemas.map((schema, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />)}
      <Breadcrumbs items={[{ name: 'Hem', url: '/' }, { name: 'Orter', url: '/platser' }, { name: city.name, url: cityPath(city.slug) }]} />
      <Hero
        eyebrow={`Drönarinspektion i ${city.name}`}
        headline={`Takbesiktning i ${city.name} med drönare`}
        subheadline={city.sub}
        ctaPrimary={{ label: 'Begär offert', href: '/kontakt?service=takinspektion' }}
        ctaSecondary={{ label: 'Så går det till', href: '/tjanster/takinspektion' }}
        photo={PHOTO[city.layout]}
      />
      <TrustBar items={[...TRUST[city.layout]]} />
      <Layout city={city} />
      <CtaBand headline={`Takbesiktning i ${city.name}`} description={CTA[city.layout]} ctaLabel="Begär offert" ctaHref="/kontakt?service=takinspektion" />
    </>
  )
}
