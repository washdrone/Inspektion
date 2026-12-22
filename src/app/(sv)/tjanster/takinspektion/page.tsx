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
  title: "Takbesiktning för brf och fastigheter – pris",
  description: "Takbesiktning från 11 000 kr exkl. moms, upp till cirka 1 000 m² tak. Hela taket på bild och en rapport till underhållsplanen. Hela Sverige.",
  path: '/tjanster/takinspektion',
})

const answers: ArticleSection[] = [
  {
    heading: "Vem kan inspektera ett tak?",
    blocks: [
      { type: 'p', text: "En drönaroperatör, en takläggare eller en besiktningsman. Drönaren visar hela takets skick utan att någon klättrar. Ska ett utfört takarbete godkännas mot avtal behövs en besiktningsman, och det är inte vi. Misstänks fukt under tätskiktet behövs också en kontroll på plats." },
    ],
  },
  {
    heading: "Hur vet man att det är dags att byta tak?",
    blocks: [
      { type: 'p', text: "Tecken är många trasiga pannor, sprickor i tätskiktet, rost i plåten och läckage som kommer tillbaka. Sitter skadorna på några få ställen räcker ofta en lagning. En genomgång av hela taket visar vilket som gäller." },
    ],
  },
  {
    heading: "Måste man byta tak efter 50 år?",
    blocks: [
      { type: 'p', text: "Nej. Skicket avgör, inte åldern. Material, läge och underhåll gör att två lika gamla tak kan vara i helt olika skick. Dokumentera taket innan ni bestämmer er." },
    ],
  },
  {
    heading: "Vad rapporten ger som bara foton inte ger",
    blocks: [
      { type: 'p', text: "Det finns billigare flygningar där ni bara får bilderna. Då måste någon annan leta efter skadorna och bedöma dem. Hos oss är det arbetet gjort: varje avvikelse är markerad, placerad på taket och ordnad efter hur bråttom det är." },
      { type: 'p', text: "Vi lagar inte tak och säljer inga takbyten. Vill ni veta mer om själva metoden? Läs [takbesiktning med drönare, steg för steg](/kunskapsbank/sa-gar-en-takinspektion-till)." },
    ],
  },
  {
    heading: "Det styrelsen får ut av rapporten",
    blocks: [
      { type: 'list', items: ["**Skicket i dag:** vilka skador som finns och var de sitter.", "**Ordningen:** vad som behöver åtgärdas nu och vad som kan vänta.", "**Nästa steg:** vad som ska undersökas på plats innan ni begär in priser."] },
      { type: 'p', text: "Läs mer i [guiden för bostadsrättsföreningar](/kunskapsbank/dronarinspektion-for-bostadsrattsforeningar)." },
    ],
  },
]

const details: ArticleSection[] = [
  {
    heading: "Skador som syns från luften",
    blocks: [
      { type: 'p', text: "Vanliga bilder visar det som går att se på ytan:" },
      { type: 'list', items: [
        "Sprickor och hål i tätskikt",
        "Lossnade eller trasiga takpannor",
        "Skadade plåtbeslag och fogar",
        "Mossa och annan växtlighet",
        "Sättningar och deformationer",
        "Igensatta brunnar och dålig avvattning",
      ] },
      { type: 'p', text: "Värmebilder kan ge tecken på fukt under tätskiktet, bristande isolering och läckage vid genomföringar. En avvikelse i värmebilden behöver bekräftas på plats. Metoden används på platta tak, sadeltak, pulpettak, industritak och gröna tak." },
    ],
  },
]

