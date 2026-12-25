import { CalendarDays, Gift, HandHeart, Radio, Home } from "lucide-react"

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-[430px] pb-[max(34px,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))]">
      <div className="flex items-center justify-between rounded-full border-2 border-foreground bg-background/95 px-ds-sm py-ds-xs shadow-lg backdrop-blur">
        <a href="#inicio" className="flex min-h-11 min-w-14 flex-col items-center gap-0.5 rounded-full px-ds-sm py-1.5 text-foreground hover:bg-muted">
          <Home className="h-5 w-5" />
          <span className="type-caption text-[11px]">Inicio</span>
        </a>
        <a href="#eventos" className="flex min-h-11 min-w-14 flex-col items-center gap-0.5 rounded-full px-ds-sm py-1.5 text-foreground hover:bg-muted">
          <CalendarDays className="h-5 w-5" />
          <span className="type-caption text-[11px]">Eventos</span>
        </a>
        <a href="#live" className="flex min-h-11 min-w-14 flex-col items-center gap-0.5 rounded-full bg-primary px-ds-sm py-1.5 text-primary-foreground hover:opacity-90">
          <Radio className="h-5 w-5" />
          <span className="type-caption text-[11px]">Live</span>
        </a>
        <a href="#coleccion" className="flex min-h-11 min-w-14 flex-col items-center gap-0.5 rounded-full px-ds-sm py-1.5 text-foreground hover:bg-muted">
          <Gift className="h-5 w-5" />
          <span className="type-caption text-[11px]">Colección</span>
        </a>
        <a href="#donar" className="flex min-h-11 min-w-14 flex-col items-center gap-0.5 rounded-full px-ds-sm py-1.5 text-foreground hover:bg-muted">
          <HandHeart className="h-5 w-5" />
          <span className="type-caption text-[11px]">Donar</span>
        </a>
      </div>
    </nav>
  )
}
