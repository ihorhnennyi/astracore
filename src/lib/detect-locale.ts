export type Locale = "uk" | "en"

const UK_COUNTRY_CODES = new Set(["UA"])

export async function detectLocale(): Promise<Locale> {
  const saved = localStorage.getItem("astra-locale")
  if (saved === "uk" || saved === "en") return saved

  try {
    const response = await fetch("https://ipapi.co/json/", {
      signal: AbortSignal.timeout(4000),
    })
    if (response.ok) {
      const data = (await response.json()) as { country_code?: string }
      if (data.country_code && UK_COUNTRY_CODES.has(data.country_code)) {
        return "uk"
      }
    }
  } catch {
    // fall through to browser locale
  }

  const browserLang = navigator.language.toLowerCase()
  if (browserLang.startsWith("uk")) return "uk"

  return "en"
}

export function persistLocale(locale: Locale) {
  localStorage.setItem("astra-locale", locale)
}
