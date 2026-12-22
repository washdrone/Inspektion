import type { ArticleSection } from '@/lib/articles/types'
import { faqSchema, localBusinessSchemaSv } from '@/lib/schema'
import { Hero } from './Hero'
import { TrustBar } from './TrustBar'
import { AnswerSections } from './AnswerSections'
import { FaqAccordion } from './FaqAccordion'
import { CtaBand } from './CtaBand'
import { Breadcrumbs } from './Breadcrumbs'

export interface CityPageData {
  city: string
  path: string
  latitude: number
  longitude: number
  schemaDescription: string
  headline: string
  subheadline: string
  area: string
  sections: ArticleSection[]
  faq: { question: string; answer: string }[]
  cta: string
}

/** Ram för ortssidor med helt egen text. All text om orten ligger i sidans data. */
export function CityPage({ data }: { data: CityPageData }) {
  const schemas = [
    localBusinessSchemaSv({
      name: `SurveyDrone - ${data.city}`,
      description: data.schemaDescription,
      url: data.path,
      city: data.city,
      latitude: data.latitude,
      longitude: data.longitude,
    }),
    faqSchema(data.faq),
  ]
  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <Breadcrumbs items={[{ name: 'Hem', url: '/' }, { name: data.city, url: data.path }]} />
      <Hero
        headline={data.headline}
        subheadline={data.subheadline}
        ctaPrimary={{ label: `Begär offert i ${data.city}`, href: '/kontakt' }}
        ctaSecondary={{ label: 'Se priser', href: '/priser' }}
      />
      <TrustBar items={['EASA-certifierade fjärrpiloter', 'Ansvarsförsäkrade', data.area, 'Värmekamera och vanlig kamera']} />
      <AnswerSections sections={data.sections} />
      <FaqAccordion headline={`Vanliga frågor om drönarinspektion i ${data.city}`} items={data.faq} />
      <CtaBand headline={`Behöver ni en drönarinspektion i ${data.city}?`} description={data.cta} ctaLabel="Begär offert" ctaHref="/kontakt" />
    </>
  )
}
