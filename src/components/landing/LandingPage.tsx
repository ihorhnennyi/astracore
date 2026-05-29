import { Mail, Phone, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/context/I18nContext"
import { AstraLogo } from "./AstraLogo"
import { CosmicBackground } from "./CosmicBackground"
import { CountdownTimer } from "./CountdownTimer"
import { EarthGlobe } from "./EarthGlobe"
import { Starfield } from "./Starfield"

export function LandingPage() {
  const { locale, setLocale, t, ready } = useI18n()

  return (
    <div className="landing-shell relative h-svh max-h-svh overflow-hidden bg-astra-space text-white">
      <Starfield />
      <CosmicBackground />

      <div className="pointer-events-none absolute left-1/2 top-[58%] size-[min(88vw,420px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-astra-cyan/10 blur-[80px] lg:top-1/2 lg:size-[min(55vw,480px)] lg:blur-[100px]" />

      <div className="landing-frame relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6">
        <header className="landing-header mb-3 flex shrink-0 items-center justify-between gap-3 sm:mb-4">
          <Badge
            variant="outline"
            className="border-astra-cyan/25 bg-black/20 px-2.5 py-0.5 text-[0.6rem] uppercase tracking-[0.22em] text-astra-cyan/90"
          >
            <Sparkles className="size-3" />
            {t.statusBadge}
          </Badge>

          <Button
            variant="outline"
            size="sm"
            className="h-8 border-white/10 bg-white/5 px-3 text-xs text-white backdrop-blur-sm hover:border-astra-cyan/40 hover:bg-astra-cyan/10 hover:text-astra-cyan"
            onClick={() => setLocale(locale === "uk" ? "en" : "uk")}
          >
            {locale === "uk" ? "EN" : "UA"}
          </Button>
        </header>

        <main className="landing-main min-h-0 flex-1">
          <section className="landing-copy flex min-h-0 flex-col items-center text-center lg:col-start-1 lg:row-start-1 lg:items-start lg:justify-center lg:text-left">
            <AstraLogo className="landing-logo w-full max-w-[240px] sm:max-w-[300px] lg:max-w-[380px]" />

            <div
              className={`landing-hero-copy space-y-3 transition-all duration-700 sm:space-y-4 ${ready ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
            >
              <h1 className="text-balance space-y-1 text-[clamp(1.25rem,5.5vw,2.65rem)] font-semibold leading-[1.2] tracking-tight sm:space-y-1.5">
                <span className="block text-white">{t.heroTitleLine1}</span>
                <span className="hero-gradient-text block">{t.heroTitleLine2}</span>
              </h1>
              <p className="mx-auto max-w-md text-[clamp(0.78rem,3.2vw,0.95rem)] leading-relaxed text-white/60 lg:mx-0 lg:max-w-xl">
                {t.heroSubtitle}
              </p>
            </div>

            <div className="landing-countdown glass-panel hidden w-full max-w-md px-3 py-3 sm:max-w-lg sm:px-4 sm:py-4 lg:block lg:max-w-none">
              <CountdownTimer compact />
            </div>
          </section>

          <section className="landing-visual flex min-h-0 items-center justify-center lg:col-start-2 lg:row-start-1 lg:justify-end">
            <EarthGlobe variant="hero" className="landing-earth landing-earth--desktop hidden lg:flex" />
            <EarthGlobe variant="compact" className="landing-earth landing-earth--mobile lg:hidden" />
          </section>

          <section className="landing-countdown-mobile glass-panel mt-1 w-full max-w-md px-3 py-3 sm:max-w-lg sm:px-4 sm:py-4 lg:hidden">
            <CountdownTimer compact />
          </section>
        </main>

        <footer className="landing-footer mt-3 flex shrink-0 flex-col items-center gap-2 border-t border-white/10 pt-3 text-[0.68rem] text-white/45 sm:mt-4 sm:flex-row sm:justify-between sm:pt-4 sm:text-xs">
          <p className="uppercase tracking-[0.2em]">{t.contactLabel}</p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href={`mailto:${t.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-astra-cyan"
            >
              <Mail className="size-3.5" />
              {t.email}
            </a>
            <a
              href={`tel:${t.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-astra-cyan"
            >
              <Phone className="size-3.5" />
              {t.phone}
            </a>
          </div>
        </footer>
      </div>
    </div>
  )
}
