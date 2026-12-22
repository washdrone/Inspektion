import type { Metadata } from 'next'
import type { ArticleSection } from '@/lib/articles/types'
import { createMetadata } from '@/lib/metadata'
import { CityPage } from '@/components/CityPage'
import { PRICE_SV } from '@/components/FromPrices'

export const metadata: Metadata = createMetadata({
  title: "Drönarinspektion Luleå – industri, tak och fasad",
  description:
    "Drönarinspektion i Luleå och Norrbotten av industri, tak och fasad, samt volymmätning av upplag. Se pris, flygregler och vad som går att göra i drift.",
  path: '/platser/inspektion-lulea',
})

const sections: ArticleSection[] = [
  {
    heading: "Industri och hamn",
    blocks: [
      { type: 'p', text: "Luleå är en stad med tung industri och malmhamn. Skorstenar, transportband, cisterner och stora hallar är svåra att kontrollera medan driften pågår. Med drönare kan mycket fotograferas utan att stoppa anläggningen. Vad som går att flyga nära avgörs tillsammans med er skyddsorganisation. Se [industriinspektion](/tjanster/industriinspektion)." },
    ],
  },
  {
    heading: "Upplag och lager i kubikmeter",
    blocks: [
      { type: 'p', text: "Malm, kol, flis och kross kan mätas från luften. Ni får volymen per hög och kan räkna om den till ton med er egen densitet. Ta mätningen när högarna är fria från snö, annars räknas snön med. Se [volymberäkning](/tjanster/volymberakning)." },
    ],
  },
  {
    heading: "Varsam dokumentation i Gammelstad",
    blocks: [
      { type: 'p', text: "Gammelstads kyrkstad är ett världsarv med omkring 400 kyrkstugor runt en medeltida kyrka. För känsliga byggnader är det en fördel att kunna fotografera tak och skorstenar utan att gå på dem. Kontrollera alltid med kommunen och länsstyrelsen vad som gäller innan arbete planeras i området." },
    ],
  },
  {
    heading: "Flygplatsen och försvaret",
    blocks: [
      { type: 'p', text: "Luleå flygplats används av både civilt flyg och Försvarsmakten. Det kan påverka var och när drönare får flyga i Bergnäset, i centrum och vid hamnen. Vi kontrollerar luftrummet för er adress innan ett datum bestäms." },
    ],
  },
  {
    heading: "Pris",
    blocks: [
      { type: 'p', text: `Ett industritak på cirka 10 000 m² kostar från ${PRICE_SV.takStor} exklusive moms och en fasad på cirka 3 000 m² från ${PRICE_SV.fasadLiten}. Resan till Norrbotten räknas in i offerten.` },
    ],
  },
]

const faq = [
  {
    question: "Vilka orter i Norrbotten åker ni till?",
    answer: "Vi tar uppdrag i Luleå och hela Norrbotten. Ju fler objekt på samma resa, desto lägre blir kostnaden för varje objekt.",
  },
  {
    question: "Kan ni flyga under de korta vinterdagarna?",
    answer: "Värmebilder går bra att ta i mörker. Vanliga bilder kräver dagsljus, så visuella inspektioner planeras hellre från mars till oktober.",
  },
  {
    question: "Kan ni inspektera en skorsten i drift?",
    answer: "Ofta utsidan, men värme och rökgaser avgör avståndet. Insidan kräver andra metoder.",
  },
  {
    question: "Behöver vi stoppa produktionen?",
    answer: "Sällan för tak och fasader. Närmare maskiner, kranar och ledningar kan delar behöva stå stilla en stund. Det bestäms i planeringen.",
  },
]

export default function Page() {
  return (
    <CityPage
      data={{
        city: "Luleå",
        path: "/platser/inspektion-lulea",
        latitude: 65.5848,
        longitude: 22.1547,
        schemaDescription: "Professionell drönarinspektion i Luleå och Norrbotten. Tak, fasader, solceller och industri med termisk kamera. EASA-certifierade fjärrpiloter.",
        headline: "Drönarinspektion i Luleå – industri, tak och fasad",
        subheadline: "Vi inspekterar industritak, fasader och höga konstruktioner i Luleå och Norrbotten. Ni får bilder med markerade skador, utan ställning och klättring.",
        area: "Luleå och Norrbotten",
        sections,
        faq,
        cta: "Beskriv anläggningen och vad ni behöver se. Vi återkommer med ett upplägg och ett pris.",
      }}
    />
  )
}
