import { useState } from "react"
import { Clock, MapPin, Ticket, Check } from "lucide-react"
import { toast } from "sonner"
import { Parallax } from "./Parallax"
import { LoopMedia } from "./LoopMedia"
import { GIF_CROWD, VIDEO_LOOPS } from "../lib/media"

type Region = "todos" | "pr" | "mundo"

const EVENTS = [
  { id: 1, coords: `18°24'54.2"N 66°03'38.1"W`, venue: "Coliseo de Puerto Rico", city: "San Juan, PR", date: "11 ENE", time: "8:00 PM", region: "pr", left: "Casi agotado" },
  { id: 2, coords: `18°28'05.8"N 66°07'15.9"W`, venue: "Playa La Perla · Show sorpresa", city: "Viejo San Juan, PR", date: "18 ENE", time: "6:30 PM", region: "pr", left: "Gratis" },
  { id: 3, coords: `18°12'03.4"N 67°08'44.0"W`, venue: "Estadio Isidoro García", city: "Mayagüez, PR", date: "25 ENE", time: "8:00 PM", region: "pr", left: "Entradas a la venta" },
  { id: 4, coords: `40°45'02.6"N 73°59'37.0"W`, venue: "Madison Square Garden", city: "Nueva York, US", date: "08 FEB", time: "9:00 PM", region: "mundo", left: "Entradas a la venta" },
  { id: 5, coords: `19°24'15.2"N 99°05'27.8"W`, venue: "Estadio GNP Seguros", city: "CDMX, MX", date: "22 FEB", time: "8:30 PM", region: "mundo", left: "Casi agotado" },
  { id: 6, coords: `40°27'11.3"N 3°41'17.8"W`, venue: "Estadio Santiago Bernabéu", city: "Madrid, ES", date: "14 MAR", time: "9:30 PM", region: "mundo", left: "Entradas a la venta" },
]

export function EventsSection() {
  const [region, setRegion] = useState<Region>("todos")
  const [open, setOpen] = useState<number | null>(1)
  const [booked, setBooked] = useState<number[]>([])

  const list = EVENTS.filter((e) => region === "todos" || e.region === region)

  const book = (id: number, venue: string) => {
    setBooked((b) => (b.includes(id) ? b.filter((x) => x !== id) : [...b, id]))
    if (!booked.includes(id)) toast.success(`Guardado en tu agenda de fan: ${venue}`)
  }

  return (
    <section id="eventos" className="relative scroll-mt-4 overflow-hidden bg-secondary/75 backdrop-blur-md px-ds-md pb-ds-3xl pt-ds-2xl">
      <div className="pointer-events-none absolute inset-0 bg-foreground/50" aria-hidden="true" />
      <Parallax offset={-80} className="pointer-events-none absolute -left-4 top-6">
        <p className="type-display whitespace-nowrap text-[120px] leading-none text-background/15">GIRA</p>
      </Parallax>

      <div className="relative">
        <span className="type-mono text-accent">01 — EVENTOS</span>
        <h2 className="type-heading mt-ds-xs text-[40px] leading-[0.95] text-background">LA GIRA QUE LLEVA EL MUNDO A PUERTO RICO.</h2>
        <p className="type-body mt-ds-sm text-background">Sigue las fechas y guárdalas en tu agenda. Compra tus entradas solo en la boletería oficial.</p>
      </div>

      <Parallax offset={12} className="relative mt-ds-lg">
        <div className="relative overflow-hidden rounded-xl border-2 border-foreground">
          <LoopMedia gif={GIF_CROWD} mp4={VIDEO_LOOPS.crowd.mp4} webm={VIDEO_LOOPS.crowd.webm} alt="Fans en concierto" className="aspect-[16/8] w-full" />
          <span className="type-label absolute left-ds-sm top-ds-sm rounded-full bg-accent px-ds-sm py-1 text-accent-foreground">182M fans</span>
        </div>
      </Parallax>

      <div role="tablist" className="relative mt-ds-lg flex gap-ds-sm">
        <button type="button" role="tab" aria-selected={region === "todos"} onClick={() => setRegion("todos")} className="type-label min-h-11 rounded-full border-2 border-background px-ds-md text-background aria-selected:border-foreground aria-selected:bg-foreground aria-selected:text-accent">
          Todos
        </button>
        <button type="button" role="tab" aria-selected={region === "pr"} onClick={() => setRegion("pr")} className="type-label min-h-11 rounded-full border-2 border-background px-ds-md text-background aria-selected:border-foreground aria-selected:bg-foreground aria-selected:text-accent">
          En la isla
        </button>
        <button type="button" role="tab" aria-selected={region === "mundo"} onClick={() => setRegion("mundo")} className="type-label min-h-11 rounded-full border-2 border-background px-ds-md text-background aria-selected:border-foreground aria-selected:bg-foreground aria-selected:text-accent">
          Mundo
        </button>
      </div>

      <div className="relative mt-ds-md rounded-xl border border-background/30 bg-foreground/35 backdrop-blur-md">
        <div className="flex items-center gap-ds-md border-b border-background/25 px-ds-md py-ds-sm">
          <span className="type-caption w-4 text-background/80">#</span>
          <span className="type-caption flex-1 text-background/80">Coordenadas</span>
          <Clock className="h-4 w-4 text-background/80" />
        </div>
        <ol>
          {list.map((ev, index) => (
            <li key={ev.id} className="border-b border-background/15 last:border-b-0">
              <button
                type="button"
                aria-expanded={open === ev.id}
                onClick={() => setOpen(open === ev.id ? null : ev.id)}
                className="flex w-full items-center gap-ds-md px-ds-md py-ds-sm text-left hover:bg-background/10"
              >
                <span className="type-label w-4 text-background">{index + 1}</span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="type-caption truncate text-background">{ev.coords}</span>
                  <span className="type-caption text-[12px] font-normal text-background/70">Bad Bunny</span>
                </span>
                <span className="type-mono text-accent">{ev.date}</span>
              </button>
              {open === ev.id && (
                <div className="animate-fade-in mx-ds-md mb-ds-md rounded-lg bg-background p-ds-md">
                  <h3 className="type-heading text-[20px] text-foreground">{ev.venue}</h3>
                  <p className="type-mono mt-1 flex items-center gap-1 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {ev.city}
                  </p>
                  <p className="type-mono text-muted-foreground">{ev.time}</p>
                  <div className="mt-ds-sm flex flex-wrap items-center justify-between gap-ds-sm">
                    <span className="type-label rounded-full bg-accent px-ds-sm py-1 text-accent-foreground">{ev.left}</span>
                    <button
                      type="button"
                      aria-pressed={booked.includes(ev.id)}
                      onClick={() => book(ev.id, ev.venue)}
                      className="ds-button ds-button-primary min-h-11 aria-pressed:bg-success"
                    >
                      {booked.includes(ev.id) ? <Check className="h-4 w-4" /> : <Ticket className="h-4 w-4" />}
                      {booked.includes(ev.id) ? "Guardado" : "Me apunto"}
                    </button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
