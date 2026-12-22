/**
 * Personuppgiftsansvarig: juridiskt namn, org.nr och postadress.
 * Ägaren har bett om att avvakta med bolagsuppgifterna (2026-12-22).
 * Så länge fältet är tomt visas policyn och länkarna till den bara i
 * förhandsvisning och lokalt, aldrig på den publika sajten.
 */
export const CONTROLLER = ''

export const PRIVACY_VISIBLE = CONTROLLER !== '' || process.env.SITE_ENV !== 'production'

export const PRIVACY_PATH = { sv: '/integritetspolicy', en: '/en/privacy-policy' } as const
