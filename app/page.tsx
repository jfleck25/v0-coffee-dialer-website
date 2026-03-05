import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { EspressoDialIn } from "@/components/espresso-dial-in"
import { BrewCalculator } from "@/components/brew-calculator"
import { ShotTimer } from "@/components/shot-timer"
import { GrindGuide } from "@/components/grind-guide"
import { BrewGuides } from "@/components/brew-guides"
import { SiteFooter } from "@/components/site-footer"
import { EspressoProvider } from "@/lib/espresso-context"

export default function HomePage() {
  return (
    <EspressoProvider>
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">
          <HeroSection />
          <EspressoDialIn />
          <BrewCalculator />
          <ShotTimer />
          <GrindGuide />
          <BrewGuides />
        </main>
        <SiteFooter />
      </div>
    </EspressoProvider>
  )
}
