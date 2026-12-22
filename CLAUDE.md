# CLAUDE.md — Riktlinjer för SurveyDrone

## Grundregel: Aldrig gissa eller anta

**All information på webbplatsen ska vara verifierad och korrekt.** Följande regler gäller utan undantag:

- **Gissa aldrig** fakta om utrustning, drönare, kameror eller sensorer. Ange bara modeller och specifikationer som SurveyDrone faktiskt äger och använder.
- **Anta aldrig** vilka certifieringar, tillstånd eller behörigheter piloterna har. Ange bara certifieringar som företaget faktiskt innehar och kan verifiera.
- **Hitta aldrig på** siffror, procent, priser eller prestandamått. Alla numeriska påståenden (t.ex. "upp till 50% billigare", "80% snabbare") måste kunna styrkas med fakta eller tas bort.
- **Fabricera aldrig** kundcase, citat, namn eller företagsnamn. Alla testimonials och kundberättelser ska vara från riktiga kunder med deras medgivande.
- **Påstå aldrig** att företaget erbjuder tjänster eller har kapacitet som inte är bekräftad.
- **Anta aldrig** regulatoriska krav eller tillstånd. Referera bara till specifika regelverk (EASA, Transportstyrelsen) om det är bekräftat att företaget uppfyller dessa.

### Vid osäkerhet

Om en faktauppgift inte kan verifieras:
1. Fråga ägaren/uppdragsgivaren först
2. Använd mjukare formuleringar tills fakta bekräftas (t.ex. "kontakta oss för detaljer" istället för specifika siffror)
3. Ta bort påståendet helt om det inte kan styrkas

## Bekräftade fakta

Följande är verifierat och kan användas fritt:

- **Företagsnamn**: SurveyDrone (drivs via annat bolag — använd bara "SurveyDrone"). Lägg inte till bolagsnamn eller org.nr förrän ägaren säger till (2026-12-22). Integritetspolicyn är publicerad med SurveyDrone som ansvarig, texten ändras i `src/lib/privacy.ts`
- **Domän**: surveydrone.se (bekräftad av ägaren)
- **E-post**: info@surveydrone.se
- **Telefonnummer**: Inget — ska inte visas på sajten
- **Certifieringar**: EASA-certifierade fjärrpiloter
- **Termografi**: Certifierad termograför finns (ägaren 2026-12-22). Ange inte nivå eller norm, det är inte bekräftat
- **Gränser mot systersajterna** (ägaren 2026-12-22): SurveyDrone har mark, massor, inmätning, vindkraft och inspektion med rapport. OrthoDrone har 3D av byggnader. GridDrone har elnät och järnväg. washdrone.se har tak som ska tvättas. Skriv inte att takinspektionen är "oberoende"
- **Tjänster tillagda av ägaren 2026-12-22**: situationsplan och inmätt tomtkarta, eltermografering, digital tvilling. Nybyggnadskarta utfärdas av kommunen, skriv aldrig att vi gör den. SBF 1031 får bara nämnas som något som bekräftas i offerten
- **Sökord**: en huvudsida per sökord. Två spår (ägaren 2026-12-22): cirka 70 % ord utan drönare, 30 % med. Startsidan och tjänstesidorna börjar med tjänsten, aldrig med drönaren. `/tjanster/dronarinspektion` äger drönarinspektion, takinspektion äger takbesiktning, ortssidorna äger takbesiktning + ort. Metodsidor: guiderna sa-gar-en-takinspektion-till (takbesiktning med drönare) och sa-fungerar-termografi-med-dronare (termografering med drönare). `/tjanster/inmatning` äger inmätning, dronarinmatning äger inmätning med drönare. Undantag: volymberakning bär både volymberäkning och volymberäkning med drönare, omprövas 2027-01-19. Frågor på sajten ska vara riktiga frågor från Google, aldrig egna påhitt
- **Ortssidor**: 28 orter i `src/lib/cities.ts`, tre upplägg i `CityPage.tsx`. Ortsfakta ska ha källa. Två ortssidor får dela högst 40 % text. Alla orter samlas på `/platser`, och grannorter länkas via `src/lib/city-links.ts`. En ny ort läggs in på båda ställena
- **Besiktningscertifikat**: Inga (inte SBR, RISE eller Kiwa), ägaren 2026-12-22. Skriv aldrig att vi har det
- **Pris mindre tak**: från 11 000 kr gäller tak upp till cirka 1 000 m² (ägaren 2026-12-22)
- **Sidkartan**: datum per sida i `src/lib/lastmod.ts`. Ändras bara när innehållet ändras
- **Försäkring**: Ansvarsförsäkrade
- **Erfarenhet**: Ex-klassade zoner (bekräftat)
- **Täckning**: Hela Sverige
- **Testimonials**: Baserade på verkliga kunder, anonymiserade

## Projektet

- Next.js-sajt (App Router) med TypeScript och Tailwind CSS
- Innehåller tjänstesidor för drönarinspektioner: tak, fasad, solceller, industri, byggdokumentation
- Regionala SEO-sidor: 28 orter, listan finns i `src/lib/cities.ts`
- Målgrupp: B2B-kunder i hela Sverige (fastighetsförvaltare, byggföretag, energibolag, industri)
