import { useRef } from "react"
import { Toaster } from "sonner"
import { BottomNav } from "../components/BottomNav"
import { AppBackdrop } from "../components/AppBackdrop"
import { HeroSection } from "../components/HeroSection"
import { EventsSection } from "../components/EventsSection"
import { LiveSection } from "../components/LiveSection"
import { CollectorsSection } from "../components/CollectorsSection"
import { DonateSection } from "../components/DonateSection"
import { CreditsFooter } from "../components/CreditsFooter"

export default function Index() {
  const switchRef = useRef<HTMLDivElement>(null)
  return (
    <main className="min-h-screen scroll-smooth bg-background">
      <AppBackdrop switchRef={switchRef} />
      <div className="relative z-10 mx-auto w-full max-w-[430px] overflow-x-clip pb-[calc(8rem+env(safe-area-inset-bottom))] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]">
        <HeroSection />
        <div className="h-[460px]" aria-hidden="true" />
        <EventsSection />
        <LiveSection />
        <CollectorsSection />
        <div ref={switchRef} className="h-[calc(100svh+200px)]" aria-hidden="true" />
        <DonateSection />
        <CreditsFooter />
      </div>
      <BottomNav />
      <Toaster position="top-center" offset={60} richColors />
    </main>
  )
}