const faqItems = [
  {
    "question": "Hur går en takinspektion till?",
    "answer": "Vi stämmer av vilka takytor och frågor som ingår, planerar flygningen och samlar in bilder. Termisk inspektion planeras efter uppdragets behov och lämpliga förhållanden. Materialet analyseras och sammanställs i en rapport."
  },
  {
    "question": "Vad visar en termisk takinspektion?",
    "answer": "Temperaturavvikelser kan indikera exempelvis fukt eller isoleringsbrister. De behöver tolkas utifrån material och förhållanden. Rapporten kan peka ut områden för vidare undersökning; en värmebild ensam fastställer inte alltid orsaken."
  },
  {
    "question": "Vad ingår i rapporten?",
    "answer": "Rapportens innehåll bestäms i offerten. Bilddokumentation, markerade avvikelser och rekommenderad uppföljning beskrivs tillsammans med eventuell termisk analys, kartöverlägg och övriga leveranskrav."
  },
  {
    "question": "Kan rapporten användas i underhållsplanen?",
    "answer": "Rapporten ger dokumentation av synligt skick och fynd som kan användas i underhållsplaneringen. Den ersätter inte eventuella kompletterande undersökningar, dimensionering eller projektering av en åtgärd."
  },
  {
    "question": "Behöver vi vara på plats?",
    "answer": "Tillträde, kontaktperson och eventuell medverkan stäms av under planeringen. Behovet beror på fastigheten och uppdragets omfattning."
  },
  {
    "question": "Vad händer vid olämpligt väder?",
    "answer": "Flygning och eventuell termografi behöver lämpliga förhållanden. Tidpunkt och behov av omplanering stäms av för uppdraget."
  },
  {
    "question": "Vad styr pris och leveranstid?",
    "answer": "Takets storlek, tillgänglighet, plats, metod och rapportens omfattning påverkar upplägget. Ange adress, ungefärlig takyta, ert problem och önskad tidpunkt. Pris och tidplan anges i offerten."
  },
  {
    question: "Är en takinspektion samma sak som en takbesiktning?",
    answer: "Nej, inte alltid. Vår takinspektion dokumenterar takets synliga skick med drönare. En besiktning av ett utfört arbete görs av en besiktningsman mot avtal och branschregler.",
  },
]

