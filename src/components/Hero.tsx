'use client'

import {usePathname} from 'next/navigation'
import {SurveyPhoto, photoKey} from './Survey'
import Link from 'next/link'
import { trackEvent } from '@/lib/analytics'
import { useReveal } from '@/hooks/useReveal'
import { useCountUp } from '@/hooks/useCountUp'
import { PRICE_SV } from './FromPrices'

interface HeroProps {
  headline: string
  subheadline: string
  /** Kategoritext ovanför rubriken. Default passar inspektionstjänster. */
  eyebrow?: string
  ctaPrimary?: { label: string; href: string }
  ctaSecondary?: { label: string; href: string }
  stats?: { value: string; label: string }[]
  /** Bild ur gallery.json för sidor utan egen rad i routes, till exempel orterna. */
  photo?: { key: string; alt: string }
}

function AnimatedStat({ value, label, visible, index }: { value: string; label: string; visible: boolean; index: number }) {
  const numericMatch = value.match(/^(\d+)(.*)$/)
  const numericValue = numericMatch ? parseInt(numericMatch[1], 10) : null
  const suffix = numericMatch ? numericMatch[2] : ''
  const count = useCountUp(numericValue ?? 0, visible)

  return (
    <div
      className="transition-all duration-700"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transitionDelay: `${index * 100 + 400}ms`,
      }}
    >
      <div className="text-3xl font-extrabold text-white md:text-4xl">
        {numericValue !== null ? `${count}${suffix}` : value}
      </div>
      <div className="mt-1 text-sm text-dark-400">{label}</div>
    </div>
  )
}

