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
  title: "Termografering av hus, tak och fasad – pris",
  description: "Termografering från 12 000 kr exkl. moms för cirka 1 000 m² tak och fasad. Se var värmen läcker ut. Certifierad termograför. Hela Sverige.",
  path: '/tjanster/termisk-inspektion',
})

const answers: ArticleSection[] = [
  {
    heading: "Vad kostar en termografi?",
    blocks: [
      { type: 'p', text: `Termografering av en byggnad kostar från ${PRICE_SV.termo} exklusive moms för cirka 1 000 m² tak och fasad. Solceller kostar från ${PRICE_SV.sol} för en anläggning på cirka 500 kWp.` },
      { type: 'p', text: "Priset beror på ytan, platsen och vad rapporten ska svara på. Flera hus i samma uppdrag planeras ihop, och priset står i offerten." },
    ],
  },
  {
    heading: "Termografering av flerbostadshus",
    blocks: [
      { type: 'p', text: "Klagar boende på kalla rum eller drag? Värmebilder av fasad och tak kan visa var värmen läcker ut. Bostadsrättsföreningen kan sedan undersöka de ställena närmare innan den bestämmer sig för nya fönster eller mer isolering." },
      { type: 'p', text: "Vi termograferar byggnadens utsida och solceller från luften. Elcentraler och elskåp kontrolleras på ett annat sätt. Se [eltermografering](/tjanster/eltermografering). Hur flygningen går till står i guiden om [termografering med drönare](/kunskapsbank/sa-fungerar-termografi-med-dronare)." },
    ],
  },
  {
    heading: "När på året ska man termografera ett hus?",
    blocks: [
      { type: 'p', text: "Under den kalla årstiden, när huset är uppvärmt och det är tydligt kallare ute än inne. Mulet väder eller mörker är bäst, eftersom solen annars värmer fasaden och stör bilden. Solceller är tvärtom: de termograferas i solsken när anläggningen producerar." },
    ],
  },
  {
    heading: "Kan man se genom väggar med värmekamera?",
    blocks: [
      { type: 'p', text: "Nej. Kameran ser bara ytans temperatur. En kall eller varm fläck kan ändå avslöja något bakom ytan, till exempel dålig isolering eller fukt. Orsaken måste ofta bekräftas på plats." },
    ],
  },
  {
    heading: "Certifierad termograför tolkar bilderna",
    blocks: [
      { type: 'p', text: "Vi har en certifierad termograför. Kameran lagrar ett temperaturvärde i varje bildpunkt, så att avvikelser kan mätas och jämföras i efterhand. Yta, reflexer och väder påverkar mätningen och vägs in i bedömningen." },
    ],
  },
]

const details: ArticleSection[] = [
  {
    heading: "Det här syns i en värmebild",
    blocks: [
      { type: 'list', items: [
        "**Fukt:** våta partier i tak och fasad kan avvika i temperatur mot torra.",
        "**Köldbryggor:** ställen där värmen leds ut genom konstruktionen.",
        "**Isoleringsbrister:** saknad, hoptryckt eller fuktig isolering.",
        "**Hotspots i solceller:** celler eller kontakter som blir för varma.",
        "**Överhettade komponenter:** kopplingar och transformatorer som syns från luften.",
        "**Läckande fjärrvärme:** varma stråk i marken ovanför ledningen.",
      ] },
      { type: 'p', text: "En värmebild visar temperaturen på ytan, inte orsaken. Fynden behöver ibland bekräftas med mätning eller provtagning på plats." },
    ],
  },
  {
    heading: "Tillfällen då termografering lönar sig",
    blocks: [
      { type: 'list', items: [
        "Energikostnaden är hög utan känd orsak.",
        "Ni misstänker fukt i tak eller fasad.",
        "Ni ska renovera och vill veta var insatsen gör nytta.",
        "Ni vill kontrollera resultatet efter en renovering.",
        "Ni behöver underlag i ett försäkringsärende.",
      ] },
    ],
  },
]

