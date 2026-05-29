import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import { getMessages, type Locale, type Messages } from "@/i18n"
import { detectLocale, persistLocale } from "@/lib/detect-locale"

type I18nContextValue = {
  locale: Locale
  t: Messages
  setLocale: (locale: Locale) => void
  ready: boolean
}

const I18nContext = createContext<I18nContextValue | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en")
  const [ready, setReady] = useState(false)

  useEffect(() => {
    detectLocale().then((detected) => {
      setLocaleState(detected)
      setReady(true)
    })
  }, [])

  const setLocale = (next: Locale) => {
    persistLocale(next)
    setLocaleState(next)
  }

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      t: getMessages(locale),
      setLocale,
      ready,
    }),
    [locale, ready],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) throw new Error("useI18n must be used within I18nProvider")
  return context
}
