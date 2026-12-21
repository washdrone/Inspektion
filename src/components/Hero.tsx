'use client'

import {usePathname} from 'next/navigation'
import {SurveyPhoto, photoKey} from './Survey'
import Link from 'next/link'
import { trackEvent } from '@/lib/analytics'
import { useReveal } from '@/hooks/useReveal'
import { useCountUp } from '@/hooks/useCountUp'

interface HeroProps {
  headline: string
  subheadline: string
  /** Kategoritext ovanför rubriken. Default passar inspektionstjänster. */
  eyebrow?: string
  ctaPrimary?: { label: string; href: string }
  ctaSecondary?: { label: string; href: string }
  stats?: { value: string; label: string }[]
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
}: HeroProps) {
  const path=usePathname()
  const key=photoKey(path)
  const home=path==="/"||path==="/en"
  const { ref, visible } = useReveal({ threshold: 0.1 })

  return (
    <><section ref={ref} data-pic={key} className={(key?(home?"front photographic ":"photographic pictureHero "):"")+"relative -mt-20 min-h-[60vh] min-h-[60dvh] flex items-center overflow-hidden bg-dark-950"}>
      {key && <SurveyPhoto path={path} name={headline} id={key} home={home}/>}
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

const answers:Record<string,string>={"/tjanster/dronarinmatning":"<div class=\"container-content\"><div><h2>Räcker flygmätning för vår projektering?</h2><p>Projektets toleranskrav, sikt mot marken och kontrollpunkter avgör om kompletterande markmätning behövs.</p></div><div><a href=\"/kontakt?service=dronarinmatning\">Begär offert →</a><p>Skicka mätkrav och områdesgräns.</p></div></div>","/tjanster/volymberakning":"<div class=\"container-content\"><div><h2>Hur mycket material ligger kvar på upplaget?</h2><p>Volymen beräknas mot en vald referensyta. Vid uppföljning behöver avgränsning och referens vara jämförbara över tid.</p></div><div><a href=\"/kontakt?service=volymberakning\">Begär offert →</a><p>Ange antal upplag och om tidigare mätning finns.</p></div></div>","/tjanster/fotogrammetri-3d-modell":"<div class=\"container-content\"><div><h2>Vad behöver ni för att lämna pris på ett punktmoln?</h2><p>Ange ort, yta och vad ni ska mäta. Om ni har krav på noggrannhet eller filformat kan de avgöra om fotogrammetri eller laserskanning passar bäst.</p></div><div><a href=\"/kontakt?service=fotogrammetri-3d-modell\">Begär offert på punktmoln →</a><p>Fotogrammetri och 3D-modell är förvalt i formuläret.</p></div></div>","/tjanster/takinspektion":"<div class=\"container-content\"><div><h2>Kan vi kontrollera taket efter en storm?</h2><p>En flygning kan dokumentera synliga skador på takytan. Dolda skikt och infästningar kan kräva närkontroll.</p></div><div><a href=\"/kontakt?service=takinspektion\">Begär offert →</a><p>Beskriv taktyp och när skadan upptäcktes.</p></div></div>","/tjanster/fasadinspektion":"<div class=\"container-content\"><div><h2>Vad behöver styrelsen veta om sprickorna?</h2><p>Bilder med markerade lägen kan visa vilka fasadpartier som behöver följas upp. För att fastställa orsaken kan en närmare byggteknisk undersökning behövas.</p></div><div><a href=\"/kontakt?service=fasadinspektion\">Begär offert →</a><p>Beskriv fasadmaterial och skadans läge.</p></div></div>","/tjanster/solcellsinspektion":"<div class=\"container-content\"><div><h2>Varför producerar anläggningen mindre el?</h2><p>Termografering kan visa paneler som avviker från omgivningen. En elteknisk kontroll kan behövas för att fastställa orsaken.</p></div><div><a href=\"/kontakt?service=solcellsinspektion\">Begär offert →</a><p>Ange anläggningens storlek och vilket produktionsbortfall ni sett.</p></div></div>","/tjanster/termisk-inspektion":"<div class=\"container-content\"><div><h2>Hur hittar vi värmeläckage före en renovering?</h2><p>En värmekamera visar temperaturskillnader som kan peka ut köldbryggor och isoleringsbrister. Väder och temperaturskillnad mellan ute och inne påverkar vad som går att se.</p></div><div><a href=\"/kontakt?service=termisk-inspektion\">Begär offert →</a><p>Ange byggnadstyp och vilka delar som känns kalla.</p></div></div>","/tjanster/fuktinspektion":"<div class=\"container-content\"><div><h2>Är den kalla ytan ett bevis på fukt?</h2><p>Nej. Temperaturmönster hjälper till att välja ut områden för fortsatt undersökning. Fukthalten behöver verifieras genom mätning.</p></div><div><a href=\"/kontakt?service=fuktinspektion\">Begär offert →</a><p>Markera var läckaget har synts.</p></div></div>","/tjanster/industriinspektion":"<div class=\"container-content\"><div><h2>Kan vi granska en silo under drift?</h2><p>Det beror på åtkomst, säkerhetszoner och verksamheten på plats. Börja med att ange vilka ytor som ska dokumenteras.</p></div><div><a href=\"/kontakt?service=industriinspektion\">Begär offert →</a><p>Beskriv höjd och tillträdeskrav.</p></div></div>","/tjanster/vindkraftinspektion":"<div class=\"container-content\"><div><h2>Hur följer vi en skada mellan två kontroller?</h2><p>Bilder behöver kopplas till rätt verk, blad och position. En visuell kontroll visar det som är synligt på ytan.</p></div><div><a href=\"/kontakt?service=vindkraftinspektion\">Begär offert →</a><p>Ange antal verk och tillgänglig tidigare dokumentation.</p></div></div>","/tjanster/3d-kartlaggning":"<div class=\"container-content\"><div><h2>Kan vi följa bygget mellan två etapper?</h2><p>Ortofoton från olika datum gör det möjligt att jämföra samma område. För mätning behöver även läge och noggrannhet vara jämförbara.</p></div><div><a href=\"/kontakt?service=3d-kartlaggning\">Begär offert →</a><p>Beskriv etapper och önskade leveransdatum.</p></div></div>","/tjanster/lidar-skanning":"<div class=\"container-content\"><div><h2>Går det att mäta mark i skog?</h2><p>Laserpulser kan nå marken genom luckor i vegetationen. Hur mycket mark som kan mätas beror på växtligheten och tidpunkten.</p></div><div><a href=\"/kontakt?service=lidar-skanning\">Begär offert →</a><p>Ange skogstyp och önskad detaljnivå.</p></div></div>","/tjanster/bim-underlag":"<div class=\"container-content\"><div><h2>Ingår en modellerad byggnad?</h2><p>Ett punktmoln är ett mätunderlag. Ange i beställningen om leveransen även ska omfatta modellerade objekt.</p></div><div><a href=\"/kontakt?service=bim-underlag\">Begär offert →</a><p>Beskriv vilka byggnadsdelar som behövs.</p></div></div>","/tjanster/digital-tvilling":"<div class=\"container-content\"><div><h2>Hur aktuell är modellen?</h2><p>Modellen beskriver anläggningen vid mättillfället. För återkommande jämförelser behöver ni avtala om uppdateringar.</p></div><div><a href=\"/kontakt?service=digital-tvilling\">Begär offert →</a><p>Ange när modellen ska användas.</p></div></div>","/tjanster/markmodellering":"<div class=\"container-content\"><div><h2>Behöver projektet markhöjder eller hela ytan?</h2><p>En terrängmodell beskriver marken. En ytmodell kan också visa exempelvis byggnader och träd.</p></div><div><a href=\"/kontakt?service=markmodellering\">Begär offert →</a><p>Ange användning och höjdsystem.</p></div></div>"}