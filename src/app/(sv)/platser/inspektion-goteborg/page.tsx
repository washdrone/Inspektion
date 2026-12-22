import type { Metadata } from 'next'
import type { ArticleSection } from '@/lib/articles/types'
import { createMetadata } from '@/lib/metadata'
import { CityPage } from '@/components/CityPage'
import { PRICE_SV } from '@/components/FromPrices'

export const metadata: Metadata = createMetadata({
  title: "Drönarinspektion Göteborg – tak och industri",
  description:
    "Drönarinspektion i Göteborg av tak, fasad, industri och solceller, samt inmätning. Tak från 11 000 kr exkl. moms. Hisingen, Majorna, Mölndal och Kungälv.",
  path: '/platser/inspektion-goteborg',
})

const sections: ArticleSection[] = [
  {
    heading: "Vad brukar behöva inspekteras i Göteborg?",
    blocks: [
      { type: 'p', text: "Landshövdingehusen i Majorna, Kungsladugård och Lunden har en bottenvåning i sten och två våningar i trä. Träpanel, fönster och takfot är utsatta för regn och vind, och skador högt upp syns dåligt från gatan." },
      { type: 'p', text: "På Hisingen är det i stället stora tak på industri och lager. Där är frågan ofta var vattnet blir stående, vilka brunnar som är igensatta och om tätskiktet har skador." },
    ],
  },
  {
    heading: "Takinspektion och takbesiktning i Göteborg",
    blocks: [
      { type: 'p', text: `Ett tak på cirka 1 000 m² kostar från ${PRICE_SV.takLiten} exklusive moms att inspektera och ett industritak på cirka 10 000 m² från ${PRICE_SV.takStor}. I priset ingår flygning, analys och rapport.` },
      { type: 'p', text: "Vi dokumenterar skicket. Ska ett utfört takarbete godkännas mot avtalet behöver ni en besiktningsman. Läs mer om [takinspektion](/tjanster/takinspektion)." },
    ],
  },
  {
    heading: "Inspektion av hamn och industri",
    blocks: [
      { type: 'p', text: "Skorstenar, cisterner, kranar och höga fasader kan fotograferas utan att någon klättrar. Tillträde, driftstopp och skyddsregler stäms av med er innan vi flyger. Se [industriinspektion](/tjanster/industriinspektion)." },
    ],
  },
  {
    heading: "Inmätning och volymer i Göteborg",
    blocks: [
      { type: 'p', text: "Vi mäter in byggplatser, schakt och upplag och levererar punktmoln, terrängmodell eller volymer i kubikmeter. Se [drönarinmätning](/tjanster/dronarinmatning) och [volymberäkning](/tjanster/volymberakning)." },
    ],
  },
  {
    heading: "När är det för blåsigt?",
    blocks: [
      { type: 'p', text: "Kusten gör att vinden kan skilja mycket mellan två dagar. Vi följer prognosen och bestämmer flygdag nära inpå. Blåser det för mycket bokar vi en ny dag i stället för att leverera oskarpa bilder." },
    ],
  },
]

const faq = [
  {
    question: "Vilka områden i Göteborg täcker ni?",
    answer: "Hela regionen, bland annat centrum, Hisingen, Lindholmen, Majorna, Askim, Mölndal och Kungälv.",
  },
  {
    question: "Kan ni inspektera en bostadsrättsförening i Majorna eller Linnéstaden?",
    answer: "Ja. Vi fotograferar tak, gatufasad och gårdsfasad vid samma tillfälle. Rapporten kan läggas till grund för underhållsplanen.",
  },
  {
    question: "Kan ni termografera hus i Göteborg?",
    answer: "Ja, under den kalla årstiden när husen är uppvärmda. Fasaden behöver vara torr, så regn kan flytta flygningen.",
  },
  {
    question: "Kan ni inspektera solceller på ett industritak?",
    answer: `Ja. Solceller termograferas i solsken när anläggningen producerar. En anläggning på cirka 500 kWp kostar från ${PRICE_SV.sol} exklusive moms.`,
  },
]

export default function Page() {
  return (
    <CityPage
      data={{
        city: "Göteborg",
        path: "/platser/inspektion-goteborg",
        latitude: 57.7089,
        longitude: 11.9746,
        schemaDescription: "Professionell drönarinspektion i Göteborgsregionen. Tak, fasader, solceller och industri med termisk kamera. EASA-certifierade fjärrpiloter.",
        headline: "Drönarinspektion i Göteborg – tak, fasad och inmätning",
        subheadline: "Vi inspekterar tak, fasader, solceller och industri i Göteborg, Mölndal och Kungälv. Ni får bilder, markerade skador och en rapport att planera efter.",
        area: "Hela Göteborgsregionen",
        sections,
        faq,
        cta: "Skicka adressen och vad ni vill få svar på. Ni får ett pris och en plan för flygningen i offerten.",
      }}
    />
  )
}
