import { useState } from "react"
import { Lock, ScanLine, Trophy, Disc3, Ticket, Mic2 } from "lucide-react"
import { toast } from "sonner"
import { Parallax } from "./Parallax"

const CARDS = [
  { id: "c1", name: "Coquí Viajero", coords: "18°28'N 66°07'W", rarity: "Legendaria", className: "bg-success text-background rotate-[-4deg]" },
  { id: "c2", name: "La Perla", coords: "18°28'N 66°07'W", rarity: "Común", className: "bg-secondary text-foreground rotate-[3deg]" },
  { id: "c3", name: "Pava de Abuelo", coords: "18°23'N 66°03'W", rarity: "Rara", className: "bg-accent text-foreground rotate-[2deg]" },
  { id: "c4", name: "Camión La Mudanza", coords: "18°25'N 66°03'W", rarity: "Épica", className: "bg-primary text-background rotate-[-3deg]" },
  { id: "c5", name: "Silla de Playa", coords: "18°28'N 66°26'W", rarity: "Común", className: "bg-warning text-foreground rotate-[-2deg]" },
  { id: "c6", name: "Parada de Guagua", coords: "18°27'N 66°04'W", rarity: "Rara", className: "bg-background text-foreground rotate-[4deg]" },
  { id: "c7", name: "Flamboyán", coords: "18°01'N 66°35'W", rarity: "Épica", className: "bg-primary text-background rotate-[3deg]" },
  { id: "c8", name: "Vinilo DtMF", coords: "18°27'N 66°06'W", rarity: "Legendaria", className: "bg-foreground text-accent rotate-[-3deg]" },
]

