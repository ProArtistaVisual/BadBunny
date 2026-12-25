import { useEffect, useState, type FormEvent } from "react"
import { Heart, Send, Users, Volume2, VolumeX } from "lucide-react"
import { Parallax } from "./Parallax"
import { LoopMedia } from "./LoopMedia"
import { GIF_LIVE, GIF_DANCE, VIDEO_LOOPS } from "../lib/media"

const MESSAGES = [
  "Gracias por estar aquí siempre. Esta comunidad es casa, isla y gente. 🇵🇷",
  "Al que está pasando un mal día: no estás solo. Esto también pasa. Aquí te queremos.",
  "Sigue soñando en grande. Benito empezó empacando bolsas en Vega Baja.",
  "Cuida a tus abuelos, a tu barrio y a tu tierra. Puerto Rico seguimo aquí.",
]

const FAN_COMMENTS = [
  { name: "yaritza.pr", text: "TE AMAMOS BENITO ❤️" },
  { name: "carlos_bayamon", text: "Desde Bayamón viendo esto llorando" },
  { name: "lucia.mx", text: "¡México te espera!" },
]

type Burst = { id: number; x: number }

export function LiveSection() {
  const [msg, setMsg] = useState(0)
  const [muted, setMuted] = useState(true)
  const [likes, setLikes] = useState(48210)
  const [bursts, setBursts] = useState<Burst[]>([])
  const [comments, setComments] = useState(FAN_COMMENTS)
  const [draft, setDraft] = useState("")

  useEffect(() => {
    const t = setInterval(() => setMsg((m) => (m + 1) % MESSAGES.length), 4500)
    return () => clearInterval(t)
  }, [])

  const sendLove = () => {
    setLikes((l) => l + 1)
    const id = Date.now() + Math.random()
    setBursts((b) => [...b, { id, x: Math.random() * 40 - 20 }])
    setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 1200)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!draft.trim()) return
    setComments((c) => [...c.slice(-4), { name: "tú", text: draft.trim() }])
    setDraft("")
  }

  return (
    <section id="live" className="relative scroll-mt-4 overflow-hidden bg-foreground/80 backdrop-blur-sm px-ds-md pb-ds-3xl pt-ds-2xl">
      <Parallax offset={-70} className="pointer-events-none absolute -right-10 top-10">
        <p className="type-display whitespace-nowrap text-[130px] leading-none text-primary/25">LIVE</p>
      </Parallax>

      <div className="relative">
        <span className="type-mono text-accent">02 — EN VIVO</span>
        <h2 className="type-heading mt-ds-xs text-[40px] leading-[0.95] text-background">CARIÑO EN VIVO PA' LOS FANS.</h2>
        <p className="type-body mt-ds-sm text-background/80">Cada domingo, la comunidad se conecta en vivo pa' revivir los momentos de Benito y mandarse cariño y apoyo entre fans.</p>
      </div>

      <div className="relative mt-ds-lg overflow-hidden rounded-xl border-2 border-primary">
        <LoopMedia gif={GIF_LIVE} mp4={VIDEO_LOOPS.live.mp4} webm={VIDEO_LOOPS.live.webm} alt="Bad Bunny en concierto" className="aspect-[4/5] w-full" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-foreground/50 via-transparent to-foreground/90" />

        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-ds-sm">
          <span className="type-label flex items-center gap-1.5 rounded-full bg-primary px-ds-sm py-1 text-primary-foreground">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary-foreground" />
            EN VIVO
          </span>
          <span className="type-label flex items-center gap-1 rounded-full bg-foreground/60 px-ds-sm py-1 text-background">
            <Users className="h-3.5 w-3.5" />
            1.2M
          </span>
          <button type="button" aria-label={muted ? "Activar sonido" : "Silenciar"} onClick={() => setMuted(!muted)} className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground/60 text-background">
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-ds-md">
          <div key={msg} className="animate-fade-in rounded-lg bg-background p-ds-md">
            <span className="type-label text-primary">Mensaje del día:</span>
            <p className="type-mono mt-1 text-[15px] text-foreground">{MESSAGES[msg]}</p>
          </div>
          <ul className="mt-ds-sm space-y-1">
            {comments.slice(-3).map((c, index) => (
              <li key={`${c.name}-${index}`} className="type-caption truncate text-background">
                <span className="text-accent">{c.name}</span> {c.text}
              </li>
            ))}
          </ul>
        </div>

        <div className="pointer-events-none absolute bottom-40 right-6">
          {bursts.map((b) => (
            <Heart
              key={b.id}
              className="absolute h-7 w-7 fill-primary text-primary transition-all"
              style={{ transform: `translateX(${b.x}px)`, animation: "floatHeart 1.2s ease-out forwards" }}
            />
          ))}
        </div>
      </div>
      <style>{`@keyframes floatHeart{0%{opacity:1;translate:0 0;scale:.6}100%{opacity:0;translate:0 -160px;scale:1.3}}`}</style>

      <form onSubmit={submit} className="relative mt-ds-md flex items-center gap-ds-sm">
        <label htmlFor="live-comment" className="sr-only">Escribe un mensaje</label>
        <input id="live-comment" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Envía amor…" className="ds-input min-h-12 min-w-0 flex-1 rounded-full px-ds-md" />
        <button type="submit" aria-label="Enviar" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground">
          <Send className="h-5 w-5" />
        </button>
        <button type="button" onClick={sendLove} aria-label="Enviar corazón" className="flex h-12 min-w-12 shrink-0 flex-col items-center justify-center rounded-full bg-primary px-ds-sm text-primary-foreground active:scale-95">
          <Heart className="h-5 w-5 fill-primary-foreground" />
        </button>
      </form>
      <p className="type-mono relative mt-ds-xs text-right text-background/70">{likes.toLocaleString("es-PR")} corazones</p>

      <h3 className="type-heading relative mt-ds-xl text-[22px] text-background">Mensajes anteriores</h3>
      <div className="relative mt-ds-xl grid grid-cols-2 gap-ds-sm">
        <Parallax offset={20}>
          <button type="button" onClick={() => setMsg(2)} className="w-full overflow-hidden rounded-lg border-2 border-accent text-left">
            <LoopMedia gif={GIF_DANCE} mp4={VIDEO_LOOPS.dance.mp4} webm={VIDEO_LOOPS.dance.webm} alt="Mensaje: sigue soñando" className="aspect-square w-full" />
            <span className="type-caption block bg-accent px-ds-sm py-1.5 text-accent-foreground">"Sigue soñando" · 4:12</span>
          </button>
        </Parallax>
        <Parallax offset={-20}>
          <button type="button" onClick={() => setMsg(3)} className="mt-ds-lg w-full rounded-lg border-2 border-secondary bg-secondary p-ds-md text-left">
            <span className="type-display block break-words text-[28px] leading-none text-background">"Cuida tu barrio"</span>
            <span className="type-mono mt-ds-sm block text-foreground">Dom 15 dic · 2:48</span>
          </button>
        </Parallax>
      </div>
    </section>
  )
}
