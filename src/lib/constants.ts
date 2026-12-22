/**
 * Shared navigation and site constants.
 * Single source of truth for links used in Header, Footer, and internal navigation.
 */

export const INSPECTION_LINKS = [
  { href: '/tjanster/takinspektion', label: 'Takbesiktning' },
  { href: '/tjanster/termisk-inspektion', label: 'Termografering' },
  { href: '/tjanster/fasadinspektion', label: 'Fasadbesiktning' },
  { href: '/tjanster/solcellsinspektion', label: 'Solceller' },
  { href: '/tjanster/fuktinspektion', label: 'Läckage och fukt' },
  { href: '/tjanster/eltermografering', label: 'Eltermografering' },
  { href: '/tjanster/industriinspektion', label: 'Industriinspektion' },
  { href: '/tjanster/vindkraftinspektion', label: 'Vindkraft' },
  { href: '/tjanster/dronarinspektion', label: 'Drönarinspektion' },
] as const

export const SURVEY_LINKS = [
  { href: '/tjanster/inmatning', label: 'Inmätning' },
  { href: '/tjanster/situationsplan', label: 'Situationsplan och tomtkarta' },
  { href: '/tjanster/volymberakning', label: 'Volymberäkning' },
  { href: '/tjanster/fotogrammetri-3d-modell', label: 'Punktmoln och 3D-modell' },
  { href: '/tjanster/3d-kartlaggning', label: 'Ortofoto' },
  { href: '/tjanster/lidar-skanning', label: 'LiDAR-skanning' },
  { href: '/tjanster/markmodellering', label: 'Terrängmodell' },
  { href: '/tjanster/bim-underlag', label: 'BIM-underlag' },
  { href: '/tjanster/digital-tvilling', label: 'Digital tvilling' },
  { href: '/tjanster/dronarinmatning', label: 'Drönarinmätning' },
] as const

export const SERVICE_LINKS = [...INSPECTION_LINKS, ...SURVEY_LINKS]

export const INDUSTRY_LINKS = [
  { href: '/branscher/fastighet', label: 'Fastighet' },
  { href: '/branscher/energi', label: 'Energi' },
  { href: '/branscher/industri', label: 'Industri' },
  { href: '/branscher/kommuner', label: 'Kommuner' },
  { href: '/branscher/forsakring', label: 'Försäkring' },
  { href: '/branscher/bygg', label: 'Bygg' },
] as const

/** Samma orter som i cities.ts. Kortlista här så att menyn slipper ladda ortstexterna. */
export const REGION_LINKS = [
  { href: '/platser/inspektion-stockholm', label: 'Stockholm' },
  { href: '/platser/inspektion-goteborg', label: 'Göteborg' },
  { href: '/platser/inspektion-malmo', label: 'Malmö' },
  { href: '/platser/inspektion-uppsala', label: 'Uppsala' },
  { href: '/platser/inspektion-linkoping', label: 'Linköping' },
  { href: '/platser/inspektion-orebro', label: 'Örebro' },
  { href: '/platser/inspektion-vasteras', label: 'Västerås' },
  { href: '/platser/inspektion-helsingborg', label: 'Helsingborg' },
  { href: '/platser/inspektion-halmstad', label: 'Halmstad' },
  { href: '/platser/inspektion-kalmar', label: 'Kalmar' },
  { href: '/platser/inspektion-karlskrona', label: 'Karlskrona' },
  { href: '/platser/inspektion-visby', label: 'Visby' },
  { href: '/platser/inspektion-uddevalla', label: 'Uddevalla' },
  { href: '/platser/inspektion-sundsvall', label: 'Sundsvall' },
  { href: '/platser/inspektion-gavle', label: 'Gävle' },
  { href: '/platser/inspektion-norrkoping', label: 'Norrköping' },
  { href: '/platser/inspektion-umea', label: 'Umeå' },
  { href: '/platser/inspektion-lulea', label: 'Luleå' },
  { href: '/platser/inspektion-jonkoping', label: 'Jönköping' },
  { href: '/platser/inspektion-lund', label: 'Lund' },
  { href: '/platser/inspektion-boras', label: 'Borås' },
  { href: '/platser/inspektion-vaxjo', label: 'Växjö' },
  { href: '/platser/inspektion-karlstad', label: 'Karlstad' },
  { href: '/platser/inspektion-eskilstuna', label: 'Eskilstuna' },
  { href: '/platser/inspektion-trollhattan', label: 'Trollhättan' },
  { href: '/platser/inspektion-ostersund', label: 'Östersund' },
  { href: '/platser/inspektion-borlange', label: 'Borlänge' },
  { href: '/platser/inspektion-falun', label: 'Falun' },
] as const

export const COMPANY_LINKS = [
  { href: '/om-oss', label: 'Om oss' },
  { href: '/hur-det-gar-till', label: 'Hur det går till' },
  { href: '/priser', label: 'Prisguide' },
  { href: '/forvaltningsavtal', label: 'Förvaltningsavtal' },
  { href: '/kunskapsbank', label: 'Kunskapsbank' },
  { href: '/ordlista', label: 'Ordlista' },
  { href: '/kontakt', label: 'Kontakt' },
] as const

export const CONTACT = {
  email: 'info@surveydrone.se',
} as const
