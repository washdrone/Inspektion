import type { Metadata } from 'next'
import type { ArticleSection } from '@/lib/articles/types'
import { createMetadata } from '@/lib/metadata'
import { CityPage } from '@/components/CityPage'
import { PRICE_SV } from '@/components/FromPrices'

export const metadata: Metadata = createMetadata({
  title: 'Drönarinspektion Malmö | Tak & Fasad | SurveyDrone',
  description:
    "Drönarinspektion i Malmö, Lund och västra Skåne av tak, fasad och solceller. Tak från 11 000 kr och fasad från 14 000 kr exkl. moms.",
  path: '/platser/inspektion-malmo',
})

const sections: ArticleSection[] = [
  {
    heading: "Vad brukar behöva inspekteras i Malmö?",
    blocks: [
      { type: 'p', text: "Rosengård byggdes till största delen mellan 1967 och 1972, med hus på tre till nio våningar och både platta tak, sadeltak och pulpettak. Lindängen är från samma tid. På sådana områden är det effektivt att gå igenom många tak och fasader i ett svep, så att underhållet kan läggas i rätt ordning." },
      { type: 'p', text: "I Limhamn och Kirseberg finns äldre tegelhus där fogar och takdetaljer behöver tillsyn. I Västra hamnen och Hyllie handlar det oftare om dokumentation av nyare fasader och tak innan garantitiden går ut." },
    ],
  },
  {
    heading: "Solceller på tak i Skåne",
    blocks: [
      { type: 'p', text: `Har anläggningen tappat i produktion? Värmebilder visar vilka paneler som avviker, så att elektrikern kan gå direkt till dem. En anläggning på cirka 500 kWp kostar från ${PRICE_SV.sol} exklusive moms. Se [solcellsinspektion](/tjanster/solcellsinspektion).` },
    ],
  },
  {
    heading: "Pris för tak och fasad i Malmö",
    blocks: [
      { type: 'p', text: `Ett tak på cirka 1 000 m² kostar från ${PRICE_SV.takLiten} och en fasad på cirka 3 000 m² från ${PRICE_SV.fasadLiten}, exklusive moms. Ligger flera hus intill varandra blir priset per hus normalt lägre. Se [alla från-priser](/priser).` },
    ],
  },
  {
    heading: "Dokumentation av byggplatser",
    blocks: [
      { type: 'p', text: "Vi fotograferar byggplatsen från samma punkter vid varje besök, så att framdriften går att jämföra. Behöver ni mängder eller nivåer mäter vi in ytan. Se [drönarinmätning](/tjanster/dronarinmatning)." },
    ],
  },
  {
    heading: "Vinden vid Öresund",
    blocks: [
      { type: 'p', text: "Det blåser ofta i Malmö, och höga hus förstärker vinden. Vi väljer flygdag efter prognosen och tar de mest utsatta fasaderna när det är som lugnast." },
    ],
  },
]

const faq = [
  {
    question: "Vilka områden i Malmö och Skåne täcker ni?",
    answer: "Hela Malmö, bland annat Västra hamnen, Hyllie, Limhamn och Kirseberg, samt Lund, Staffanstorp och övriga västra Skåne.",
  },
  {
    question: "Kan ni gå igenom ett helt bostadsområde?",
    answer: "Ja. Skicka en karta eller lista över husen. Vi planerar flygningen kvarter för kvarter och redovisar varje byggnad för sig.",
  },
  {
    question: "Kan ni göra en slutbesiktning av nyproduktion?",
    answer: "Nej, den görs av en besiktningsman. Våra bilder av tak och fasad kan vara ett underlag inför besiktningen eller innan garantitiden går ut.",
  },
  {
    question: "Kan ni inspektera industrifastigheter i Malmö?",
    answer: "Ja, vi fotograferar tak och fasader på lager, industri och handel. Tillträde och tider stäms av så att verksamheten kan fortsätta.",
  },
]

export default function Page() {
  return (
    <CityPage
      data={{
        city: "Malmö",
        path: "/platser/inspektion-malmo",
        latitude: 55.605,
        longitude: 13.0038,
        schemaDescription: "Professionell drönarinspektion i Malmöregionen. Tak, fasader, solceller och industri med termisk kamera. EASA-certifierade fjärrpiloter.",
        headline: "Drönarinspektion i Malmö – tak, fasad och solceller",
        subheadline: "Vi inspekterar tak, fasader och solceller i Malmö, Lund och västra Skåne. Ni får bilder, markerade skador och en rapport att planera efter.",
        area: "Malmö och västra Skåne",
        sections,
        faq,
        cta: "Skicka adressen och vad ni vill få svar på. Ni får ett pris och en plan för flygningen i offerten.",
      }}
    />
  )
}
