import type { Metadata } from 'next'
import { createMetadata } from '@/lib/metadata'
import { serviceSchema, faqSchema } from '@/lib/schema'
import { Hero } from '@/components/Hero'
import type { ArticleSection } from '@/lib/articles/types'
import { AnswerSections } from '@/components/AnswerSections'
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
  title: "Digital tvilling av fastighet och anläggning",
  description: "Digital tvilling av fastighet: en måttriktig 3D-modell av tak, fasad och mark som mäts om över tid. Underlag för förvaltning och bygg. Hela Sverige.",
  path: '/tjanster/digital-tvilling',
})

const answers: ArticleSection[] = [
  {
    heading: 'Hur skapar man en digital tvilling?',
    blocks: [
      { type: 'list', ordered: true, items: [
        '**Bestäm vad den ska svara på.** Det avgör vad som mäts och hur ofta.',
        '**Mät in objektet.** Första mätningen blir utgångsläget, i ett bestämt koordinatsystem.',
        '**Bygg modellen.** Bilderna blir 3D-modell, punktmoln och ortofoto.',
        '**Koppla på information.** Ritningar, driftdata och sensorer kopplas på av er eller er systemleverantör.',
        '**Mät om.** Varje ny mätning läggs ovanpå den förra, så att skillnaden syns.',
      ] },
      { type: 'p', text: 'Vi gör inmätningen, modellen och de återkommande mätningarna. Bestäm också vem hos er som äger tvillingen, annars slutar den uppdateras.' },
    ],
  },
  {
    heading: 'Vad en digital tvilling används till',
    blocks: [
      { type: 'list', items: [
        '**Förvaltning:** följ skicket på tak, fasad och mark mellan besiktningarna.',
        '**Byggen:** stäm av framdriften mot tidplanen. Se [fotodokumentation av byggprojekt](/kunskapsbank/byggdokumentation-med-dronare).',
        '**Ombyggnad:** ta ut nuläget som [BIM-underlag](/tjanster/bim-underlag).',
        '**Samarbete:** beställare, projektör och entreprenör utgår från samma bild.',
      ] },
    ],
  },
]

const faqItems = [
  {
    question: 'Är en digital tvilling samma sak som en BIM-modell?',
    answer:
      'Nej. En BIM-modell beskriver byggdelar med egenskaper, ofta för något som ska byggas. En digital tvilling utgår från inmätt verklighet och visar hur objektet ser ut vid varje mättillfälle. De kompletterar varandra.',
  },
  {
    question: 'Behöver man dyr programvara för att titta på den?',
    answer:
      'Nej, inte för att se den. Materialet kan levereras i en visning som öppnas i vanlig webbläsare. För att arbeta vidare med mätdata i projektering krävs CAD- eller BIM-program.',
  },
  {
    question: 'Passar en digital tvilling för mindre fastigheter?',
    answer:
      'Det beror mer på hur snabbt objektet förändras än på storleken. Ett litet hus som byggs om har nytta av återkommande mätning. En stor anläggning som sällan ändras klarar sig ofta med en enda dokumentation.',
  },
  {
    question: 'Vad skiljer den från en vanlig 3D-modell?',
    answer:
      'En vanlig 3D-modell är en ögonblicksbild — korrekt den dag den mättes in och successivt mindre aktuell därefter. En digital tvilling uppdateras enligt en överenskommen rytm och behåller historiken, så att både nuläget och förändringen mellan mättillfällen kan avläsas. Skillnaden ligger i uppdateringen, inte i själva modelltekniken.',
  },
  {
    question: 'Hur ofta behöver den uppdateras?',
    answer:
      'Det styrs av hur snabbt objektet förändras och vad tvillingen ska användas till. En byggarbetsplats i aktiv produktion behöver tätare uppdatering än en färdig anläggning som främst dokumenteras för förvaltning. Vi kommer överens om en intervall som matchar behovet — tätare när det händer mycket, glesare i lugnare skeden.',
  },
  {
    question: 'Vilken data ingår i en digital tvilling?',
    answer:
      'Grunden är fotogrammetri som ger 3D-modell, punktmoln och ortofoto. Vid behov kompletteras den med laserskanning för mark under vegetation och med termisk data för att dokumentera värmerelaterade förhållanden. Vilka datakällor som ingår bestäms av vad tvillingen ska svara på.',
  },
  {
    question: 'Hur jämförs olika mättillfällen?',
    answer:
      'Eftersom varje mätning georefereras till samma koordinatsystem ligger datumen i samma läge och kan läggas över varandra. Jämförelsevyer visar vad som tillkommit, tagits bort eller ändrats mellan två tillfällen — användbart för produktionsuppföljning och för att belägga hur något såg ut vid en viss tidpunkt.',
  },
  {
    question: 'Vem kan komma åt tvillingen?',
    answer:
      'Materialet levereras så att det kan delas mellan de parter ni väljer — beställare, projektörer, entreprenörer och förvaltning. Att alla ser samma måttriktiga underlag minskar tolkningsutrymmet i diskussioner om läge, omfattning och skick.',
  },
  {
    question: 'Kan tvillingen användas för förvaltning av färdiga anläggningar?',
    answer:
      'Ja. För förvaltning fungerar den som en visuell och måttriktig dokumentation av anläggningens skick, som uppdateras vid återkommande tillfällen. Förändringar mellan besök blir synliga, vilket ger stöd åt underhållsplanering och åt beslut om åtgärder.',
  },
  {
    question: 'Hur kommer vi igång?',
    answer:
      'Berätta om objektet, hur ofta det förändras och vad ni vill kunna följa. Vi föreslår ett upplägg med mätintervall, datakällor och leveransinnehåll, samt leveranstid enligt offert för varje mättillfälle.',
  },
]

