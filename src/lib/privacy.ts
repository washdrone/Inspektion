/**
 * Personuppgiftsansvarig så som det visas i policyn.
 * Ägaren 2026-12-22: publicera nu med "SurveyDrone", lägg inte till bolagsnamn
 * eller org.nr förrän ägaren säger till. Byt då texten här, den visas på båda språken.
 */
export const CONTROLLER: string = 'SurveyDrone'

export const PRIVACY_VISIBLE = CONTROLLER !== ''

export const PRIVACY_PATH = { sv: '/integritetspolicy', en: '/en/privacy-policy' } as const
