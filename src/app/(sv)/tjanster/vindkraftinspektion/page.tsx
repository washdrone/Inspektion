import type { Metadata } from 'next'
import { createMetadata } from '@/lib/metadata'
import { serviceSchema, faqSchema } from '@/lib/schema'
import { Hero } from '@/components/Hero'
import type { ArticleSection } from '@/lib/articles/types'
import { AnswerSections } from '@/components/AnswerSections'
import { PRICE_SV } from '@/components/FromPrices'
import { TrustBar } from '@/components/TrustBar'
import { BenefitsGrid } from '@/components/BenefitsGrid'
import { ProcessSteps } from '@/components/ProcessSteps'
import { Deliverables } from '@/components/Deliverables'
import { FaqAccordion } from '@/components/FaqAccordion'
import { CtaBand } from '@/components/CtaBand'
import { RelatedServices } from '@/components/RelatedServices'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { KnowledgeLinks } from '@/components/KnowledgeLinks'

export const metadata: Metadata = createMetadata({
  title: 'Inspektion av vindkraftverk – rotorblad och torn',
  description:
    'Inspektion av rotorblad och torn med drönare. Från 13 000 kr exkl. moms för två verk. Se när bladen bör kontrolleras och vad ni behöver ordna.',
  path: '/tjanster/vindkraftinspektion',
})

const answers: ArticleSection[] = [
  {
    heading: "Pris på inspektion av rotorblad",
    blocks: [
      { type: 'p', text: `Inspektion av rotorbladen på två vindkraftverk kostar från ${PRICE_SV.vind} exklusive moms. Antal verk, plats och rapportens innehåll påverkar slutpriset. Se [alla från-priser](/priser).` },
    ],
  },
  {
    heading: "Tidpunkt för kontroll av rotorblad",
    blocks: [
      { type: 'list', items: [
        "Före garantitidens slut, så att skador kan reklameras i tid.",
        "Efter åska, hagel eller hård vind.",
        "När verket producerar mindre eller låter annorlunda än tidigare.",
        "Med fast intervall, så att samma skada kan följas från år till år.",
      ] },
    ],
  },
  {
    heading: "Det ni ordnar före flygningen",
    blocks: [
      { type: 'p', text: "Verket måste stå stilla medan bladen fotograferas. Ni ger oss tillträde, en kontaktperson i driften och verkets typ och höjd. Har ni en tidigare rapport kan den användas som jämförelse." },
      { type: 'p', text: "Rapporten visar vilket blad skadan sitter på och hur allvarlig den bedöms vara. Reparationer görs av en bladtekniker." },
    ],
  },
]

const faqItems = [
  {
    question: 'Vilka delar av vindkraftverket inspekteras?',
    answer:
      'Vi inspekterar rotorblad (ledkant, bakkant och spets), tornet från topp till bas, nacellen och övergångszonen mellan torn och fundament. Alla ytor dokumenteras systematiskt.',
  },
  {
    question: 'Måste vindkraftverket stå stilla under inspektionen?',
    answer:
      'Ja, rotorn behöver stå stilla under inspektionen av bladen för att ge skarpa, detaljerade bilder. Vi koordinerar stoppet med er driftcentral för att minimera produktionsbortfall.',
  },
  {
    question: 'Vilka typer av bladskador kan ni identifiera?',
    answer:
      'Vi identifierar erosion på ledkanten, sprickor, delaminering, blixtnedslag, håligheter och ytskador. Både RGB-bilder och termisk analys används för att ge en komplett bedömning.',
  },
  {
    question: 'Hur jämförs drönarinspektion med repinspektion?',
    answer:
      'Drönarinspektion är snabbare och kräver inte att tekniker arbetar på höjd vid rotorbladen. Det minskar risken och förkortar den tid verket behöver stå stilla.',
  },
  {
    question: 'Kan ni inspektera hela vindkraftparker?',
    answer:
      'Ja, vi inspekterar enskilda verk såväl som stora vindkraftparker med många turbiner. Kontakta oss för planering och upplägg anpassat efter er parks storlek.',
  },
  {
    question: 'Hur hanteras väderförhållanden?',
    answer:
      'Flygsäkerheten är avgörande. Vi flyger inte i kraftig vind, regn eller dålig sikt. Inspektion planeras efter väderprognos och vi har flexibilitet att anpassa tidplanen.',
  },
  {
    question: 'Kan resultaten användas för garantiärenden?',
    answer:
      'Ja, vår dokumentation ger ett objektivt underlag med högupplösta bilder och skadeklassificering som kan användas vid garantianspråk och försäkringsärenden.',
  },
  {
    question: 'Hur ofta bör vindkraftverk inspekteras?',
    answer:
      'Inspektionsintervallet beror på verkets ålder, placering och driftförhållanden. Vi hjälper er att ta fram en inspektionsplan anpassad efter era turbiner.',
  },
]

