import { CITIES, type City } from './cities'

/** Orter i närheten. Varje ort ska ha minst två grannorter som länkar tillbaka. */
const NEARBY: Record<string, string[]> = {
  stockholm: ['uppsala', 'vasteras', 'eskilstuna'],
  goteborg: ['boras', 'trollhattan', 'uddevalla', 'halmstad'],
  malmo: ['lund', 'helsingborg', 'karlskrona'],
  uppsala: ['stockholm', 'vasteras', 'gavle'],
  linkoping: ['norrkoping', 'jonkoping', 'orebro'],
  orebro: ['vasteras', 'eskilstuna', 'karlstad', 'linkoping'],
  vasteras: ['eskilstuna', 'orebro', 'uppsala'],
  helsingborg: ['lund', 'malmo', 'halmstad'],
  halmstad: ['helsingborg', 'goteborg', 'vaxjo'],
  kalmar: ['vaxjo', 'karlskrona', 'visby'],
  karlskrona: ['vaxjo', 'kalmar', 'malmo'],
  visby: ['stockholm', 'kalmar', 'norrkoping'],
  uddevalla: ['trollhattan', 'goteborg', 'karlstad'],
  sundsvall: ['ostersund', 'umea', 'gavle'],
  gavle: ['uppsala', 'falun', 'borlange', 'sundsvall'],
  norrkoping: ['linkoping', 'eskilstuna', 'visby'],
  umea: ['lulea', 'sundsvall', 'ostersund'],
  lulea: ['umea', 'sundsvall', 'ostersund'],
  jonkoping: ['boras', 'vaxjo', 'linkoping'],
  lund: ['malmo', 'helsingborg', 'karlskrona'],
  boras: ['goteborg', 'jonkoping', 'trollhattan'],
  vaxjo: ['kalmar', 'jonkoping', 'karlskrona', 'halmstad'],
  karlstad: ['orebro', 'trollhattan', 'borlange'],
  eskilstuna: ['vasteras', 'orebro', 'norrkoping'],
  trollhattan: ['uddevalla', 'goteborg', 'boras'],
  ostersund: ['sundsvall', 'umea', 'falun', 'lulea'],
  borlange: ['falun', 'gavle', 'karlstad'],
  falun: ['borlange', 'gavle', 'ostersund'],
}

const bySlug = (slug: string): City => {
  const city = CITIES.find(c => c.slug === slug)
  if (!city) throw new Error(`Okänd ort: ${slug}`)
  return city
}

export const nearbyCities = (slug: string) => (NEARBY[slug] ?? []).map(bySlug)

/** Indelningen på sidan /platser. */
export const CITY_REGIONS = [
  { name: 'Stockholm och Mälardalen', slugs: ['stockholm', 'uppsala', 'vasteras', 'eskilstuna', 'orebro'] },
  { name: 'Västsverige och Värmland', slugs: ['goteborg', 'boras', 'trollhattan', 'uddevalla', 'karlstad'] },
  { name: 'Skåne, Halland och Blekinge', slugs: ['malmo', 'lund', 'helsingborg', 'halmstad', 'karlskrona'] },
  { name: 'Östergötland, Småland och Gotland', slugs: ['linkoping', 'norrkoping', 'jonkoping', 'vaxjo', 'kalmar', 'visby'] },
  { name: 'Norrland och Dalarna', slugs: ['gavle', 'falun', 'borlange', 'sundsvall', 'ostersund', 'umea', 'lulea'] },
].map(region => ({ name: region.name, cities: region.slugs.map(bySlug) }))
