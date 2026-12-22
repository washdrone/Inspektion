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

const description = 'Inmätning av mark, byggnader och upplag. Ni får höjder, ritning och modell i SWEREF 99 och RH 2000. För bygg, mark och fastighet i hela Sverige.'

export const metadata: Metadata = createMetadata({
  title: 'Inmätning av mark och byggnader – mätkonsult',
  description,
  path: '/tjanster/inmatning',
})

const sections: ArticleSection[] = [
  {
    heading: 'Vad vill ni använda måtten till?',
    blocks: [
      { type: 'table', caption: 'Behov och leverans', headers: ['Ni ska', 'Då behöver ni', 'Läs mer'], rows: [
        ['Söka bygglov', 'Inmätt tomt och ritning på kommunens karta', '[Situationsplan](/tjanster/situationsplan)'],
        ['Projektera mark eller väg', 'Höjdkurvor och terrängmodell', '[Terrängmodell](/tjanster/markmodellering)'],
        ['Räkna massor', 'Volym i kubikmeter mot en vald yta', '[Volymberäkning](/tjanster/volymberakning)'],
        ['Bygga om ett hus', 'Punktmoln och 3D-modell av tak och fasad', '[3D-modell](/tjanster/fotogrammetri-3d-modell)'],
        ['Mäta mark under träd', 'Laserskanning', '[LiDAR](/tjanster/lidar-skanning)'],
        ['Visa hur bygget går framåt', 'Skalriktig flygbild vid varje tillfälle', '[Ortofoto](/tjanster/3d-kartlaggning)'],
      ] },
    ],
  },
  {
    heading: 'Inmätning från luften eller från marken?',
    blocks: [
      { type: 'p', text: 'Vi mäter från luften, med stödpunkter på marken som kontroll. Det passar tomter, byggplatser, upplag, tak och fasader där hela ytan ska med.' },
      { type: 'p', text: 'Brunnar, ledningar i öppna schakt och enstaka detaljer med höga krav mäts bättre från marken med GNSS eller totalstation. Berätta vad som är viktigast, så säger vi om flygmätning räcker.' },
      { type: 'p', text: 'Hur metoden fungerar och vilka format ni kan få står på sidan om [inmätning med drönare](/tjanster/dronarinmatning).' },
    ],
  },
  {
    heading: 'Vad kostar en inmätning?',
    blocks: [
      { type: 'p', text: `Ytan, kravet på noggrannhet, platsen och vad som ska ritas avgör. Som jämförelse kostar laserskanning av cirka 5 hektar från ${PRICE_SV.lidar} exklusive moms. Ett mindre område med vanlig fotografering är ett enklare uppdrag. Priset står i offerten innan något bokas.` },
    ],
  },
  {
    heading: 'Koordinater som passar era ritningar',
    blocks: [
      { type: 'p', text: 'Vi levererar i SWEREF 99 med höjder i RH 2000. Har projektet ett annat system räknar vi om. Uppnådd noggrannhet redovisas i mätrapporten, så att projektören vet vad underlaget tål.' },
    ],
  },
  {
    heading: 'Det här gör vi inte',
    blocks: [
      { type: 'list', items: [
        '**Tomtgränser.** De bestäms av Lantmäteriet eller kommunens lantmäterimyndighet.',
        '**Nybyggnadskarta.** Den tar kommunen fram.',
        '**Konstruktion och projektering.** Vi levererar underlaget, projektören ritar.',
      ] },
    ],
  },
  {
    heading: 'Skicka med det här i förfrågan',
    blocks: [
      { type: 'list', items: [
        'En karta eller skärmbild med området markerat.',
        'Vad måtten ska användas till och hur noga de måste vara.',
        'Vilket filformat mottagaren vill ha, till exempel DWG eller LAS.',
        'När underlaget behövs.',
      ] },
    ],
  },
]

export default function InmatningPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema({ name: 'Inmätning av mark och byggnader', description, url: '/tjanster/inmatning', serviceType: 'Inmätning' })) }} />
      <Breadcrumbs items={[{ name: 'Hem', url: '/' }, { name: 'Inmätning', url: '/tjanster/inmatning' }]} />
      <Hero
        eyebrow="För bygg, mark och fastighet"
        headline="Inmätning av mark och byggnader"
        subheadline="Ska ni bygga, gräva eller räkna massor behöver ni veta hur det ser ut i dag. Vi mäter hela ytan med drönare och levererar höjder, ritning och modell som går rakt in i projektet."
        ctaPrimary={{ label: 'Begär offert', href: '/kontakt?service=dronarinmatning' }}
        ctaSecondary={{ label: 'Så fungerar metoden', href: '/tjanster/dronarinmatning' }}
        photo={{ key: 'volume', alt: 'Drönarbild av upplag på en arbetsplats' }}
      />
      <TrustBar items={['SWEREF 99 och RH 2000', 'Mätrapport med noggrannhet', 'EASA-certifierade fjärrpiloter', 'Hela Sverige']} />
      <AnswerSections sections={sections} />
      <RelatedServices services={[
        { title: 'Inmätning med drönare', href: '/tjanster/dronarinmatning', description: 'Metod, noggrannhet och filformat.' },
        { title: 'Situationsplan', href: '/tjanster/situationsplan', description: 'Inmätt tomt och ritning till bygglovet.' },
        { title: 'Volymberäkning', href: '/tjanster/volymberakning', description: 'Upplag och schakt i kubikmeter.' },
      ]} />
      <KnowledgeLinks slugs={['hur-noggrann-ar-dronarmatning', 'dtm-och-dsm-skillnaden', 'lidar-eller-fotogrammetri']} />
      <CtaBand headline="Behöver ni måtten till ett projekt?" description="Skicka området och vad det ska användas till. Vi föreslår metod och pris." ctaLabel="Begär offert" ctaHref="/kontakt?service=dronarinmatning" />
    </>
  )
}