export default function VindkraftinspektionPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema({
              name: 'Inspektion av vindkraftverk',
              description:
                'Professionell vindkraftinspektion med drönare. Inspektera rotorblad, torn och nacelle utan reparbete.',
              url: '/tjanster/vindkraftinspektion',
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema(faqItems)),
        }}
      />

      <Breadcrumbs
        items={[
          { name: 'Hem', url: '/' },
          { name: 'Vindkraftinspektion', url: '/tjanster/vindkraftinspektion' },
        ]}
      />

      <Hero
        eyebrow="För ägare och driftansvariga"
        headline="Inspektion av vindkraftverk"
        subheadline={`Från ${PRICE_SV.vind} exklusive moms för två verk. Vi fotograferar rotorblad, torn och maskinhus med drönare, utan att någon klättrar. Rapporten visar vilket blad skadan sitter på och hur allvarlig den bedöms vara.`}
        ctaPrimary={{ label: 'Begär offert', href: '/kontakt?service=vindkraftinspektion' }}
        ctaSecondary={{ label: 'Se hur det fungerar', href: '#process' }}
      />

      <TrustBar
        items={[
          'EASA-certifierade piloter',
          'Ansvarsförsäkrade',
          'Hela Sverige',
          'Bladinspektion på nära håll',
        ]}
      />

      <AnswerSections sections={answers} />

      <BenefitsGrid
        headline="Varför vindkraftinspektion med drönare?"
        subtitle="Effektivare, säkrare och mer detaljerad inspektion av vindkraftverk."
        benefits={[
          {
            icon: 'shield',
            title: 'Säkrare inspektion',
            description:
              'Ingen personal behöver arbeta på höjd vid rotorbladen. Eliminerar risken med reparbete och klättring.',
          },
          {
            icon: 'clock',
            title: 'Kortare stillestånd',
            description:
              'Drönarinspektion går snabbare än traditionella metoder, vilket minskar den tid verket behöver stå stilla.',
          },
          {
            icon: 'camera',
            title: 'Detaljerade bladbilder',
            description:
              'Högupplösta närbilder av ledkanter, spetsar och bladytor avslöjar erosion, sprickor och delaminering.',
          },
          {
            icon: 'chart',
            title: 'Termisk analys',
            description:
              'Branschledande termisk kamera kan identifiera interna bladskador och strukturella avvikelser som inte syns visuellt.',
          },
          {
            icon: 'building',
            title: 'Hela verket',
            description:
              'Vi inspekterar blad, torn, nacelle och övergångszoner i ett och samma besök.',
          },
          {
            icon: 'file',
            title: 'Dokumentation för garantier',
            description:
              'Strukturerade rapporter med skadeklassificering som kan användas för garantianspråk och försäkringsärenden.',
          },
        ]}
      />

      <ProcessSteps
        id="process"
        headline="Så genomförs en vindkraftinspektion"
        steps={[
          {
            number: 1,
            title: 'Planering & koordinering',
            description:
              'Vi planerar inspektionen med er driftcentral, koordinerar rotorstopp och väljer rätt väderförhållanden.',
          },
          {
            number: 2,
            title: 'Bladinspektion',
            description:
              'Drönaren flyger nära varje blad och dokumenterar ledkant, bakkant och spets med högupplöst kamera.',
          },
          {
            number: 3,
            title: 'Torn & nacelle',
            description:
              'Tornet inspekteras från topp till bas. Nacellen dokumenteras visuellt och med termisk kamera.',
          },
          {
            number: 4,
            title: 'Rapport & uppföljning',
            description:
              'Ni får en komplett inspektionsrapport med skadeklassificering, bilder och åtgärdsrekommendationer.',
          },
        ]}
      />


      <Deliverables
        image="vindkraftinspektion"
        headline="Det här ingår i leveransen"
        items={[
          {
            title: 'Bladrapport',
            description:
              'Detaljerad dokumentation av varje blad med högupplösta bilder av alla identifierade skador.',
          },
          {
            title: 'Torninspektion',
            description:
              'Visuell dokumentation av tornets skick, inklusive korrosion, sprickor och ytskador.',
          },
          {
            title: 'Termiska analyser',
            description:
              'Termogrammer av blad och nacelle för att identifiera interna avvikelser.',
          },
          {
            title: 'Skadeklassificering',
            description:
              'Standardiserad klassificering av skador efter typ och allvarlighetsgrad.',
          },
          {
            title: 'Åtgärdsrekommendationer',
            description:
              'Prioriterade förslag på reparationer och tidplan för uppföljande åtgärder.',
          },
          {
            title: 'Digital rapport',
            description:
              'Komplett inspektionsrapport i PDF med sammanfattning, detaljbilagor och referensbilder.',
          },
        ]}
      />

      <FaqAccordion headline="Bra att veta innan ni beställer" items={faqItems} />

      <RelatedServices
        services={[
          {
            title: 'Industriinspektion',
            href: '/tjanster/industriinspektion',
            description:
              'Inspektion av industrianläggningar, skorstenar, cisterner och annan infrastruktur.',
          },
          {
            title: 'Termografering',
            href: '/tjanster/termisk-inspektion',
            description:
              'Generell infraröd inspektion för att identifiera värmeavvikelser och dolda problem.',
          },
          {
            title: '3D-kartläggning',
            href: '/tjanster/3d-kartlaggning',
            description:
              'Skapa 3D-modeller av vindkraftparker för planering, dokumentation och BIM.',
          },
        ]}
      />

      <KnowledgeLinks
        slugs={[
          'vindkraftinspektion-sa-gar-det-till',
          'dronarinspektion-vs-traditionell-inspektion',
          'hotspots-i-solceller',
        ]}
      />

      <CtaBand
        headline="Boka vindkraftinspektion"
        description="Håll era turbiner i optimalt skick — kontakta oss för offert och planering."
        ctaLabel="Begär offert"
        ctaHref="/kontakt?service=vindkraftinspektion"
      />
    </>
  )
}
