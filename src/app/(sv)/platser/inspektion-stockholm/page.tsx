import type { Metadata } from 'next'
import type { ArticleSection } from '@/lib/articles/types'
import { createMetadata } from '@/lib/metadata'
import { CityPage } from '@/components/CityPage'
import { PRICE_SV } from '@/components/FromPrices'

export const metadata: Metadata = createMetadata({
  title: 'Drönarinspektion Stockholm | Tak & Fasad | SurveyDrone',
  description:
    "Drönarinspektion i Stockholm av tak, fasad och solceller, samt inmätning. Tak från 11 000 kr exkl. moms. Se vad som gäller för flygning i innerstaden.",
  path: '/platser/inspektion-stockholm',
})

const sections: ArticleSection[] = [
  {
    heading: "Vad brukar behöva inspekteras i Stockholm?",
    blocks: [
      { type: 'p', text: "I innerstaden är det ofta plåttak, skorstenar och gårdsfasader som är svåra att komma åt. På Södermalm, Kungsholmen och Östermalm är innergårdarna trånga, och en ställning tar både plats och tid." },
      { type: 'p', text: "I ytterstaden ser behoven annorlunda ut. Hammarbyhöjden har rader av putsade trevåningshus från 1930-talet, där sprickor och putssläpp är det man letar efter. Tensta och Rinkeby byggdes under miljonprogrammet. Där är det ofta långa huslängor med stora tak och många balkonger som ska gås igenom på samma gång." },
    ],
  },
  {
    heading: "Takinspektion och takbesiktning i Stockholm",
    blocks: [
      { type: 'p', text: `Ett tak på cirka 1 000 m² kostar från ${PRICE_SV.takLiten} exklusive moms att inspektera med drönare. Ni ser hela taket på bild, även partier bakom skorstenar och takkupor, och skadorna märks ut i rapporten.` },
      { type: 'p', text: "Ska ett takbyte godkännas mot avtalet behöver ni en besiktningsman. Läs mer om [vad en takinspektion visar](/tjanster/takinspektion)." },
    ],
  },
  {
    heading: "Inmätning och volymer i Stockholm",
    blocks: [
      { type: 'p', text: "Vi mäter in mark, schakt och upplag med drönare och levererar i SWEREF 99 och RH 2000. Det passar byggplatser och täkter runt Stockholm där ni behöver hela ytan, inte bara enstaka punkter. Se [drönarinmätning](/tjanster/dronarinmatning) och [volymberäkning](/tjanster/volymberakning)." },
    ],
  },
  {
    heading: "Får man flyga drönare i Stockholms innerstad?",
    blocks: [
      { type: 'p', text: "Inte utan tillstånd. Stora delar av centrala Stockholm ligger i ett restriktionsområde, och Bromma flygplats har en kontrollzon över staden. Vi kontrollerar vad som gäller för er adress och söker de tillstånd som behövs. Räkna med längre framförhållning i innerstaden än i ytterområdena." },
    ],
  },
]

const faq = [
  {
    question: "Var i Stockholmsregionen utför ni drönarinspektioner?",
    answer: "I hela regionen, bland annat på Södermalm, Kungsholmen och Östermalm och i Solna, Nacka, Huddinge, Täby och på Lidingö.",
  },
  {
    question: "Hur snabbt kan ni vara på plats i Stockholm?",
    answer: "Det beror på adressen, vädret och om det krävs tillstånd. Skicka adressen och önskad vecka så anger vi en tid i offerten.",
  },
  {
    question: "Kan ni inspektera flera fastigheter samma dag?",
    answer: "Ja, om de ligger nära varandra och vädret håller. Skicka en lista med adresser så planerar vi dem i samma uppdrag.",
  },
  {
    question: "Behöver de boende flytta på något?",
    answer: "Nej, normalt inte. Sätt gärna upp ett anslag i trapphuset om dag och syfte. Kameran riktas mot tak och fasad.",
  },
]

export default function Page() {
  return (
    <CityPage
      data={{
        city: "Stockholm",
        path: "/platser/inspektion-stockholm",
        latitude: 59.3293,
        longitude: 18.0686,
        schemaDescription: "Professionell drönarinspektion i Stockholmsregionen. Tak, fasader, solceller och industri med termisk kamera. EASA-certifierade fjärrpiloter.",
        headline: "Drönarinspektion i Stockholm – tak, fasad och inmätning",
        subheadline: "Vi inspekterar tak, fasader och solceller och mäter in mark i hela Stockholmsregionen. Ni får bilder, markerade skador och en rapport att planera efter.",
        area: "Hela Stockholmsregionen",
        sections,
        faq,
        cta: "Skicka adressen och vad ni vill få svar på. Ni får ett pris och en plan för flygningen i offerten.",
      }}
    />
  )
}
