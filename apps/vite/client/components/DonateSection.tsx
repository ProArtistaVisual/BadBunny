import { useState } from "react"
import { HandHeart, Trees, Home, School } from "lucide-react"
import { toast } from "sonner"
import { Parallax } from "./Parallax"
import { DonateCheckout } from "./DonateCheckout"
import { IMG_FLAMENCO, IMG_VOLUNTEERS, IMG_FLAG_STREET } from "../lib/media"

type Cause = "costas" | "hogares" | "cultura"

const CAUSE_NAMES: Record<Cause, string> = {
  costas: "Costas Limpias PR",
  hogares: "Techos pa' la Isla",
  cultura: "Escuelas de Música Boricua",
}

export function DonateSection() {
  const [cause, setCause] = useState<Cause>("hogares")
  const [amount, setAmount] = useState("25")
  const [raised, setRaised] = useState(1284530)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const goal = 2000000

  const donate = () => {
    const n = Number(amount) || 0
    if (n <= 0) {
      toast.error("Escribe una cantidad mayor que $0")
      return
    }
    setCheckoutOpen(true)
  }

  const onConfirmed = (n: number) => {
    setRaised((r) => r + n)
    toast.success(`Donación de prueba de $${n} a ${CAUSE_NAMES[cause]} (no se cobró nada)`)
  }

  return (
    <section id="donar" className="relative scroll-mt-4 overflow-hidden bg-secondary/75 backdrop-blur-md px-ds-md pb-ds-3xl pt-ds-2xl">
      <div className="pointer-events-none absolute inset-0 bg-foreground/50" aria-hidden="true" />
      <div className="relative">
        <span className="type-mono text-accent">04 — DONACIONES</span>
        <h2 className="type-heading mt-ds-xs text-[40px] leading-[0.95] text-background">DE PUERTO RICO PA'L MUNDO. Y DEL MUNDO PA' PUERTO RICO.</h2>
        <p className="type-body mt-ds-sm text-background">Una iniciativa de fans pa' apoyar causas locales en la isla, sin vínculo con Bad Bunny ni su equipo.</p>
      </div>

      <div className="relative mt-ds-lg rounded-xl border-2 border-foreground bg-background p-ds-md">
        <p className="type-display text-[40px] leading-none text-primary">${raised.toLocaleString("en-US")}</p>
        <p className="type-mono mt-1 text-muted-foreground">recaudado de $2,000,000</p>
        <div className="mt-ds-sm h-3 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-success transition-all duration-500" style={{ width: `${Math.min(100, (raised / goal) * 100)}%` }} />
        </div>
      </div>

      <div role="radiogroup" aria-label="Causa" className="relative mt-ds-xl space-y-ds-lg">
        <button type="button" role="radio" aria-checked={cause === "costas"} onClick={() => setCause("costas")} className="block w-full overflow-hidden rounded-xl border-2 border-foreground bg-background text-left aria-checked:ring-4 aria-checked:ring-accent">
          <div className="relative h-40 overflow-hidden bg-card">
            <Parallax offset={30} className="absolute inset-x-0 -top-10 h-60">
              <img src={IMG_FLAMENCO} alt="Playa Flamenco, Culebra" loading="lazy" className="h-full w-full object-cover" onError={(e) => { e.currentTarget.hidden = true }} />
            </Parallax>
          </div>
          <div className="flex items-start gap-ds-sm p-ds-md">
            <Trees className="mt-0.5 h-6 w-6 shrink-0 text-success" />
            <div>
              <h3 className="type-heading text-[20px] text-foreground">Costas Limpias PR</h3>
              <p className="type-mono text-muted-foreground">Limpieza de playas y protección de corales en Culebra y Vieques.</p>
            </div>
          </div>
        </button>

        <button type="button" role="radio" aria-checked={cause === "hogares"} onClick={() => setCause("hogares")} className="block w-full overflow-hidden rounded-xl border-2 border-foreground bg-background text-left aria-checked:ring-4 aria-checked:ring-accent">
          <div className="relative h-40 overflow-hidden bg-card">
            <Parallax offset={30} className="absolute inset-x-0 -top-10 h-60">
              <img src={IMG_VOLUNTEERS} alt="Voluntarios ayudando a la comunidad" loading="lazy" className="h-full w-full object-cover" onError={(e) => { e.currentTarget.hidden = true }} />
            </Parallax>
          </div>
          <div className="flex items-start gap-ds-sm p-ds-md">
            <Home className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
            <div>
              <h3 className="type-heading text-[20px] text-foreground">Techos pa' la Isla</h3>
              <p className="type-mono text-muted-foreground">Reconstrucción de hogares y placas solares para familias afectadas por huracanes.</p>
            </div>
          </div>
        </button>

        <button type="button" role="radio" aria-checked={cause === "cultura"} onClick={() => setCause("cultura")} className="block w-full overflow-hidden rounded-xl border-2 border-foreground bg-background text-left aria-checked:ring-4 aria-checked:ring-accent">
          <div className="relative h-40 overflow-hidden bg-card">
            <Parallax offset={30} className="absolute inset-x-0 -top-10 h-60">
              <img src={IMG_FLAG_STREET} alt="Bandera de Puerto Rico en el Viejo San Juan" loading="lazy" className="h-full w-full object-cover" onError={(e) => { e.currentTarget.hidden = true }} />
            </Parallax>
          </div>
          <div className="flex items-start gap-ds-sm p-ds-md">
            <School className="mt-0.5 h-6 w-6 shrink-0 text-secondary" />
            <div>
              <h3 className="type-heading text-[20px] text-foreground">Escuelas de Música Boricua</h3>
              <p className="type-mono text-muted-foreground">Instrumentos y clases gratis de bomba, plena y cuatro para jóvenes.</p>
            </div>
          </div>
        </button>
      </div>

      <fieldset className="relative mt-ds-xl rounded-xl border-2 border-foreground bg-background p-ds-md">
        <legend className="type-label rounded-full bg-foreground px-ds-sm py-1 text-accent">Tu aporte</legend>
        <div className="grid grid-cols-4 gap-ds-sm">
          <button type="button" aria-pressed={amount === "10"} onClick={() => setAmount("10")} className="type-label min-h-12 rounded-full border-2 border-foreground text-foreground aria-pressed:bg-accent">$10</button>
          <button type="button" aria-pressed={amount === "25"} onClick={() => setAmount("25")} className="type-label min-h-12 rounded-full border-2 border-foreground text-foreground aria-pressed:bg-accent">$25</button>
          <button type="button" aria-pressed={amount === "50"} onClick={() => setAmount("50")} className="type-label min-h-12 rounded-full border-2 border-foreground text-foreground aria-pressed:bg-accent">$50</button>
          <button type="button" aria-pressed={amount === "100"} onClick={() => setAmount("100")} className="type-label min-h-12 rounded-full border-2 border-foreground text-foreground aria-pressed:bg-accent">$100</button>
        </div>
        <div className="ds-field mt-ds-md">
          <label htmlFor="custom-amount" className="ds-field-label">Otra cantidad (USD)</label>
          <input id="custom-amount" type="number" inputMode="numeric" min={1} value={amount} onChange={(e) => setAmount(e.target.value)} className="ds-input" />
        </div>
        <button type="button" onClick={donate} className="ds-button ds-button-primary mt-ds-md min-h-12 w-full whitespace-normal py-ds-sm text-center">
          <HandHeart className="h-5 w-5" />
          Donar ${amount || 0} a {CAUSE_NAMES[cause]}
        </button>
        <p className="type-caption mt-ds-sm text-center text-muted-foreground">Pago de ejemplo: aún falta conectar un proveedor de pagos real.</p>
      </fieldset>

      <DonateCheckout
        open={checkoutOpen}
        amount={Math.round(Number(amount) || 0)}
        causeName={CAUSE_NAMES[cause]}
        onClose={() => setCheckoutOpen(false)}
        onConfirmed={onConfirmed}
      />
    </section>
  )
}
