import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { createMetadata } from '@/lib/metadata'
import { PRIVACY_VISIBLE } from '@/lib/privacy'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { PrivacyPolicy } from '@/components/PrivacyPolicy'

export const metadata: Metadata = createMetadata({
  title: 'Integritetspolicy',
  description: 'Så behandlar SurveyDrone personuppgifter från formuläret och cookies på surveydrone.se, och så använder du dina rättigheter.',
  path: '/integritetspolicy',
})

export default function IntegritetspolicyPage() {
  if (!PRIVACY_VISIBLE) notFound()
  return <>
    <Breadcrumbs items={[{ name: 'Hem', url: '/' }, { name: 'Integritetspolicy', url: '/integritetspolicy' }]} />
    <PrivacyPolicy
      heading="Integritetspolicy"
      intro="Här står vilka personuppgifter vi samlar in på surveydrone.se, varför vi gör det och vad du kan begära av oss."
      controllerTitle="Vem ansvarar för uppgifterna?"
      missing="Företagsnamn, org.nr och adress läggs in här innan sidan publiceras."
      contactLabel="Frågor om personuppgifter:"
      sections={[
        { title: 'När du skickar en förfrågan', text: ['Vi sparar namn, företag, e-postadress, vald tjänst och det du skriver i meddelandet. Vi använder uppgifterna för att svara dig och ta fram en offert.', 'Vi har rätt att göra det eftersom du själv har bett om svar (berättigat intresse) eller för att förbereda ett avtal med dig.'] },
        { title: 'När du godkänner cookies', text: ['Google Analytics och Microsoft Clarity startar bara om du säger ja. Då mäter vi besök, klick och förfrågningar, och Clarity kan spela in hur sidan används. Det du skriver i formuläret döljs i inspelningen. Vi använder inte cookies för annonser.', 'Du kan ändra dig när som helst under Cookieinställningar längst ner på sidan.'] },
        { title: 'Vilka tar emot uppgifterna?', list: ['Vercel, som driver webbplatsen', 'Vår e-postleverantör, som tar emot förfrågan', 'Supabase, som tar emot en reservkopia av förfrågan. Den töms när mejlet har skickats. Misslyckas mejlet sparas den i högst 90 dagar', 'Google och Microsoft, om du har godkänt cookies'], text: ['Vi säljer inte dina uppgifter. Några av leverantörerna är amerikanska, så uppgifter kan behandlas utanför EU/EES. Då används de skydd som dataskyddsförordningen kräver, till exempel EU-kommissionens standardavtalsklausuler.'] },
        { title: 'Hur länge sparas de?', text: ['Vi sparar en förfrågan så länge vi behöver den för att svara och följa upp offerten. Blir det ett uppdrag sparas bokföringsunderlag i sju år enligt bokföringslagen.'] },
        { title: 'Dina rättigheter', text: ['Du kan begära att få se, rätta, radera eller flytta dina uppgifter. Du kan också invända mot hur vi använder dem eller be oss begränsa användningen. Skriv till oss, så hjälper vi dig.', 'Är du inte nöjd kan du klaga hos Integritetsskyddsmyndigheten, imy.se.'] },
      ]}
    />
  </>
}
