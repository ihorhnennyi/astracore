import { en } from "./locales/en"
import { uk } from "./locales/uk"

export type Locale = "uk" | "en"
export type Messages = typeof uk

const dictionaries: Record<Locale, Messages> = { uk, en }

export function getMessages(locale: Locale): Messages {
  return dictionaries[locale]
}
