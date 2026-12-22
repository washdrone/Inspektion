import type { Article } from './types'

export const besiktningSolcellsanlaggning: Article = {
  slug: 'besiktning-av-solcellsanlaggning-checklista',
  title: 'Producerar solcellerna mindre än väntat?',
  metaTitle: 'Solceller producerar för lite – checklista',
  metaDescription: 'Jämför produktionen över tid och ringa in problemet. Se när värmebilder kan hjälpa till att lokalisera en avvikande panel.',
  description:
    'Checklista för dig som äger eller förvaltar en solcellsanläggning: vad som bör kontrolleras visuellt, elektriskt och termiskt, hur ofta — och när termisk drönarinspektion gör störst nytta.',
  category: 'Solceller & energi',
  datePublished: '2026-08-02',
  dateModified: '2026-12-22',
  intro:
    'Har produktionen sjunkit i hela anläggningen eller bara i en del? Jämför perioder med liknande väder och notera vad övervakningssystemet visar. Använd checklistan för att förbereda nästa kontroll.',
  sections: [
    {
      heading: "Är besiktning av solceller ett krav?",
      blocks: [
        { type: 'p', text: "Nej. Enligt Elsäkerhetsverket finns inget krav på att besikta en solcellsanläggning, men det kan vara klokt. Du som äger anläggningen ansvarar för att fortlöpande kontrollera att den är säker, och en besiktning kan vara en del av det." },
        { type: 'p', text: "Kontrollera också vad ditt försäkringsbolag och garantin kräver. De kan ha egna villkor." },
      ],
    },
    {
      heading: 'Vilket underlag behöver den som ska felsöka?',
      blocks: [{ type: 'p', text: 'Spara produktionskurvan för perioden, tidpunkten då tappet började och eventuella felmeddelanden. Om en del av anläggningen fortsätter att avvika kan värmebilder från drönare hjälpa till att lokalisera paneler för närmare kontroll. Be att få avvikelserna markerade på en översiktsbild så att teknikern hittar rätt panel.' }],
    },
    {
      heading: 'Checklista: löpande egenkontroll',
      blocks: [
        {
          type: 'p',
          text: 'Detta kan du som ägare göra själv, regelbundet och utan specialutrustning:',
        },
        {
          type: 'list',
          items: [
            '**Följ produktionen** — jämför utfall mot förväntan och mot tidigare år vid samma tid. Oförklarade tapp är ofta första signalen på fel.',
            '**Kontrollera växelriktaren** — titta efter felkoder och varningar i display eller app.',
            '**Titta på panelerna från marken** — synlig smuts, löv, fågelspillning, snölast eller fysiska skador.',
            '**Kontrollera skuggning** — har träd eller annan vegetation vuxit upp sedan installationen?',
            '**Lyssna och titta vid växelriktare och kopplingslådor** — missljud, missfärgningar eller brännlukt kräver omedelbar åtgärd av behörig elektriker.',
          ],
        },
      ],
    },
    {
      heading: 'Checklista: professionell kontroll',
      blocks: [
        {
          type: 'p',
          text: 'Vissa kontroller kräver fackkunskap och rätt utrustning:',
        },
        {
          type: 'list',
          items: [
            '**Termisk inspektion av panelerna** — hittar [hotspots](/kunskapsbank/hotspots-i-solceller), diodfel, strängfel och PID som inte syns för ögat. Utförs effektivast med drönare över hela anläggningen, se [besiktning av solceller](/tjanster/solcellsinspektion).',
            '**Detaljerad visuell kontroll** — mikrosprickor, delaminering, snail trails och skador på kablage och kontaktdon dokumenteras på nära håll.',
            '**Elektrisk kontroll** — mätningar på strängnivå och kontroll av skyddsfunktioner, utförs av behörig elinstallatör.',
            '**Infästningar och montage** — kontroll av att montagesystemet sitter fast och att genomföringar i taket är täta, särskilt efter storm.',
          ],
        },
      ],
    },
    {
      heading: 'Hur ofta bör anläggningen kontrolleras?',
      blocks: [
        {
          type: 'table',
          caption: 'Rekommenderad kontrollrytm för solcellsanläggningar',
          headers: ['Kontroll', 'Frekvens'],
          rows: [
            ['Produktionsuppföljning', 'Löpande — gärna månadsvis'],
            ['Visuell egenkontroll från marken', 'Några gånger per år och efter storm'],
            ['Termisk drönarinspektion', 'Regelbundet, t.ex. årligen eller vartannat år, samt vid misstänkt produktionstapp'],
            ['Elektrisk kontroll av behörig installatör', 'Enligt installatörens och försäkringsbolagets rekommendation'],
          ],
        },
        {
          type: 'p',
          text: 'Särskilda tillfällen som motiverar extra kontroll: inför garantitidens utgång (fel som dokumenteras i tid kan reklameras), efter extremväder, vid ägarbyte och vid om- eller tillbyggnad av anläggningen.',
        },
      ],
    },
    {
      heading: 'Varför termisk inspektion är den viktigaste punkten',
      blocks: [
        {
          type: 'p',
          text: 'De allvarligaste felen i en solcellsanläggning — cellskador, kontaktfel och diodfel — är ofta helt osynliga för ögat och märks i produktionsdata först när de blivit omfattande. Termisk inspektion med drönare är den metod som hittar dessa fel tidigt över hela anläggningen på kort tid. Vid inspektionen fotograferas varje panel både termiskt och visuellt, och rapporten pekar ut exakt vilka paneler som avviker och varför. Så fungerar tekniken: [Så fungerar termografi med drönare](/kunskapsbank/sa-fungerar-termografi-med-dronare).',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Kan jag besikta min solcellsanläggning själv?',
      answer:
        'Egenkontroll från marken och uppföljning av produktionsdata kan och bör du göra själv. Arbete på taket, elektriska mätningar och termisk analys kräver däremot rätt behörighet, utrustning och kompetens.',
    },
    {
      question: 'Vad kostar en termisk inspektion av solceller?',
      answer:
        'En anläggning på cirka 500 kWp kostar från 25 000 kr exklusive moms. Storlek, läge och rapportens innehåll påverkar slutpriset.',
    },
    {
      question: 'Min anläggning är ny — behöver den verkligen inspekteras?',
      answer:
        'Ja, gärna tidigt. Transport- och montageskador samt installationsfel förekommer även i nya anläggningar, och en dokumenterad kontroll medan garantierna gäller gör det möjligt att reklamera fel i tid.',
    },
    {
      question: 'Behöver anläggningen stängas av under inspektionen?',
      answer:
        'Nej — tvärtom ska anläggningen vara i drift och belastad under termisk inspektion, eftersom det är då felen genererar värme och blir synliga.',
    },
  ],
  relatedServices: [
    { href: '/tjanster/solcellsinspektion', label: 'Besiktning av solceller' },
    { href: '/tjanster/termisk-inspektion', label: 'Termografering' },
    { href: '/branscher/energi', label: 'Energibranschen' },
  ],
  relatedArticles: [
    'hotspots-i-solceller',
    'sa-fungerar-termografi-med-dronare',
    'vad-ar-dronarinspektion',
  ],
}
