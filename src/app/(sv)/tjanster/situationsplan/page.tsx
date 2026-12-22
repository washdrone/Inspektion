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
  title: "Situationsplan för bygglov – inmätning och ritning",
  description: "Situationsplan för bygglov. Vi mäter in tomten med drönare och ritar på kommunens nybyggnadskarta. Beställ med fastighetsbeteckning. Hela Sverige.",
  path: '/tjanster/situationsplan',
})

const sections: ArticleSection[] = [
  {
    heading: 'Det här ska situationsplanen visa',
    blocks: [
      { type: 'list', items: [
        '**Läget:** det nya huset inritat på kommunens karta, i regel i skala 1:400 eller 1:500.',
        '**Måtten:** husets längd och bredd samt vinkelräta avstånd till tomtgränsen. Många kommuner vill ha minst tre mått.',
        '**Höjden:** nivån på färdigt golv, skriven som plushöjd.',
        '**Resten av tomten:** hus som finns, infart och det som ska rivas.',
      ] },
      { type: 'p', text: 'Kraven skiljer sig mellan kommunerna. Läs alltid kommunens egen checklista innan ansökan skickas in.' },
    ],
  },
  {
    heading: 'Checklista innan ni lämnar in situationsplanen',
    blocks: [{ type: 'list', items: [
      'Ritningen ligger på rätt karta från kommunen, inte på en skärmbild.',
      'Skalan är utskriven och stämmer när ritningen skrivs ut.',
      'Norrpil finns med.',
      'Det nya är tydligt skilt från det som redan står på tomten.',
      'Avstånden till tomtgränsen är måttsatta vinkelrätt.',
      'Fastighetsbeteckning, datum och vem som har ritat står på ritningen.',
    ] }],
  },
  {
    heading: 'Vad innebär en nybyggnadskarta?',
    blocks: [{ type: 'p', text: 'Det är en officiell karta över fastigheten med gränser, höjder och planbestämmelser. Kommunen tar fram den. Situationsplanen ritas ovanpå den.' }],
  },
  {
    heading: 'När krävs en nybyggnadskarta?',
    blocks: [{ type: 'p', text: 'Vanligtvis när ett nytt hus ska byggas inom detaljplan. Vid en mindre tillbyggnad kan ett enklare kartutdrag eller en förenklad nybyggnadskarta räcka. Det är kommunen som bestämmer, så fråga innan ni beställer.' }],
  },
  {
    heading: 'Kostnad för nybyggnadskarta och situationsplan',
    blocks: [{ type: 'p', text: 'Nybyggnadskartan betalas till kommunen enligt dess taxa, och priset skiljer sig mycket mellan kommunerna. Vårt pris gäller inmätningen och ritningen. Det beror på tomtens storlek och hur mycket som ska ritas, och ni får det i offerten.' }],
  },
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
        "text": "Större områden och byggplatser hanteras som [inmätning av mark](/tjanster/inmatning)."
      }
    ]
  }
]

const related = [
  {
    "title": "Inmätning",
    "href": "/tjanster/inmatning",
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
          __html: JSON.stringify(serviceSchema({ name: "Situationsplan för bygglov", description: "Situationsplan för bygglov. Vi mäter in tomten med drönare och ritar på kommunens nybyggnadskarta. Beställ med fastighetsbeteckning. Hela Sverige.", url: '/tjanster/situationsplan' })),
        }}
      />
      <Breadcrumbs items={[{ name: 'Hem', url: '/' }, { name: "Situationsplan och tomtkarta", url: '/tjanster/situationsplan' }]} />
      <Hero
        eyebrow="Inmätning inför bygglov"
        headline="Situationsplan för bygglov"
        subheadline="Ska ni bygga nytt, bygga till eller planera marken? Vi mäter in tomten som den ser ut i dag och ritar situationsplanen till bygglovet."
        ctaPrimary={{ label: 'Beställ situationsplan', href: '/kontakt?service=situationsplan' }}
        ctaSecondary={{ label: 'Så går det till', href: '/hur-det-gar-till' }}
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
