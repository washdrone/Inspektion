import type { Metadata } from 'next'
import { createMetadata } from '@/lib/metadata'
import { serviceSchema } from '@/lib/schema'
import type { ArticleSection } from '@/lib/articles/types'
import { Hero } from '@/components/Hero'
import { TrustBar } from '@/components/TrustBar'
import { AnswerSections } from '@/components/AnswerSections'
import { PRICE_SV } from '@/components/FromPrices'
import { RelatedServices } from '@/components/RelatedServices'
import { KnowledgeLinks } from '@/components/KnowledgeLinks'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { CtaBand } from '@/components/CtaBand'

const description = 'Drönarinspektion av tak, fasad, solceller, skorstenar och vindkraft. Från 11 000 kr exkl. moms. EASA-certifierade piloter i hela Sverige.'

export const metadata: Metadata = createMetadata({
  title: 'Drönarinspektion i Sverige – tak, fasad och industri',
  description,
  path: '/tjanster/dronarinspektion',
})

const sections: ArticleSection[] = [
  {
    heading: 'Det här inspekterar vi med drönare',
    blocks: [
      { type: 'table', caption: 'Objekt, fynd och från-pris exklusive moms', headers: ['Objekt', 'Det vi letar efter', 'Pris'], rows: [
        ['[Tak](/tjanster/takinspektion)', 'Trasiga pannor, sprickor, plåtskador och stopp i avvattningen', `Från ${PRICE_SV.takLiten}, upp till cirka 1 000 m²`],
        ['[Fasad](/tjanster/fasadinspektion)', 'Sprickor, lös puts, fogskador och rost', `Från ${PRICE_SV.fasadLiten}, cirka 3 000 m²`],
        ['[Värme i byggnader](/tjanster/termisk-inspektion)', 'Värmeläckage, köldbryggor och tecken på fukt', `Från ${PRICE_SV.termo}, cirka 1 000 m²`],
        ['[Solceller](/tjanster/solcellsinspektion)', 'Heta punkter och paneler som inte producerar', `Från ${PRICE_SV.sol}, cirka 500 kWp`],
        ['[Vindkraftverk](/tjanster/vindkraftinspektion)', 'Sprickor, erosion och åsknedslag på rotorblad', `Från ${PRICE_SV.vind}, två verk`],
        ['[Skorstenar, silor och cisterner](/tjanster/industriinspektion)', 'Korrosion, sprickor och skadade infästningar', 'Pris i offerten'],
      ] },
    ],
  },
  {
    heading: 'När drönaren är rätt val',
    blocks: [
      { type: 'list', items: [
        '**Det är högt eller brant.** Ingen behöver klättra för att ni ska få veta skicket.',
        '**Det är stort.** Flera tak eller en hel fasad kan fotograferas på samma sätt och jämföras.',
        '**Driften måste fortsätta.** Vad som kan göras i drift stäms av före flygningen.',
        '**Ni vill se förändringen.** Samma bilder tas om nästa år och läggs bredvid varandra.',
      ] },
    ],
  },
  {
    heading: 'När drönaren inte räcker',
    blocks: [
      { type: 'p', text: 'Kameran ser bara ytan. Lös puts behöver knackas på, fukt behöver mätas på plats och invändiga skador kräver andra metoder. Ett utfört arbete godkänns av en besiktningsman, inte av oss.' },
      { type: 'p', text: 'Hård vind, regn och dimma kan flytta flygningen. Nära flygplatser och i vissa områden behövs tillstånd. Det kontrollerar vi innan vi bokar dagen. Mer finns i guiden om [drönarkort, drönarkarta och regler](/kunskapsbank/regler-for-dronarflygning-i-sverige).' },
    ],
  },
  {
    heading: 'Så går uppdraget till',
    blocks: [
      { type: 'list', ordered: true, items: [
        '**Ni beskriver objektet.** Adress, storlek och vad ni vill få svar på räcker långt.',
        '**Ni får pris och upplägg.** Offerten säger vad som fotograferas och vad rapporten innehåller.',
        '**Vi flyger.** Piloten är EASA-certifierad och verksamheten är ansvarsförsäkrad.',
        '**Ni får rapporten.** Varje avvikelse är utmärkt på bild och ordnad efter hur bråttom det är.',
      ] },
    ],
  },
  {
    heading: 'Industri och Ex-klassade miljöer',
    blocks: [
      { type: 'p', text: 'Vi har erfarenhet av uppdrag i Ex-klassade zoner. Riskbedömning, avstånd och tillträde bestäms tillsammans med er skyddsorganisation. Läs om [drönarinspektion i Ex-klassade miljöer](/kunskapsbank/dronarinspektion-i-ex-klassade-miljoer).' },
    ],
  },
]

export default function DronarinspektionPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema({ name: 'Drönarinspektion', description, url: '/tjanster/dronarinspektion', serviceType: 'Drönarinspektion' })) }} />
      <Breadcrumbs items={[{ name: 'Hem', url: '/' }, { name: 'Drönarinspektion', url: '/tjanster/dronarinspektion' }]} />
      <Hero
        eyebrow="Tak, fasad, energi och industri"
        headline="Drönarinspektion"
        subheadline={`Från ${PRICE_SV.takLiten} exklusive moms. Vi fotograferar det som är högt, brant eller svårt att nå, och visar vad som behöver åtgärdas. I hela Sverige.`}
        ctaPrimary={{ label: 'Begär offert', href: '/kontakt' }}
        ctaSecondary={{ label: 'Alla från-priser', href: '/priser' }}
        photo={{ key: 'commercial', alt: 'Drönarbild av ett stort plåttak på en kontorsbyggnad' }}
      />
      <TrustBar items={['EASA-certifierade fjärrpiloter', 'Certifierad termograför', 'Ansvarsförsäkrade', 'Hela Sverige']} />
      <AnswerSections sections={sections} />
      <RelatedServices services={[
        { title: 'Takbesiktning', href: '/tjanster/takinspektion', description: 'Pris, rapport och vad styrelsen får ut.' },
        { title: 'Fasadbesiktning', href: '/tjanster/fasadinspektion', description: 'Sprickor och lös puts utan ställning.' },
        { title: 'Termografering', href: '/tjanster/termisk-inspektion', description: 'Se var värmen läcker ut.' },
      ]} />
      <KnowledgeLinks slugs={['vad-ar-dronarinspektion', 'dronarinspektion-vs-traditionell-inspektion', 'dronarinspektion-pa-vintern']} />
      <CtaBand headline="Vad behöver ni se?" description="Skicka adress och en rad om problemet. Ni får ett pris och ett förslag på upplägg." ctaLabel="Begär offert" />
    </>
  )
}
