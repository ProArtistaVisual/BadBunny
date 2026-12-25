import { useEffect, useRef, useState } from "react"
import { AlertTriangle, ArrowLeft, CheckCircle2, CreditCard, Loader2, Lock, Smartphone, Wallet, X } from "lucide-react"

type Method = "tarjeta" | "movil" | "ath" | "paypal"
type Step = "method" | "review" | "done"

const METHOD_NAMES: Record<Method, string> = {
  tarjeta: "Tarjeta de crédito o débito",
  movil: "Apple Pay / Google Pay",
  ath: "ATH Móvil",
  paypal: "PayPal",
}

type DonateCheckoutProps = {
  open: boolean
  amount: number
  causeName: string
  onClose: () => void
  onConfirmed: (amount: number) => void
}

/** Demo-only checkout sheet. No payment provider is connected, so nothing is charged. */
export function DonateCheckout({ open, amount, causeName, onClose, onConfirmed }: DonateCheckoutProps) {
  const [step, setStep] = useState<Step>("method")
  const [method, setMethod] = useState<Method>("tarjeta")
  const [processing, setProcessing] = useState(false)
  const [reference, setReference] = useState("")
  const dialogRef = useRef<HTMLDivElement>(null)

  // Move focus into the sheet and stop the page behind it from scrolling while it is open.
  useEffect(() => {
    if (!open) return
    dialogRef.current?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  useEffect(() => {
    if (open) {
      setStep("method")
      setProcessing(false)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !processing) onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, processing, onClose])

  if (!open) return null

  const confirm = () => {
    setProcessing(true)
    window.setTimeout(() => {
      setProcessing(false)
      setReference(`DEMO-${Math.floor(100000 + Math.random() * 900000)}`)
      setStep("done")
      onConfirmed(amount)
    }, 1200)
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-foreground/60 backdrop-blur-sm" onClick={() => !processing && onClose()}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        ref={dialogRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88svh] w-full max-w-[430px] overflow-y-auto overscroll-contain outline-none rounded-t-xl border-x-2 border-t-2 border-foreground bg-background px-ds-md pb-[max(34px,env(safe-area-inset-bottom))] pt-ds-sm shadow-2xl"
      >
        <div className="mx-auto mb-ds-sm h-1.5 w-12 rounded-full bg-muted" aria-hidden="true" />
        <div className="flex items-center justify-between gap-ds-sm">
          {step === "review" ? (
            <button type="button" onClick={() => setStep("method")} disabled={processing} aria-label="Volver" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-foreground text-foreground disabled:opacity-40">
              <ArrowLeft className="h-5 w-5" />
            </button>
          ) : (
            <span className="h-11 w-11" aria-hidden="true" />
          )}
          <h3 id="checkout-title" className="type-heading text-center text-[22px] text-foreground">
            {step === "done" ? "Donación demo lista" : "Donar (demo)"}
          </h3>
          <button type="button" onClick={onClose} disabled={processing} aria-label="Cerrar" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-foreground text-foreground disabled:opacity-40">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-ds-md flex gap-ds-sm rounded-lg border-2 border-foreground bg-warning p-ds-sm">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-warning-foreground" />
          <p className="type-caption text-warning-foreground">
            Esto es una demo: no se cobra nada. Para recibir donaciones reales falta conectar un proveedor de pagos (Stripe, PayPal o ATH Móvil Business).
          </p>
        </div>

        <ol className="mt-ds-md flex gap-ds-xs" aria-label="Pasos">
          <li aria-current={step === "method" ? "step" : undefined} className="type-caption flex-1 rounded-full bg-muted py-1 text-center text-[12px] text-muted-foreground aria-[current=step]:bg-foreground aria-[current=step]:text-accent">1 · Método</li>
          <li aria-current={step === "review" ? "step" : undefined} className="type-caption flex-1 rounded-full bg-muted py-1 text-center text-[12px] text-muted-foreground aria-[current=step]:bg-foreground aria-[current=step]:text-accent">2 · Revisar</li>
          <li aria-current={step === "done" ? "step" : undefined} className="type-caption flex-1 rounded-full bg-muted py-1 text-center text-[12px] text-muted-foreground aria-[current=step]:bg-foreground aria-[current=step]:text-accent">3 · Listo</li>
        </ol>

        {step === "method" && (
          <div className="mt-ds-md">
            <p className="type-mono text-muted-foreground">
              ${amount} para {causeName}
            </p>
            <fieldset className="ds-radio-group mt-ds-sm space-y-ds-sm">
              <legend className="type-label mb-ds-xs text-foreground">Elige un método de pago</legend>
              <label className="ds-radio flex min-h-12 items-center gap-ds-sm rounded-lg border-2 border-foreground bg-card px-ds-md py-ds-sm text-foreground has-[:checked]:bg-accent">
                <input className="h-5 w-5 border-2 border-foreground" type="radio" name="pay-method" value="tarjeta" checked={method === "tarjeta"} onChange={() => setMethod("tarjeta")} />
                <CreditCard className="h-5 w-5 shrink-0" />
                <span className="type-label">Tarjeta de crédito o débito</span>
              </label>
              <label className="ds-radio flex min-h-12 items-center gap-ds-sm rounded-lg border-2 border-foreground bg-card px-ds-md py-ds-sm text-foreground has-[:checked]:bg-accent">
                <input className="h-5 w-5 border-2 border-foreground" type="radio" name="pay-method" value="movil" checked={method === "movil"} onChange={() => setMethod("movil")} />
                <Smartphone className="h-5 w-5 shrink-0" />
                <span className="type-label">Apple Pay / Google Pay</span>
              </label>
              <label className="ds-radio flex min-h-12 items-center gap-ds-sm rounded-lg border-2 border-foreground bg-card px-ds-md py-ds-sm text-foreground has-[:checked]:bg-accent">
                <input className="h-5 w-5 border-2 border-foreground" type="radio" name="pay-method" value="ath" checked={method === "ath"} onChange={() => setMethod("ath")} />
                <Smartphone className="h-5 w-5 shrink-0" />
                <span className="type-label">ATH Móvil</span>
              </label>
              <label className="ds-radio flex min-h-12 items-center gap-ds-sm rounded-lg border-2 border-foreground bg-card px-ds-md py-ds-sm text-foreground has-[:checked]:bg-accent">
                <input className="h-5 w-5 border-2 border-foreground" type="radio" name="pay-method" value="paypal" checked={method === "paypal"} onChange={() => setMethod("paypal")} />
                <Wallet className="h-5 w-5 shrink-0" />
                <span className="type-label">PayPal</span>
              </label>
            </fieldset>

            {method === "tarjeta" && (
              <div className="mt-ds-md rounded-lg border-2 border-dashed border-foreground p-ds-md">
                <p className="type-caption text-muted-foreground">Datos ficticios. No escribas tu tarjeta: el proveedor real tendrá su propio formulario seguro.</p>
                <div className="ds-field mt-ds-sm">
                  <label htmlFor="demo-card" className="ds-field-label">Número de tarjeta</label>
                  <input id="demo-card" readOnly value="4242 4242 4242 4242" className="ds-input min-h-12" />
                </div>
                <div className="mt-ds-sm grid grid-cols-2 gap-ds-sm">
                  <div className="ds-field">
                    <label htmlFor="demo-exp" className="ds-field-label">Vence</label>
                    <input id="demo-exp" readOnly value="12/30" className="ds-input min-h-12" />
                  </div>
                  <div className="ds-field">
                    <label htmlFor="demo-cvc" className="ds-field-label">CVC</label>
                    <input id="demo-cvc" readOnly value="123" className="ds-input min-h-12" />
                  </div>
                </div>
              </div>
            )}

            <button type="button" onClick={() => setStep("review")} className="ds-button ds-button-primary mt-ds-lg min-h-12 w-full">
              Revisar donación
            </button>
          </div>
        )}

        {step === "review" && (
          <div className="mt-ds-md">
            <dl className="rounded-lg border-2 border-foreground bg-card p-ds-md">
              <div className="flex justify-between gap-ds-sm py-1">
                <dt className="type-mono text-muted-foreground">Causa</dt>
                <dd className="type-label text-right text-foreground">{causeName}</dd>
              </div>
              <div className="flex justify-between gap-ds-sm py-1">
                <dt className="type-mono text-muted-foreground">Método</dt>
                <dd className="type-label text-right text-foreground">{METHOD_NAMES[method]}</dd>
              </div>
              <div className="flex justify-between gap-ds-sm py-1">
                <dt className="type-mono text-muted-foreground">Donación</dt>
                <dd className="type-label text-right text-foreground">${amount}.00</dd>
              </div>
              <div className="flex justify-between gap-ds-sm py-1">
                <dt className="type-mono text-muted-foreground">Comisión</dt>
                <dd className="type-label text-right text-foreground">$0.00 (demo)</dd>
              </div>
              <div className="mt-ds-xs flex justify-between gap-ds-sm border-t-2 border-foreground pt-ds-sm">
                <dt className="type-label text-foreground">Total</dt>
                <dd className="type-display text-[28px] leading-none text-primary">${amount}</dd>
              </div>
            </dl>
            <p className="type-caption mt-ds-sm flex items-center gap-1 text-muted-foreground">
              <Lock className="h-4 w-4" />
              Demo: no se envían datos al banco ni se hace ningún cobro.
            </p>
            <button type="button" onClick={confirm} disabled={processing} className="ds-button ds-button-primary mt-ds-lg min-h-12 w-full">
              {processing && <Loader2 className="h-5 w-5 animate-spin" />}
              {processing ? "Procesando…" : "Confirmar donación demo"}
            </button>
          </div>
        )}

        {step === "done" && (
          <div className="mt-ds-lg flex flex-col items-center text-center">
            <CheckCircle2 className="h-16 w-16 text-success" />
            <p className="type-display mt-ds-sm text-[34px] leading-none text-foreground">¡Gracias!</p>
            <p className="type-body mt-ds-sm text-foreground">
              Simulamos una donación de ${amount} a {causeName} con {METHOD_NAMES[method]}.
            </p>
            <p className="type-mono mt-ds-xs text-muted-foreground">Referencia demo: {reference}</p>
            <p className="type-caption mt-ds-md rounded-lg bg-muted px-ds-md py-ds-sm text-foreground">No se cobró nada. Este recibo no sirve como comprobante.</p>
            <button type="button" onClick={onClose} className="ds-button ds-button-primary mt-ds-lg min-h-12 w-full">
              Cerrar
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
