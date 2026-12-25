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
  return (
    <main className="min-h-screen scroll-smooth bg-background">
      <AppBackdrop />
      <div className="relative z-10 mx-auto w-full max-w-[430px] overflow-x-clip pb-32">
        <HeroSection />
        <EventsSection />
        <LiveSection />
        <CollectorsSection />
        <DonateSection />
        <CreditsFooter />
      </div>
      <BottomNav />
      <Toaster position="top-center" offset={60} richColors />
    </main>
  )
}
