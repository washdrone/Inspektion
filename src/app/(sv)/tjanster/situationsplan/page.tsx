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
  title: "Situationsplan, tomtkarta och nybyggnadskarta",
  description: "Hjälp med situationsplan för bygglov. Vi mäter in tomten med drönare, tar fram höjder och ritar på kommunens nybyggnadskarta. Hela Sverige.",
  path: '/tjanster/situationsplan',
})

const sections: ArticleSection[] = [
  {
    "heading": "Skillnaden mellan tomtkarta, nybyggnadskarta och situationsplan",
    "blocks": [
      {
        "type": "table",
        "caption": "Tre kartor vid bygglov",
        "headers": [
          "Karta",
          "Vad den är",
          "Vem tar fram den"
        ],
        "rows": [
          [
            "Tomtkarta",
            "Enkelt utdrag med gränser och byggnader, utan kontroll i fält",
            "Kommunen, ofta gratis på nätet"
          ],
          [
            "Nybyggnadskarta",
            "Officiell karta med gränser, höjder och planbestämmelser",
            "Kommunen, mot avgift"
          ],
          [
            "Situationsplan",
            "Ritning av det ni ska bygga, placerat på kartan",
            "Ni själva, arkitekten eller vi"
          ]
        ]
      }
    ]
  },
  {
    "heading": "Hur får jag fram en situationsplan?",
    "blocks": [
      {
        "type": "p",
        "text": "Börja med rätt kartunderlag från kommunen. För ett nytt hus eller en stor tillbyggnad krävs ofta en nybyggnadskarta. För mindre åtgärder kan en tomtkarta räcka. Fråga bygglovsenheten vad som gäller hos er."
      },
      {
        "type": "p",
        "text": "På kartan ritas sedan det nya huset in med mått till tomtgränsen. Vi kan göra den ritningen, och vi lägger till inmätta höjder där de behövs."
      }
    ]
  },
  {
    "heading": "Hur får jag fram en tomtkarta?",
    "blocks": [
      {
        "type": "p",
        "text": "Många kommuner har en egen karttjänst där tomtkartan skrivs ut gratis. Den visar gränser och byggnader men är inte kontrollerad på plats. Behöver ni veta hur marken lutar, var murar och träd står eller hur högt huset ligger behövs en inmätning."
      }
    ]
  },
  {
    "heading": "Det vi mäter in på tomten",
    "blocks": [
      {
        "type": "list",
        "items": [
          "**Höjder:** marknivåer, slänter och golvnivå i förhållande till gatan.",
          "**Det som finns:** hus, murar, uppfarter, stora träd och staket som syns från luften.",
          "**Omgivningen:** grannhus och vägar nära gränsen."
        ]
      },
      {
        "type": "p",
        "text": "Ni får en skalriktig flygbild, höjdkurvor och en fil för CAD i SWEREF 99 och RH 2000. Arkitekten kan rita direkt på underlaget."
      }
    ]
  },
  {
    "heading": "Det kommunen och Lantmäteriet gör",
    "blocks": [
      {
        "type": "p",
        "text": "Nybyggnadskartan utfärdas av kommunen. Var en tomtgräns går avgörs av Lantmäteriet, eller av kommunens lantmäterimyndighet där sådan finns. Vi flyttar eller fastställer inga gränser."
      }
    ]
  },
  {
    "heading": "Det här behöver vi från er",
    "blocks": [
      {
        "type": "list",
        "items": [
          "Fastighetsbeteckning eller adress",
          "Vad ni ska bygga eller ändra",
          "Kartan från kommunen, om ni redan har den"
        ]
      },
      {
        "type": "p",
        "text": "Priset beror på tomtens storlek och hur mycket som ska ritas. Ni får det i offerten innan något bokas."
      }
    ]
  }
]

const related = [
  {
    "title": "Inmätning",
    "href": "/tjanster/dronarinmatning",
    "description": "Större områden, schakt och byggplatser."
  },
  {
    "title": "Terrängmodell",
    "href": "/tjanster/markmodellering",
    "description": "Höjdkurvor, sektioner och lutningar."
  },
  {
    "title": "Ortofoto",
    "href": "/tjanster/3d-kartlaggning",
    "description": "Skalriktig flygbild över tomten eller området."
  }
]

export default function SituationsplanPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema({ name: "Situationsplan och inmätning av tomt", description: "Hjälp med situationsplan för bygglov. Vi mäter in tomten med drönare, tar fram höjder och ritar på kommunens nybyggnadskarta. Hela Sverige.", url: '/tjanster/situationsplan' })),
        }}
      />
      <Breadcrumbs items={[{ name: 'Hem', url: '/' }, { name: "Situationsplan och tomtkarta", url: '/tjanster/situationsplan' }]} />
      <Hero
        eyebrow="Inmätning inför bygglov"
        headline="Situationsplan och inmätt tomtkarta"
        subheadline="Ska ni bygga nytt, bygga till eller planera marken? Vi mäter in tomten som den ser ut i dag och ritar situationsplanen till bygglovet."
        ctaPrimary={{ label: 'Begär offert', href: '/kontakt?service=situationsplan' }}
        ctaSecondary={{ label: 'Se priser', href: '/priser' }}
      />
      <TrustBar items={[
  "SWEREF 99 och RH 2000",
  "Ansvarsförsäkrade",
  "Hela Sverige"
]} />
      <AnswerSections sections={sections} />
      <RelatedServices services={related} />
      <CtaBand headline="Behöver ni en situationsplan?" description="Skicka fastighetsbeteckningen och vad ni ska bygga. Ni får pris och tidplan i offerten." ctaLabel="Begär offert" ctaHref="/kontakt?service=situationsplan" />
    </>
  )
}
