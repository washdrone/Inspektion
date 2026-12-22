import type { Metadata } from 'next'
import { createMetadata } from '@/lib/metadata'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { AnswerSections } from '@/components/AnswerSections'
import type { ArticleSection } from '@/lib/articles/types'
import { FromPrices, PRICE_SV } from '@/components/FromPrices'
import { FaqAccordion } from '@/components/FaqAccordion'
import { CtaBand } from '@/components/CtaBand'
import { faqSchema } from '@/lib/schema'

export const metadata: Metadata = createMetadata({
  title: 'Priser på besiktning, termografering och inmätning',
  description:
    'Tak från 11 000 kr, fasad från 14 000 kr och termografering från 12 000 kr exkl. moms. Se exempel med storlek och vad som ingår i priset.',
  path: '/priser',
})

const included: ArticleSection[] = [
  {
    heading: "Vad ingår i priset?",
    blocks: [
      { type: 'list', items: [
        "**Planering:** vi kontrollerar luftrum, väder och vilka tillstånd som behövs.",
        "**Flygning:** en EASA-certifierad pilot fotograferar objektet. Värmebilder eller mätdata ingår när det står i offerten.",
        "**Analys:** avvikelser märks ut och prioriteras.",
        "**Rapport:** bilder, fynd och rekommenderade åtgärder. Leveranstiden står i offerten.",
      ] },
      { type: 'p', text: "Tillägg som termografering eller 3D-modell anges alltid för sig i offerten." },
    ],
  },
  {
    heading: "Är drönare billigare än ställning?",
    blocks: [
      { type: 'p', text: "Ofta, eftersom själva inspektionen kan göras utan att hyra och bygga ställning eller lift. Hur stor skillnaden blir beror på byggnaden. Behöver något lagas kan ställning ändå krävas, men då vet ni var den ska stå." },
    ],
  },
]

const faqItems = [
  {
    question: "Vad kostar inspektion av flera fastigheter?",
    answer: "Flera objekt i samma uppdrag ger normalt ett bättre pris per objekt, eftersom resa och planering delas. Skicka en lista med adresser så räknar vi på hela beståndet.",
  },
  {
    question: 'Kostar offerten något?',
    answer: 'Nej, prisförslaget är alltid kostnadsfritt och utan förpliktelser.',
  },
  {
    question: 'Finns det dolda kostnader?',
    answer: 'Nej. Priset i offerten inkluderar flygning, databearbetning och rapport. Eventuella tillkommande önskemål diskuteras alltid i förväg.',
  },
  {
    question: 'Erbjuder ni bättre villkor vid löpande avtal?',
    answer: 'Ja, löpande avtal med regelbundna inspektioner ger bättre villkor jämfört med enstaka uppdrag. Se vår sida om förvaltningsavtal.',
  },
  {
    question: 'Hur snabbt kan ni lämna prisförslag?',
    answer: 'Vi återkommer snarast med ett prisförslag baserat på er beskrivning.',
  },
  {
    question: 'Vad kostar det att lägga till termisk inspektion?',
    answer: 'Termisk inspektion ingår som tillval eller i kombinerade paket. Priset beror på objektets storlek. Kontakta oss för exakt prisuppgift.',
  },
]