export default function TakinspektionPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema({
              name: 'Takbesiktning',
              description:
                "Få en dokumenterad överblick över takets synliga skick och områden som behöver undersökas närmare. Vi samlar in högupplösta bilder och, när uppdrag och förhållanden medger det, termiska data. Ni får en rapport med markerade avvikelser och rekommendationer för fortsatt uppföljning.",
              url: '/tjanster/takinspektion',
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
          { name: 'Takbesiktning', url: '/tjanster/takinspektion' },
        ]}
      />

      <Hero
        eyebrow="För brf och fastighetsägare"
        headline="Takbesiktning"
        subheadline={`Från ${PRICE_SV.takLiten} exklusive moms, upp till cirka 1 000 m² tak. Vi fotograferar hela taket med drönare och märker ut skadorna vi ser. Ni får en rapport till underhållsplanen och till dem ni begär pris av.`}
        ctaPrimary={{ label: "Begär offert på takbesiktning", href: '/kontakt?service=takinspektion' }}
        ctaSecondary={{ label: 'Se hur det fungerar', href: '#process' }}
      />

      <TrustBar
        items={[
          'EASA-certifierade piloter',
          'Ansvarsförsäkrade',
          'Hela Sverige',
          'Termisk kamera',
        ]}
      />

      <AnswerSections sections={[...details, ...answers]} />

      <Deliverables
        image="takinspektion"
        headline="Leveransens delar – omfattning enligt offert"
        items={[
          {
            title: 'Högupplösta flygbilder',
            description:
              'RGB-bilder av överenskomna, synliga takytor med närbilder av identifierade avvikelser.',
          },
          {
            title: 'Termiska kartor',
            description:
              'När termografi ingår: termogram som visar temperaturfördelning och markerade avvikelser.',
          },
          {
            title: 'Skadeklassificering',
            description:
              'Varje identifierat problem klassificeras efter allvarlighetsgrad och prioritet.',
          },
          {
            title: 'Åtgärdsrekommendationer',
            description:
              'Konkreta förslag på åtgärder baserade på analysens resultat.',
          },
          {
            title: 'Digital rapport',
            description:
              'Komplett inspektionsrapport i PDF-format med sammanfattning och detaljbilagor.',
          },
          {
            title: 'Kartöverlägg',
            description:
              'Georeferering och format för ert fastighetssystem stäms av i offerten.',
          },
        ]}
      />

      <BenefitsGrid
        headline="Fördelarna med drönarbaserad takinspektion"
        subtitle="Bilddokumentation som hjälper förvaltare och fastighetsägare att prioritera nästa steg."
        benefits={[
          {
            icon: 'shield',
            title: 'Ökad säkerhet',
            description:
              'Datainsamling från luften minskar behovet av takåtkomst. Kompletterande undersökningar kan ändå kräva tillträde.',
          },
          {
            icon: 'clock',
            title: 'Snabbare genomförande',
            description:
              'Svåråtkomliga takytor kan dokumenteras från luften. Tidsåtgången bedöms efter objekt och omfattning.',
          },
          {
            icon: 'camera',
            title: 'Termisk analys',
            description:
              'Termiska data kan visa temperaturavvikelser som behöver tolkas och vid behov undersökas vidare.',
          },
          {
            icon: 'chart',
            title: 'Detaljerad dokumentation',
            description:
              'Bilder och markerade avvikelser ger dokumenterat underlag för underhållsplanering och fortsatt undersökning.',
          },
          {
            icon: 'building',
            title: 'Anpassat till fastigheten',
            description:
              'Takets utformning, material och siktförhållanden styr vad som går att dokumentera.',
          },
          {
            icon: 'file',
            title: 'Tydliga rapporter',
            description:
              'Varje inspektion resulterar i en överskådlig rapport med prioriterade åtgärdsförslag.',
          },
        ]}
      />

      <ProcessSteps
        id="process"
        headline="Så genomförs en takinspektion"
        steps={[
          {
            number: 1,
            title: 'Kontakt & planering',
            description:
              'Vi diskuterar era behov, gör en riskbedömning och planerar flygningen efter fastighetens förutsättningar.',
          },
          {
            number: 2,
            title: 'Flygning & datainsamling',
            description:
              'Våra EASA-certifierade piloter genomför flygningen med kommersiell inspektionsklass-UAV och termisk kamera.',
          },
          {
            number: 3,
            title: 'Analys & bearbetning',
            description:
              'Vi analyserar alla bilder och termiska data för att identifiera skador, fukt och avvikelser.',
          },
          {
            number: 4,
            title: 'Rapport & leverans',
            description:
              'Ni får en tydlig rapport med bilder, termogrammer och prioriterade åtgärdsrekommendationer.',
          },
        ]}
      />

      <FaqAccordion headline="Bra att veta innan ni beställer" items={faqItems} />

      <RelatedServices
        services={[
          {
            title: 'Fasadbesiktning',
            href: '/tjanster/fasadinspektion',
            description:
              'Inspektion av fasader och byggnadsskal med högupplöst kamera och termisk analys.',
          },
          {
            title: 'Fuktinspektion',
            href: '/tjanster/fuktinspektion',
            description:
              'Termisk undersökning av avvikelser som kan indikera fukt och behöva följas upp.',
          },
          {
            title: 'Besiktning av solceller',
            href: '/tjanster/solcellsinspektion',
            description:
              'Termisk inspektion av solcellsanläggningar för att identifiera defekta paneler.',
          },
        ]}
      />

      <KnowledgeLinks
        slugs={[
          'sa-gar-en-takinspektion-till',
          'stormskador-pa-tak-dokumentation',
          'taksakerhet-vid-inspektion-och-underhall',
        ]}
      />

      <CtaBand
        headline="Få underlag för takets nästa underhållsbeslut"
        description="Kontakta oss för en kostnadsfri konsultation och offert anpassad efter era behov."
        ctaLabel="Begär offert på takinspektion"
        ctaHref="/kontakt?service=takinspektion"
      />
    </>
  )
}