export function CollectorsSection() {
  const [owned, setOwned] = useState<string[]>(["c1", "c2", "c3"])
  const [claimed, setClaimed] = useState<string[]>([])

  const scan = () => {
    const missing = CARDS.filter((c) => !owned.includes(c.id))
    if (!missing.length) {
      toast("¡Ya tienes la colección completa!")
      return
    }
    const card = missing[Math.floor(Math.random() * missing.length)]
    setOwned((o) => [...o, card.id])
    toast.success(`Desbloqueaste: ${card.name} (${card.rarity})`)
  }

  const claim = (id: string, label: string, need: number) => {
    if (owned.length < need || claimed.includes(id)) return
    setClaimed((c) => [...c, id])
    toast.success(`Entraste al sorteo de fans: ${label}. Te avisaremos por correo si ganas.`)
  }

  const pct = Math.round((owned.length / CARDS.length) * 100)

  return (
    <section id="coleccion" className="relative scroll-mt-4 overflow-hidden bg-background/90 backdrop-blur-md px-ds-md pb-ds-3xl pt-ds-2xl">
      <Parallax offset={-60} className="pointer-events-none absolute -left-6 top-4">
        <p className="type-display whitespace-nowrap text-[110px] leading-none text-secondary/20">COLECCIÓN</p>
      </Parallax>

      <div className="relative">
        <span className="type-mono text-primary">03 — COLECCIONISTAS</span>
        <h2 className="type-heading mt-ds-xs text-[40px] leading-[0.95] text-foreground">ENCUENTRA LAS COORDENADAS. GANA PREMIOS.</h2>
        <p className="type-body mt-ds-sm text-muted-foreground">Escanea los objetos misteriosos que la comunidad de fans esconde por toda la isla y desbloquea stickers.</p>
      </div>

      <div className="relative mt-ds-lg rounded-xl border-2 border-foreground bg-card p-ds-md">
        <div className="flex items-end justify-between">
          <p className="type-display text-[48px] leading-none text-primary">{owned.length}/8</p>
          <p className="type-label text-foreground">{pct}% completado</p>
        </div>
        <div className="mt-ds-sm h-3 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${pct}%` }} />
        </div>
        <button type="button" onClick={scan} className="ds-button ds-button-primary mt-ds-md min-h-12 w-full">
          <ScanLine className="h-5 w-5" />
          Escanear coordenada
        </button>
      </div>

      <div className="relative mt-ds-xl grid grid-cols-2 gap-x-ds-md gap-y-ds-lg">
        {CARDS.map((card, index) => (
          <Parallax key={card.id} offset={index % 2 === 0 ? 18 : -18}>
            <div
              data-owned={owned.includes(card.id)}
              className={`relative flex aspect-[3/4] flex-col justify-between rounded-xl border-2 border-foreground p-ds-sm shadow-md transition-all data-[owned=false]:bg-muted data-[owned=false]:text-muted-foreground ${card.className}`}
            >
              <span className="type-mono text-[10px]">{card.coords}</span>
              {owned.includes(card.id) ? (
                <span className="type-display text-center text-[44px] leading-none">{String(index + 1).padStart(2, "0")}</span>
              ) : (
                <Lock className="mx-auto h-10 w-10" />
              )}
              <div>
                <h3 className="type-heading break-words text-[15px] leading-tight">{owned.includes(card.id) ? card.name : "???"}</h3>
                <span className="type-caption text-[11px]">{card.rarity}</span>
              </div>
            </div>
          </Parallax>
        ))}
      </div>

      <h3 className="type-heading relative mt-ds-2xl flex items-center gap-ds-sm text-[26px] text-foreground">
        <Trophy className="h-6 w-6 text-primary" />
        Sorteos entre fans
      </h3>
      <ul className="relative mt-ds-md space-y-ds-sm">
        <li className="flex items-center gap-ds-md rounded-xl border-2 border-foreground bg-accent p-ds-md">
          <Disc3 className="h-9 w-9 shrink-0 text-foreground" />
          <div className="min-w-0 flex-1">
            <h4 className="type-label text-[16px] text-foreground">Vinilo DtMF</h4>
            <p className="type-mono text-muted-foreground">3 stickers</p>
          </div>
          <button type="button" disabled={owned.length < 3} aria-pressed={claimed.includes("p1")} onClick={() => claim("p1", "Vinilo DtMF", 3)} className="ds-button ds-button-primary min-h-11 shrink-0 aria-pressed:bg-success">
            {claimed.includes("p1") ? "Participando" : "Participar"}
          </button>
        </li>
        <li className="flex items-center gap-ds-md rounded-xl border-2 border-foreground bg-secondary p-ds-md">
          <Ticket className="h-9 w-9 shrink-0 text-foreground" />
          <div className="min-w-0 flex-1">
            <h4 className="type-label text-[16px] text-foreground">2 entradas para un show</h4>
            <p className="type-mono text-foreground/80">6 stickers</p>
          </div>
          <button type="button" disabled={owned.length < 6} aria-pressed={claimed.includes("p2")} onClick={() => claim("p2", "2 entradas para un show", 6)} className="ds-button ds-button-primary min-h-11 shrink-0 aria-pressed:bg-success">
            {claimed.includes("p2") ? "Participando" : "Participar"}
          </button>
        </li>
        <li className="flex items-center gap-ds-md rounded-xl border-2 border-foreground bg-primary p-ds-md">
          <Mic2 className="h-9 w-9 shrink-0 text-background" />
          <div className="min-w-0 flex-1">
            <h4 className="type-label text-[16px] text-background">Watch party VIP del fan club</h4>
            <p className="type-mono text-background/80">Colección completa</p>
          </div>
          <button type="button" disabled={owned.length < 8} aria-pressed={claimed.includes("p3")} onClick={() => claim("p3", "Watch party VIP", 8)} className="ds-button min-h-11 shrink-0 bg-background text-foreground aria-pressed:bg-success aria-pressed:text-background">
            {claimed.includes("p3") ? "Participando" : "Participar"}
          </button>
        </li>
      </ul>
    </section>
  )
}