const faqItems = [
  {
    question: 'Vad är termisk inspektion med drönare?',
    answer:
      'Termisk inspektion innebär att en infraröd kamera monterad på en drönare mäter temperaturskillnader på ytor. Avvikelser i temperaturmönstret avslöjar problem som fukt, värmeläckage, elektriska fel och isoleringsbrister.',
  },
  {
    question: 'Vad betyder fullradiometrisk datainsamling?',
    answer:
      'Fullradiometrisk data innebär att varje pixel i den termiska bilden innehåller ett temperaturvärde med mätosäkerhet. Det möjliggör detaljerad efteranalys och jämförelse över tid, Mätningen påverkas bland annat av yta, emissivitet, reflektioner och väder.',
  },
  {
    question: 'Vilka tillämpningar finns för termisk inspektion?',
    answer:
      'Vanliga tillämpningar är energianalys av byggnader, fuktdetektering, kontroll av isolering, inspektion av elektriska installationer, övervakning av industriprocesser och kontroll av solcellsanläggningar.',
  },
  {
    question: 'Vilken tid på året ger bäst resultat?',
    answer:
      'För byggnadsinspektion ger kallare årstider ofta tydligare resultat tack vare större temperaturskillnad mellan inne och ute. För solceller och industri kan inspektion göras året runt under rätt förhållanden.',
  },
  {
    question: 'Kan termisk inspektion ersätta andra inspektionsmetoder?',
    answer:
      'Termisk inspektion är ett kompletterande verktyg som ger information som inte går att se med blotta ögat. I kombination med visuell inspektion ger det en mycket komplett bild.',
  },
  {
    question: 'Hur presenteras resultaten?',
    answer:
      'Ni får termogrammer med temperaturdata, RGB-referensbilder samt en analyserad rapport med identifierade avvikelser och rekommendationer.',
  },
  {
    question: 'Krävs speciella förberedelser inför inspektionen?',
    answer:
      'Det beror på tillämpningen. För byggnadsinspektion bör byggnaden vara uppvärmd och inga extrema väderomslag bör ha skett nyligen. Vi ger er detaljerade instruktioner vid bokning.',
  },
  {
    question: 'Kan ni utföra termisk inspektion inomhus?',
    answer:
      'Vår specialitet är drönarbaserad inspektion utomhus. För inomhusinspektioner, kontakta oss för att diskutera möjligheterna.',
  },
]