export default function PriserPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqItems)) }}
      />

      <Breadcrumbs
        items={[
          { name: 'Hem', url: '/' },
          { name: 'Prisguide', url: '/priser' },
        ]}
      />

      <section className="section-padding">
        <div className="container-content text-center">
          <h1 className="page-heading">
            Priser
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-dark-500">
            Takbesiktning kostar från {PRICE_SV.takLiten} för upp till cirka 1&nbsp;000&nbsp;m². Fasadbesiktning kostar från{' '}
            {PRICE_SV.fasadLiten} för cirka 3&nbsp;000&nbsp;m² och termografering från {PRICE_SV.termo}, exklusive moms. Slutpriset beror på
            uppdraget och vad leveransen ska innehålla.
          </p>
        </div>
      </section>

      <FromPrices />

      <AnswerSections sections={included} />

      <section className="section-padding section-muted">
        <div className="container-content max-w-4xl">
          <h2 className="text-center section-heading">
            Vad påverkar priset?
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Objektets yta', desc: 'Större tak eller fasader kräver längre flygtid och mer bildbearbetning.' },
              { title: 'Antal våningsplan', desc: 'Flervåningsfasader kräver flera flygpass och mer detaljerad dokumentation.' },
              { title: 'Metod och kvalitetskrav', desc: 'Visuell eller termisk inspektion, fotogrammetri och LiDAR kräver olika insamling och bearbetning. För mätuppdrag påverkar även kvalitetskrav och markkontroll.' },
              { title: 'Leverans och format', desc: 'Enkel rapport, termisk analys, ortofoto eller 3D-modell påverkar bearbetningstiden.' },
              { title: 'Restid', desc: 'Objekt utanför storstadsregioner kan innebära restidstillägg.' },
              { title: 'Antal objekt', desc: 'Fler objekt i samma område ger volymfördelar. Löpande avtal ger bäst villkor.' },
            ].map((item) => (
              <div key={item.title} className="card">
                <h3 className="font-semibold text-dark-900">{item.title}</h3>
                <p className="mt-2 text-sm text-dark-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-content max-w-4xl">
          <h2 className="text-center section-heading">
            Tre avtalsmodeller
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-dark-500">
            Välj det upplägg som passar ert behov.
          </p>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: 'Enstaka inspektion',
                description: 'En enskild inspektion av tak, fasad eller anläggning.',
                features: [
                  'Flygning och datainsamling',
                  'Rapport med bilder och noteringar',
                  'Rekommenderade åtgärder',
                  'Digitalt bildarkiv',
                  'Analyserad rapport med åtgärdsförslag',
                ],
                highlighted: false,
              },
              {
                name: 'Flerobjektsavtal',
                description: 'Inspektion av flera fastigheter eller objekt inom samma avtal.',
                features: [
                  'Allt i Enstaka inspektion',
                  'Volymprissättning',
                  'Samordnad planering',
                  'Gemensam rapportering',
                  'Fast kontaktperson',
                ],
                highlighted: true,
              },
              {
                name: 'Förvaltningsavtal',
                description: 'Regelbundna inspektioner med fast intervall och pris.',
                features: [
                  'Allt i Flerobjektsavtal',
                  'Schemalagda inspektioner 1–2 ggr/år',
                  'Historisk jämförelse',
                  'Prioriterad hantering',
                  'Årsrapport med trendanalys',
                ],
                highlighted: false,
              },
            ].map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-2xl border p-6 md:p-8 shadow-card ${
                  tier.highlighted
                    ? 'border-accent-400/30 bg-accent-50 shadow-lg ring-2 ring-accent-400/20'
                    : 'border-dark-100 bg-white'
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-pill bg-accent-400 px-4 py-1 text-xs font-semibold text-dark-900">
                    Samordnad planering
                  </div>
                )}
                <h3 className="text-xl font-bold text-dark-900">{tier.name}</h3>
                <p className="mt-2 text-sm text-dark-500">{tier.description}</p>
                <ul className="mt-6 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-dark-700">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link
                    href="/kontakt"
                    className={`block w-full text-center ${
                      tier.highlighted
                        ? 'btn-primary'
                        : 'btn-secondary'
                    }`}
                  >
                    Begär prisförslag
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-dark-400">
            Vill ni veta mer om löpande avtal?{' '}
            <Link href="/forvaltningsavtal" className="link-inline">
              Läs om förvaltningsavtal
            </Link>
          </p>
        </div>
      </section>

      <section className="section-padding section-muted"><div className="container-content max-w-4xl">
        <h2 className="section-heading">Det här behöver framgå av offerten</h2>
        <ul className="mt-6 list-disc space-y-3 pl-6 text-base text-dark-600">
          <li>Objekt, plats och vad resultatet ska användas till.</li>
          <li>Datainsamling, analys och avgränsningar – inklusive eventuell termografi.</li>
          <li>Rapport, punktmoln, modeller och filformat: vad som ingår och vad som är tillval.</li>
          <li>För mätuppdrag: referenssystem, basyta och överenskomna kvalitetskrav.</li>
          <li>Tidplan, resor och hur väder eller ändrad omfattning hanteras.</li>
          <li>Vid återkommande uppdrag: intervall, jämförelseunderlag och tillgång till tidigare data.</li>
        </ul>
        <p className="mt-6 text-base">Beskriv det ni känner till i <Link href="/kontakt" className="link-inline">förfrågan</Link>. Vi stämmer av återstående frågor innan uppdragets omfattning fastställs.</p>
      </div></section>

      <FaqAccordion headline="Vanliga frågor om prissättning" items={faqItems} />

      <CtaBand
        headline="Begär ett kostnadsfritt prisförslag"
        description="Beskriv ert behov så återkommer vi snarast med ett prisförslag."
        ctaLabel="Begär prisförslag"
      />
    </>
  )
}