export function Hero({
  headline,
  subheadline,
  eyebrow = 'Drönarinspektioner för företag',
  ctaPrimary = { label: 'Begär offert', href: '/kontakt' },
  ctaSecondary,
  stats,
  photo,
}: HeroProps) {
  const path=usePathname()
  const key=photo?.key ?? photoKey(path)
  const home=path==="/"||path==="/en"
  const { ref, visible } = useReveal({ threshold: 0.1 })

  return (
    <><section ref={ref} data-pic={key} className={(key?(home?"front photographic ":"photographic pictureHero "):"")+"relative -mt-20 min-h-[60vh] min-h-[60dvh] flex items-center overflow-hidden bg-dark-950"}>
      {key && <SurveyPhoto path={path} name={photo?.alt ?? headline} id={key} home={home}/>}
      {/* Animated background gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900 to-dark-800" aria-hidden="true" />
      <div className="absolute inset-0 hero-glow-1" aria-hidden="true" />
      <div className="absolute inset-0 hero-glow-2" aria-hidden="true" />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" aria-hidden="true">
        <div className="h-full w-full" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />
      </div>

      <div className="container-content relative z-10 pt-28 pb-14 md:pt-32 md:pb-20">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-pill border border-accent-400/30 bg-accent-400/10 px-4 py-1.5 transition-all duration-700"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(20px)',
            }}
          >
            <div className="h-1.5 w-1.5 rounded-full bg-accent-400 animate-pulse" />
            <span className="text-xs font-medium uppercase tracking-wider text-accent-400">
              {eyebrow}
            </span>
          </div>

          <h1
            className="text-display font-extrabold text-white sm:text-display-lg lg:text-[3.5rem] lg:leading-[1.12] transition-all duration-700 delay-100"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(30px)',
            }}
          >
            {headline}
          </h1>

          <p
            className="mt-6 text-body-lg leading-relaxed text-white/85 md:text-xl md:leading-relaxed max-w-2xl transition-all duration-700 delay-200"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(20px)',
            }}
          >
            {subheadline}
          </p>

          <div
            className="mt-10 flex flex-col gap-4 sm:flex-row transition-all duration-700 delay-300"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(20px)',
            }}
          >
            <Link href={ctaPrimary.href} onClick={() => trackEvent('cta_click', { placement: 'hero', destination: ctaPrimary.href })} className="btn-primary text-base px-8 py-4">
              {ctaPrimary.label}
              <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            {ctaSecondary && (
              <Link href={ctaSecondary.href} className="btn-secondary-dark">
                {ctaSecondary.label}
              </Link>
            )}
          </div>
        </div>

        {/* Stats bar */}
        {stats && stats.length > 0 && (
          <div className="mt-16 grid grid-cols-2 gap-6 border-t border-white/10 pt-10 md:grid-cols-4 md:mt-20">
            {stats.map((stat, i) => (
              <AnimatedStat key={i} value={stat.value} label={stat.label} visible={visible} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>{answers[path] && <aside className="sdAnswer" dangerouslySetInnerHTML={{__html:answers[path]}} />}</>
  )
}

const answer = (heading: string, text: string, service: string, hint: string, cta = 'Begär offert') =>
  `<div class="container-content"><div><h2>${heading}</h2><p>${text}</p></div><div><a href="/kontakt?service=${service}">${cta} →</a><p>${hint}</p></div></div>`

/** Svar överst på tjänstesidorna. Rubriker med frågetecken är frågor som Google visar (december 2026). Hitta inte på egna. */
const answers: Record<string, string> = {
  '/tjanster/takinspektion': answer('Vad kostar en besiktning av tak?', `Takbesiktning kostar från ${PRICE_SV.takLiten} exklusive moms för ett tak på upp till cirka 1 000 m² och från ${PRICE_SV.takStor} för cirka 10 000 m². Rapport med markerade skador ingår. Priset beror på takets storlek och form, platsen och vad rapporten ska innehålla.`, 'takinspektion', 'Ange adress och ungefärlig takyta.', 'Begär offert på takbesiktning'),
  '/tjanster/fasadinspektion': answer('Hur vet man om fasaden är dålig?', 'Leta efter sprickor, puts som släpper, fuktfläckar, avflagnad färg och skadade fogar. Rost som tränger fram i betong är också ett tecken. Skador högt upp syns sällan från marken och behöver fotograferas på nära håll.', 'fasadinspektion', 'Beskriv fasadmaterial och var skadan syns.'),
  '/tjanster/termisk-inspektion': answer('Vad innebär termografering?', 'En värmekamera mäter temperaturen på ytan av en byggnad. Skillnaderna visar var värme läcker ut, var isoleringen är sämre och var det kan finnas fukt. En certifierad termograför tolkar bilderna.', 'termisk-inspektion', 'Ange byggnadstyp och vilka delar som känns kalla.', 'Begär offert på termografering'),
  '/tjanster/eltermografering': answer('Varmgång syns innan den blir ett fel', 'Eltermografering är en mätning av värmen i elcentraler, ställverk och kablar med värmekamera. Lösa kontakter och överlast blir varmare än resten. Mätningen görs i drift, och er elektriker åtgärdar sedan rätt punkt.', 'eltermografering', 'Ange antal centraler och om försäkringsbolaget har krav.'),
  '/tjanster/fuktinspektion': answer('Vad gör man om taket läcker?', 'Samla upp vattnet, håll undan från el och fotografera skadan. Kontakta försäkringsbolaget och en takläggare. Gå inte upp på ett vått tak. När det akuta är löst kan taket fotograferas från luften för att hitta fler skador.', 'fuktinspektion', 'Berätta var läckaget har synts.'),
  '/tjanster/solcellsinspektion': answer('Vilka är de vanligaste problemen med solceller?', 'Fel som syns i värmebild är heta punkter, trasiga celler, paneler som inte producerar och dåliga anslutningar. Skuggning och smuts sänker också effekten. Elfel ska undersökas av en behörig elinstallatör.', 'solcellsinspektion', 'Ange storlek och vilket produktionsbortfall ni sett.'),
  '/tjanster/vindkraftinspektion': answer('Hur inspekterar man rotorblad och torn på vindkraftverk?', 'Verket stoppas och drönaren fotograferar bladen och tornet på nära håll. Bilderna granskas efter sprickor, erosion och åsknedslag. Skador som misstänks inne i bladet kräver andra metoder.', 'vindkraftinspektion', 'Ange antal verk och modell.'),
  '/tjanster/industriinspektion': answer('Skorstenar, cisterner och silor utan klättring', 'Utsidan fotograferas från luften och skadorna märks ut på bild. Vad som kan göras i drift beror på säkerhetszoner och åtkomst, och stäms av med er skyddsorganisation innan vi flyger.', 'industriinspektion', 'Beskriv höjd och tillträdeskrav.'),
  '/tjanster/dronarinmatning': answer('Vad är drönare inmätning?', 'Drönaren fotograferar eller laserskannar området och vet hela tiden var den är. Bilderna räknas om till punktmoln, terrängmodell och karta med rätta koordinater. Hela ytan mäts, inte bara enstaka punkter.', 'dronarinmatning', 'Skicka mätkrav och områdesgräns.'),
  '/tjanster/inmatning': answer('Vad menas med inmätning?', 'Inmätning är att registrera var mark, byggnader och föremål finns, med koordinater och höjd. Resultatet används i ritningar, kartor och modeller. Det görs före ett bygge, under arbetet och när det är klart.', 'dronarinmatning', 'Skicka en karta och vad ni ska använda måtten till.', 'Begär offert på inmätning'),
  '/tjanster/dronarinspektion': answer('Det ni får av en drönarinspektion', 'Bilder på nära håll av det som är svårt att nå, varje avvikelse utmärkt och en rapport som säger vad som bör göras först. Värmebilder läggs till när frågan gäller värme, fukt eller solceller.', 'annat', 'Beskriv objektet och vad ni vill få svar på.'),
  '/tjanster/situationsplan': answer('Vad innebär en situationsplan?', 'En situationsplan visar tomten rakt uppifrån, med det nya huset inritat och avstånden till tomtgränsen måttsatta. Den lämnas in med bygglovet. Underlaget är en karta från kommunen. Vi mäter in tomten och ritar planen.', 'situationsplan', 'Skicka fastighetsbeteckning och vad ni ska bygga.'),
  '/tjanster/volymberakning': answer('Upplag och schakt i kubikmeter', 'Volymen räknas mot en vald referensyta. Vid nästa mätning används samma avgränsning, så att skillnaden visar vad som har tillkommit eller försvunnit.', 'volymberakning', 'Ange antal upplag och om tidigare mätning finns.'),
  '/tjanster/fotogrammetri-3d-modell': answer('Punktmoln och 3D-modell med drönare', 'Ange ort, yta och vad ni ska mäta. Har ni krav på noggrannhet eller filformat avgör de om fotogrammetri eller laserskanning passar bäst.', 'fotogrammetri-3d-modell', 'Fotogrammetri och 3D-modell är förvalt i formuläret.', 'Begär offert på punktmoln'),
  '/tjanster/3d-kartlaggning': answer('Vad är ortofoto?', 'Ett ortofoto är en flygbild som rättats så att skalan är densamma överallt. Därför går det att mäta i bilden som i en karta. Flygs samma område flera gånger kan byggets framdrift jämföras.', '3d-kartlaggning', 'Beskriv området och önskade datum.'),
  '/tjanster/lidar-skanning': answer('Laserskanning av mark under träd', 'Laserpulser når marken genom luckor i växtligheten. Hur mycket mark som kan mätas beror på hur tät skogen är och när på året vi flyger.', 'lidar-skanning', 'Ange skogstyp och önskad detaljnivå.'),
  '/tjanster/bim-underlag': answer('Punktmoln för projektering i BIM', 'Ett punktmoln är ett mätunderlag, inte en färdig modell. Ange i beställningen om leveransen även ska omfatta modellerade objekt.', 'bim-underlag', 'Beskriv vilka byggnadsdelar som behövs.'),
  '/tjanster/digital-tvilling': answer('Vad innebär digital tvilling?', 'En digital kopia av fastigheten som hålls uppdaterad. Vi levererar grunden: en måttriktig 3D-modell av tak, fasad och mark, som mäts om med överenskomna mellanrum. Data från sensorer och driftsystem kan kopplas på av er systemleverantör.', 'digital-tvilling', 'Ange objekt och hur ofta det förändras.'),
  '/tjanster/markmodellering': answer('Höjdkurvor och terrängmodell över området', 'En terrängmodell visar marken. En ytmodell visar även byggnader och träd. Ur terrängmodellen tas höjdkurvor, sektioner och lutningar fram.', 'markmodellering', 'Ange användning och höjdsystem.'),
}