export default function TermiskInspektionPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema({
              name: 'Termografering av byggnader',
              description:
                'Termisk inspektion med drönare och infraröd kamera. Fullradiometrisk datainsamling för byggnader och industri.',
              url: '/tjanster/termisk-inspektion',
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
          { name: 'Termografering', url: '/tjanster/termisk-inspektion' },
        ]}
      />

      <Hero
        eyebrow="För brf och fastighetsägare"
        headline="Termografering av byggnader"
        subheadline={`Från ${PRICE_SV.termo} exklusive moms för cirka 1 000 m² tak och fasad. Värmebilder från drönare visar var värmen läcker ut. Ni får bilderna, tolkningen och en lista på det som bör undersökas närmare.`}
        ctaPrimary={{ label: 'Begär offert', href: '/kontakt?service=termisk-inspektion' }}
        ctaSecondary={{ label: 'Se hur det fungerar', href: '#process' }}
      />

      <TrustBar
        items={[
          'EASA-certifierade piloter',
          'Ansvarsförsäkrade',
          'Hela Sverige',
          'Fullradiometrisk IR-kamera',
        ]}
      />

      <AnswerSections sections={[...answers, ...details]} />

      <BenefitsGrid
        headline="Fördelar med termisk inspektion från luften"
        subtitle="Se det osynliga — infraröd teknik avslöjar problem som inte syns med blotta ögat."
        benefits={[
          {
            icon: 'camera',
            title: 'Fullradiometrisk data',
            description:
              'Varje pixel innehåller temperaturdata som behöver tolkas utifrån mätförhållandena, vilket möjliggör detaljerad analys och jämförelse över tid.',
          },
          {
            icon: 'building',
            title: 'Bred tillämpning',
            description:
              'Byggnader, industri, energianläggningar, elnät och infrastruktur — termisk inspektion har många användningsområden.',
          },
          {
            icon: 'shield',
            title: 'Förebyggande underhåll',
            description:
              'Upptäck problem innan de leder till haverier, vattenskador eller energiförluster.',
          },
          {
            icon: 'chart',
            title: 'Mätbar data',
            description:
              'Temperaturvärden ger kvantifierbara resultat som kan följas upp och jämföras mellan inspektioner.',
          },
          {
            icon: 'clock',
            title: 'Snabb överblick',
            description:
              'Stora ytor och svåråtkomliga områden inspekteras snabbt och säkert från luften.',
          },
          {
            icon: 'file',
            title: 'Professionell rapport',
            description:
              'Tydliga termogrammer med temperaturskala, analys och åtgärdsrekommendationer.',
          },
        ]}
      />

      <ProcessSteps
        id="process"
        headline="Så genomförs en termisk inspektion"
        steps={[
          {
            number: 1,
            title: 'Behovsdialog',
            description:
              'Vi diskuterar vad ni vill undersöka, bedömer förutsättningarna och planerar inspektionen för optimala väderförhållanden.',
          },
          {
            number: 2,
            title: 'IR-flygning',
            description:
              'Kommersiell inspektionsklass-UAV med branschledande termisk kamera flyger över objektet och samlar in fullradiometrisk data.',
          },
          {
            number: 3,
            title: 'Termisk analys',
            description:
              'Termogrammen bearbetas och analyseras. Avvikelser identifieras, klassificeras och dokumenteras.',
          },
          {
            number: 4,
            title: 'Leverans',
            description:
              'Ni får en professionell rapport med termogrammer, temperaturdata, referensbilder och konkreta rekommendationer.',
          },
        ]}
      />


      <Deliverables
        image="termisk-inspektion"
        headline="Det här ingår i leveransen"
        items={[
          {
            title: 'Fullradiometriska termogrammer',
            description:
              'Termiska bilder med temperaturvärden per pixel, med mätosäkerhet och metodförutsättningar, redo för djupanalys.',
          },
          {
            title: 'RGB-referensbilder',
            description:
              'Visuella bilder tagna parallellt med termogrammen för enkel orientering och jämförelse.',
          },
          {
            title: 'Avvikelseanalys',
            description:
              'Identifierade termiska avvikelser klassificerade och beskrivna med möjliga orsaker.',
          },
          {
            title: 'Temperaturprofiler',
            description:
              'Detaljerade temperaturmätningar längs utvalda linjer och punkter för kritiska områden.',
          },
          {
            title: 'Åtgärdsrekommendationer',
            description:
              'Konkreta förslag baserade på avvikelsernas typ och allvarlighetsgrad.',
          },
          {
            title: 'Digital rapport',
            description:
              'Komplett PDF-rapport med sammanfattning, metodik, resultat och bilagor.',
          },
        ]}
      />

      <FaqAccordion headline="Bra att veta innan ni beställer" items={faqItems} />

      <RelatedServices
        services={[
          {
            title: 'Fuktinspektion',
            href: '/tjanster/fuktinspektion',
            description:
              'Specialiserad termisk fuktdetektering för att lokalisera dolda fuktproblem.',
          },
          {
            title: 'Takbesiktning',
            href: '/tjanster/takinspektion',
            description:
              'Kombinerad visuell och termisk takinspektion med drönare.',
          },
          {
            title: 'Besiktning av solceller',
            href: '/tjanster/solcellsinspektion',
            description:
              'Termisk inspektion av solcellsanläggningar för att identifiera hotspots och defekta paneler.',
          },
        ]}
      />

      <KnowledgeLinks
        slugs={[
          'sa-fungerar-termografi-med-dronare',
          'koldbryggor-och-varmelackage',
          'dronarinspektion-pa-vintern',
        ]}
      />

      <CtaBand
        headline="Boka termisk inspektion"
        description="Avslöja dolda problem med infraröd teknik — kontakta oss för en kostnadsfri konsultation."
        ctaLabel="Begär offert"
        ctaHref="/kontakt?service=termisk-inspektion"
      />
    </>
  )
}
