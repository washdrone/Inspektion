import type { Metadata } from 'next'
import { createMetadata } from '@/lib/metadata'
import { serviceSchema } from '@/lib/schema'
import type { ArticleSection } from '@/lib/articles/types'
import { Hero } from '@/components/Hero'
import { TrustBar } from '@/components/TrustBar'
import { AnswerSections } from '@/components/AnswerSections'
import { RelatedServices } from '@/components/RelatedServices'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { CtaBand } from '@/components/CtaBand'

export const metadata: Metadata = createMetadata({
  title: "Eltermografering – termografering av elanläggning",
  description: "Eltermografering av elcentraler, ställverk och andra elanläggningar i drift. Värmekameran visar varmgång innan det blir stopp eller brand. Hela Sverige.",
  path: '/tjanster/eltermografering',
})

const sections: ArticleSection[] = [
  {
    "heading": "Det här kontrolleras",
    "blocks": [
      {
        "type": "list",
        "items": [
          "**Elcentraler och fördelningar:** lösa anslutningar, överlast och ojämn fasbelastning.",
          "**Ställverk och transformatorer:** varma skarvar, genomföringar och kylning.",
          "**Motorer och drifter:** lager och kopplingar som går varma.",
          "**Solcellsanläggningar:** kontaktdon, kopplingslådor och paneler. Se [besiktning av solceller](/tjanster/solcellsinspektion)."
        ]
      }
    ]
  },
  {
    "heading": "Så går det till",
    "blocks": [
      {
        "type": "list",
        "ordered": true,
        "items": [
          "Ni skickar en lista över centraler och anläggningsdelar.",
          "Er elektriker eller annan behörig person öppnar luckor och följer med under kontrollen.",
          "Vi fotograferar med värmekamera och vanlig kamera medan anläggningen belastas som vanligt.",
          "Ni får en rapport där varje avvikelse har bild, plats och prioritet."
        ]
      }
    ]
  },
  {
    "heading": "Anläggningen ska vara i drift",
    "blocks": [
      {
        "type": "p",
        "text": "Utan belastning blir inget varmt, och då syns inga fel. Välj en dag då verksamheten går som vanligt. Strömmen behöver inte brytas för fotograferingen."
      }
    ]
  },
  {
    heading: 'Fel som syns i en elcentral',
    blocks: [{ type: 'table', caption: 'Vad värmebilden kan tyda på', headers: ['Det som syns', 'Möjlig orsak'], rows: [
      ['En varm anslutning bredvid svala', 'Lös skruv eller dålig kontakt'],
      ['En fas varmare än de andra', 'Ojämn belastning mellan faserna'],
      ['En hel kabel eller säkring är varm', 'Överlast'],
      ['Varmt lager på en motor', 'Slitage eller brist på smörjning'],
    ] }, { type: 'p', text: 'En värmebild visar var det är varmt, inte alltid varför. Elektrikern bekräftar orsaken på plats.' }],
  },
  {
    heading: 'Skillnaden mellan eltermografering och elbesiktning',
    blocks: [{ type: 'p', text: 'Eltermografering är en mätning av värme. En elbesiktning, även kallad revisionsbesiktning, går igenom hela anläggningens säkerhet och görs av en auktoriserad besiktningsingenjör. Termografering kan ingå i en sådan besiktning, men ersätter den inte.' }],
  },
  {
    heading: 'Det som styr priset',
    blocks: [{ type: 'p', text: 'Priset beror på antalet centraler, hur utspridda de är och om de kan nås vid ett och samma besök. Skicka en lista eller ett enlinjeschema, så räknar vi på det. Ni får priset i offerten.' }],
  },
  {
    "heading": "Krav från försäkringsbolaget",
    "blocks": [
      {
        "type": "p",
        "text": "Vissa försäkringsbolag kräver att kontrollen görs av en termograför som är certifierad för elanläggningar enligt normen SBF 1031. Normen har klasser för låg och hög spänning. Skriv det i förfrågan. Då bekräftar vi i offerten vem som utför mätningen och vilken certifiering personen har."
      }
    ]
  },
  {
    "heading": "Det som inte ingår",
    "blocks": [
      {
        "type": "p",
        "text": "Vi reparerar inte. Åtgärder görs av ett elinstallationsföretag. För kraftledningar och elnät gäller andra metoder."
      }
    ]
  }
]

const related = [
  {
    "title": "Termografering",
    "href": "/tjanster/termisk-inspektion",
    "description": "Värmeläckage i tak och fasad."
  },
  {
    "title": "Besiktning av solceller",
    "href": "/tjanster/solcellsinspektion",
    "description": "Paneler och anslutningar i värmebild."
  },
  {
    "title": "Industriinspektion",
    "href": "/tjanster/industriinspektion",
    "description": "Skorstenar, cisterner och höga konstruktioner."
  }
]

export default function EltermograferingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema({ name: "Eltermografering", description: "Eltermografering av elcentraler, ställverk och andra elanläggningar i drift. Värmekameran visar varmgång innan det blir stopp eller brand. Hela Sverige.", url: '/tjanster/eltermografering' })),
        }}
      />
      <Breadcrumbs items={[{ name: 'Hem', url: '/' }, { name: "Eltermografering", url: '/tjanster/eltermografering' }]} />
      <Hero
        eyebrow="Värmekamera på elanläggningar"
        headline="Eltermografering av elanläggningar"
        subheadline="En lös kontakt blir varm långt innan den slutar fungera. Vi fotograferar anläggningen med värmekamera medan den är i drift, så att er elektriker kan laga rätt punkt."
        ctaPrimary={{ label: 'Begär offert på eltermografering', href: '/kontakt?service=eltermografering' }}
        ctaSecondary={{ label: 'Så går det till', href: '/hur-det-gar-till' }}
      />
      <TrustBar items={[
  "Kontroll under drift",
  "Ansvarsförsäkrade",
  "Hela Sverige"
]} />
      <AnswerSections sections={sections} />
      <RelatedServices services={related} />
      <CtaBand headline="Boka eltermografering" description="Skicka antal centraler, ort och eventuella krav från försäkringsbolaget." ctaLabel="Begär offert" ctaHref="/kontakt?service=eltermografering" />
    </>
  )
}
