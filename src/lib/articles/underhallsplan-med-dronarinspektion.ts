import type { Article } from './types'

export const underhallsplanMedDronarinspektion: Article = {
  slug: 'underhallsplan-med-dronarinspektion',
  title: 'Underhållsplan med drönarinspektion — från antaganden till fakta',
  metaTitle: 'Underhållsplan för brf – krav och underlag',
  metaDescription: 'Måste en brf ha en underhållsplan? Se vad som gäller sedan 2024 och hur bilder av tak och fasad ger ett säkrare underlag än schabloner.',
  description:
    'En underhållsplan blir bara så bra som sitt underlag. Så används återkommande drönarinspektioner för att bygga underhållsplanen på dokumenterat skick i stället för schabloner.',
  category: 'Tak & fastighet',
  datePublished: '2026-08-02',
  dateModified: '2026-12-22',
  intro:
    'En underhållsplan beskriver vilka åtgärder en fastighet behöver och när — men planer byggda på schablonintervall och okulära bedömningar från marken blir ofta antingen för försiktiga (åtgärder görs i onödan) eller för optimistiska (skador hinner utvecklas). Genom att bygga planen på återkommande drönarinspektioner ersätts antaganden med dokumenterat skick: åtgärder tidsätts efter verklig försämringstakt, och budgeten läggs där behovet faktiskt finns.',
  sections: [
    {
      heading: 'Måste en brf ha en underhållsplan?',
      blocks: [
        { type: 'p', text: 'Föreningar som startats efter den 1 januari 2024 ska ha en teknisk underhållsplan för 50 år i sin ekonomiska plan. Äldre föreningar omfattas i regel inte av kravet, men stadgarna kan kräva en plan. Boverket rekommenderar en underhållsplan även för den som inte omfattas.' },
      ],
    },
    {
      heading: 'Hur gör man en underhållsplan för brf?',
      blocks: [
        { type: 'list', ordered: true, items: [
          'Lista byggnadens delar: tak, fasad, fönster, balkonger, stammar, ventilation och mark.',
          'Bedöm skicket på varje del. Använd bilder, protokoll och tidigare fakturor.',
          'Skriv vad som behöver göras, vilket år och ungefär vad det kostar.',
          'Räkna ihop kostnaden per år och jämför med föreningens sparande.',
          'Gå igenom planen varje år och ändra när något har åtgärdats eller blivit sämre.',
        ] },
        { type: 'p', text: 'Tak och fasad är svårast att bedöma från marken. Där hjälper en [takbesiktning](/tjanster/takinspektion) eller [fasadbesiktning](/tjanster/fasadinspektion). Insidan, stammar och ventilation behöver bedömas av någon annan.' },
      ],
    },
    {
      heading: 'Problemet med schablonbaserade planer',
      blocks: [
        {
          type: 'p',
          text: 'Traditionella underhållsplaner utgår ofta från teoretiska livslängder: ett takskikt "håller" ett visst antal år, en fasad ska ses över med visst intervall. Verkligheten avviker åt båda hållen — exponering, utförandekvalitet och lokala förhållanden gör att samma material kan behöva åtgärd tio år tidigare eller senare än schablonen. Utan faktiskt underlag upptäcks avvikelserna först när de blivit dyra.',
        },
        {
          type: 'list',
          items: [
            '**För tidiga åtgärder** binder kapital i renoveringar som kunde ha väntat.',
            '**För sena åtgärder** låter små skador utvecklas till följdskador — en sprucken takpanna blir en fuktskada i konstruktionen.',
            '**Fel prioritering** — utan jämförbart underlag mellan byggnader läggs pengarna inte där risken är störst.',
          ],
        },
      ],
    },
    {
      heading: 'Så byggs planen på inspektionsdata',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Nollstatus** — en heltäckande inspektion av tak, fasader och andra kritiska ytor dokumenterar nuläget per byggnad. Se [Så går en takinspektion till](/kunskapsbank/sa-gar-en-takinspektion-till).',
            '**Klassificering** — varje avvikelse klassas efter allvarlighetsgrad: åtgärda nu, planera in, eller bevaka.',
            '**Inarbetning i planen** — fynden tidsätts och kostnadsuppskattas i underhållsplanen, med bilddokumentation som bilaga.',
            '**Återkommande kontroll** — inspektionen upprepas med lämpligt intervall; eftersom bilderna är jämförbara syns försämringstakten, och tidplanen justeras efter verklig utveckling.',
          ],
        },
        {
          type: 'p',
          text: 'Punkt 4 är nyckeln: det är jämförelsen över tid som förvandlar enstaka besiktningar till ett styrinstrument. En skada som ligger stilla kan bevakas; en som växer flyttas fram i planen.',
        },
      ],
    },
    {
      heading: 'Vad ska ingå i den återkommande kontrollen?',
      blocks: [
        {
          type: 'table',
          caption: 'Byggdelar som lämpar sig för drönarbaserad statuskontroll',
          headers: ['Byggdel', 'Vad som följs', 'Läs mer'],
          rows: [
            ['Tak', 'Takmaterial, plåtdetaljer, genomföringar, avvattning, taksäkerhet', '[Takbesiktning](/tjanster/takinspektion)'],
            ['Fasader', 'Puts, fogar, balkonger, infästningar', '[Fasadbesiktning](/tjanster/fasadinspektion)'],
            ['Klimatskal (termiskt)', 'Värmeläckage, misstänkt fukt', '[Termografering](/tjanster/termisk-inspektion)'],
            ['Solceller', 'Hotspots, strängfel, nedsmutsning', '[Besiktning av solceller](/tjanster/solcellsinspektion)'],
          ],
        },
        {
          type: 'p',
          text: 'För fastighetsägare med flera byggnader ger samma metodik dessutom jämförbarhet mellan objekt — beståndet kan prioriteras på fakta i stället för magkänsla.',
        },
      ],
    },
    {
      heading: 'Nyttan i sammandrag',
      blocks: [
        {
          type: 'list',
          items: [
            '**Träffsäkrare budget** — åtgärder tidsätts efter dokumenterad försämringstakt, inte teoretisk livslängd.',
            '**Färre akuta överraskningar** — små skador fångas innan de blir följdskador.',
            '**Bättre upphandlingar** — entreprenörer offererar mot dokumenterade, avgränsade åtgärder.',
            '**Spårbarhet** — styrelse, ägare och revisorer kan se vad bedömningarna vilar på.',
            '**Bevissäkring** — det dokumenterade skicket stärker även [försäkringsärenden](/kunskapsbank/dronardokumentation-vid-forsakringsarenden).',
          ],
        },
        {
          type: 'p',
          text: 'För föreningar finns en särskild genomgång i [Drönarinspektion för bostadsrättsföreningar](/kunskapsbank/dronarinspektion-for-bostadsrattsforeningar). Återkommande inspektion kan avtalas som [förvaltningsavtal](/forvaltningsavtal).',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Hur ofta bör inspektionen upprepas?',
      answer:
        'Det beror på byggnadens ålder, skick och exponering. En vanlig rytm är årlig översiktlig kontroll av tak och en grundligare genomgång med några års mellanrum — tätare för äldre eller utsatta byggnader.',
    },
    {
      question: 'Ersätter drönarinspektionen den lagstadgade eller avtalade besiktningen?',
      answer:
        'Nej, formella besiktningsformer med krav på certifierad besiktningsperson ersätts inte. Drönarinspektionen är underhållsplanens faktainsamling och kompletterar de formella besiktningarna.',
    },
    {
      question: 'Kan gamla inspektioner användas när planen revideras?',
      answer:
        'Ja — det är en av metodens styrkor. Daterade och jämförbara bilder gör att revisionen kan utgå från dokumenterad utveckling i stället för nya antaganden.',
    },
  ],
  relatedServices: [
    { href: '/forvaltningsavtal', label: 'Förvaltningsavtal' },
    { href: '/tjanster/takinspektion', label: 'Takbesiktning' },
    { href: '/branscher/fastighet', label: 'Fastighetsbranschen' },
  ],
  relatedArticles: [
    'dronarinspektion-for-bostadsrattsforeningar',
    'sa-gar-en-takinspektion-till',
    'dronardokumentation-vid-forsakringsarenden',
  ],
}
