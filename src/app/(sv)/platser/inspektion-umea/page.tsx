import type { Metadata } from 'next'
import type { ArticleSection } from '@/lib/articles/types'
import { createMetadata } from '@/lib/metadata'
import { CityPage } from '@/components/CityPage'
import { PRICE_SV } from '@/components/FromPrices'

export const metadata: Metadata = createMetadata({
  title: "Drönarinspektion Umeå – tak och värmeläckage",
  description:
    "Drönarinspektion i Umeå med värmekamera. Se när termografering fungerar bäst, vad som kontrolleras på taket efter vintern och vad det kostar.",
  path: '/platser/inspektion-umea',
})

const sections: ArticleSection[] = [
  {
    heading: "Termografering under uppvärmningssäsongen",
    blocks: [
      { type: 'p', text: "En värmebild av en fasad blir tydlig när det är varmt inne och kallt ute. I Umeå varar den perioden länge, vilket ger gott om tillfällen att välja en torr och lugn dag. Läs mer om [termisk inspektion](/tjanster/termisk-inspektion)." },
    ],
  },
  {
    heading: "Ålidhem: från platta tak till valmade",
    blocks: [
      { type: 'p', text: "Ålidhem byggdes i slutet av 1960-talet och början av 1970-talet. När delar av området renoverades ersattes platta tak med valmade, husen fick mer isolering och solceller monterades på taken. Ett sådant projekt är ett bra exempel på när bilder före och efter gör nytta: före för att se var värmen läcker, efter för att kontrollera resultatet." },
    ],
  },
  {
    heading: "Taket efter vintern",
    blocks: [
      { type: 'p', text: "När snön har smält är det dags att se vad den har gjort. Vi letar efter förskjutna plåtar, skadade snörasskydd, trasiga hängrännor och fläckar där vatten har stått. Gör kontrollen på våren, så hinner ni laga under sommaren." },
    ],
  },
  {
    heading: "Pris och resa",
    blocks: [
      { type: 'p', text: `Ett tak på cirka 1 000 m² kostar från ${PRICE_SV.takLiten} exklusive moms. Resan påverkar priset i norra Sverige. Har ni flera fastigheter är det därför klokt att ta dem vid samma besök. Se [alla från-priser](/priser).` },
    ],
  },
]

const faq = [
  {
    question: "Hur kallt får det vara när ni flyger?",
    answer: "Batterier och utrustning har en lägsta temperatur, och nedisning stoppar flygningen. Vi avgör det för varje dag utifrån prognosen och väljer hellre en annan dag än tar en risk.",
  },
  {
    question: "Kan ni inspektera hus på Teg, Ersboda och Mariehem?",
    answer: "Ja, vi tar uppdrag i hela Umeå och i övriga Västerbotten.",
  },
  {
    question: "Fungerar solceller på vintern, och kan de kontrolleras då?",
    answer: "Snötäckta paneler producerar inget och går inte att termografera. Boka kontrollen från våren till hösten, i solsken.",
  },
  {
    question: "Kan flera fastighetsägare dela på resan?",
    answer: "Ja, om uppdragen kan samordnas i tid. Säg till i förfrågan, så räknar vi på det.",
  },
]

export default function Page() {
  return (
    <CityPage
      data={{
        city: "Umeå",
        path: "/platser/inspektion-umea",
        latitude: 63.8258,
        longitude: 20.263,
        schemaDescription: "Professionell drönarinspektion i Umeå och Västerbotten. Tak, fasader, solceller och industri med termisk kamera. EASA-certifierade fjärrpiloter.",
        headline: "Drönarinspektion i Umeå – värmeläckage, tak och solceller",
        subheadline: "Vi inspekterar tak, fasader och solceller i Umeå och Västerbotten. Den långa vintern ger många dagar då värmebilder visar var husen läcker energi.",
        area: "Umeå och Västerbotten",
        sections,
        faq,
        cta: "Berätta vilka hus det gäller och om ni vill ha värmebilder. Då kan vi föreslå rätt årstid.",
      }}
    />
  )
}
