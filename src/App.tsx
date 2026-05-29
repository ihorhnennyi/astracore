import { I18nProvider } from "@/context/I18nContext"
import { LandingPage } from "@/components/landing/LandingPage"

function App() {
  return (
    <I18nProvider>
      <LandingPage />
    </I18nProvider>
  )
}

export default App