export default function DigitalTvillingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema({
              name: 'Digital tvilling av byggnader och anläggningar',
              description:
                'En måttriktig digital kopia av byggnaden eller anläggningen som uppdateras vid återkommande drönarflygningar och visar förändring över tid.',
              url: '/tjanster/digital-tvilling',
              serviceType: 'Digital tvilling',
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
          { name: 'Digital tvilling', url: '/tjanster/digital-tvilling' },
        ]}
      />

      <Hero
        eyebrow="Kartläggning & 3D för företag"
        headline="Digital tvilling av fastigheter och anläggningar"
        subheadline="Vi mäter in byggnaden från luften och levererar en måttriktig modell. Modellen uppdateras när ni behöver det, så att förvaltning, projektörer och entreprenörer ser samma sak."
        ctaPrimary={{ label: 'Begär offert', href: '/kontakt?service=digital-tvilling' }}
        ctaSecondary={{ label: 'Så byggs tvillingen', href: '#process' }}
      />

      <TrustBar
        items={[
          'Återkommande uppdatering',
          'RTK/GNSS-positionering',
          'Jämförbar tidsserie',
          'Hela Sverige',
        ]}
      />

      <AnswerSections sections={answers} />

      <BenefitsGrid
        headline="Varför en digital tvilling?"
        subtitle="Ett underlag som följer objektet över tid i stället för att åldras direkt efter leverans."
        benefits={[
          {
            icon: 'building',
            title: 'Alltid aktuellt nuläge',
            description:
              'Modellen byggs om vid varje flygning, så att den speglar hur objektet ser ut nu och inte hur det såg ut en gång.',
          },
          {
            icon: 'chart',
            title: 'Förändring blir mätbar',
            description:
              'Jämförelse mellan två datum visar vad som tillkommit, tagits bort eller flyttats — i modell och i mått.',
          },
          {
            icon: 'clock',
            title: 'Produktionsuppföljning',
            description:
              'Byggskedet dokumenteras löpande så att framdrift kan följas och stämmas av mot plan.',
          },
          {
            icon: 'file',
            title: 'Dokumenterad historik',
            description:
              'Varje mättillfälle sparas som ett eget underlag och kan tas fram i efterhand när något behöver beläggas.',
          },
          {
            icon: 'camera',
            title: 'Flera datakällor i ett',
            description:
              'Fotogrammetri, LiDAR och termisk data kombineras efter behov i samma sammanhållna underlag.',
          },
          {
            icon: 'shield',
            title: 'Gemensam bild mellan parter',
            description:
              'Beställare, projektörer och entreprenörer ser samma måttriktiga underlag, vilket minskar tolkningsutrymmet.',
          },
        ]}
      />

      <ProcessSteps
        id="process"
        headline="Så byggs och underhålls tvillingen"
        steps={[
          {
            number: 1,
            title: 'Upplägg',
            description:
              'Vi går igenom vad tvillingen ska svara på, vilka datakällor som behövs och hur ofta objektet ska mätas in.',
          },
          {
            number: 2,
            title: 'Basmätning',
            description:
              'Objektet mäts in med RTK/GNSS och blir tidsseriens utgångsläge — grunden som alla senare mätningar jämförs mot.',
          },
          {
            number: 3,
            title: 'Modellbygge',
            description:
              'Data bearbetas till 3D-modell, punktmoln och ortofoto, georefererat i valt koordinatsystem.',
          },
          {
            number: 4,
            title: 'Återkommande uppdatering',
            description:
              'Vid varje nytt tillfälle flygs samma upplägg så att mättillfällena blir jämförbara med varandra.',
          },
          {
            number: 5,
            title: 'Jämförelse & delning',
            description:
              'Ni får jämförelsevyer mellan datum och en delbar visning där alla berörda kan se samma nuläge.',
          },
        ]}
      />

      <Deliverables
        image="digital-tvilling"
        headline="Det här ingår i leveransen"
        items={[
          {
            title: '3D-modell',
            description:
              'Måttriktig modell av byggnaden eller anläggningen som byggs om vid varje mättillfälle.',
          },
          {
            title: 'Punktmoln',
            description:
              'Georefererat punktmoln som grund för mätning, analys och vidare bearbetning.',
          },
          {
            title: 'Ortofoto',
            description:
              'Geometriskt korrigerad flygbild i skala över objektet och omgivande yta.',
          },
          {
            title: 'Tidsserie med jämförelsevyer',
            description:
              'Mättillfällena samlade i ordning med vyer som visar förändringen mellan valda datum.',
          },
          {
            title: 'Delbar visning',
            description:
              'Åtkomst som kan delas med projektörer, entreprenörer och förvaltning utan specialprogram.',
          },
          {
            title: 'Dokumentationspaket per mättillfälle',
            description:
              'Bilder, modeller och metoduppgifter samlade per datum så att varje tillfälle går att belägga.',
          },
        ]}
      />

      <FaqAccordion headline="Bra att veta innan ni beställer" items={faqItems} />

      <RelatedServices
        services={[
          {
            title: 'Fotogrammetri & 3D-modell',
            href: '/tjanster/fotogrammetri-3d-modell',
            description:
              'Modelltekniken som utgör tvillingens grund — punktmoln och texturerade 3D-modeller.',
          },
          {
            title: 'Termografering',
            href: '/tjanster/termisk-inspektion',
            description:
              'Termisk data som komplement när värmerelaterade förhållanden ska dokumenteras över tid.',
          },
          {
            title: 'BIM-underlag',
            href: '/tjanster/bim-underlag',
            description:
              'Inmätt verklighet i utbytesformat som era projektörer arbetar vidare med.',
          },
        ]}
      />

      <KnowledgeLinks
        slugs={[
          'byggdokumentation-med-dronare',
          '3d-modeller-av-byggnader-anvandningsomraden',
        ]}
      />

      <CtaBand
        headline="Vill ni följa ert objekt över tid?"
        description="Berätta om anläggningen och hur ofta den förändras så föreslår vi ett upplägg för mätintervall och leverans."
        ctaLabel="Begär offert"
        ctaHref="/kontakt?service=digital-tvilling"
      />
    </>
  )
}
