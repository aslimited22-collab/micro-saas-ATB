import { ptBR, type TranslationKeys } from './pt-br'
import { en } from './en'

export type Locale = 'pt-br' | 'en'

const translations: Record<Locale, TranslationKeys> = {
  'pt-br': ptBR,
  en,
}

export function getTranslations(locale: Locale = 'pt-br'): TranslationKeys {
  return translations[locale] || translations['pt-br']
}

export function getLocaleFromString(locale: string | null | undefined): Locale {
  if (locale === 'en') return 'en'
  return 'pt-br'
}

export type { TranslationKeys }
export { ptBR, en }
