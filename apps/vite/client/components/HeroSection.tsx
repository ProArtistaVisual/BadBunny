import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion"
import { MapPin, Play } from "lucide-react"
import { LoopMedia } from "./LoopMedia"
import { GIF_STAGE, IMG_YUNQUE, VIDEO_LOOPS } from "../lib/media"

export function HeroSection() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 900], reduce ? [0, 0] : [0, 320])
  const titleY = useTransform(scrollY, [0, 900], reduce ? [0, 0] : [0, -140])
  const line1X = useTransform(scrollY, [0, 600], reduce ? [0, 0] : [0, -110])
  const line2X = useTransform(scrollY, [0, 600], reduce ? [0, 0] : [0, 110])
  const subOpacity = useTransform(scrollY, [0, 380], reduce ? [1, 1] : [1, 0])
  const subY = useTransform(scrollY, [0, 380], reduce ? [0, 0] : [0, 30])
  const cardY = useTransform(scrollY, [0, 900], reduce ? [0, 0] : [0, -190])
  const stickerR = useTransform(scrollY, [0, 900], reduce ? [0, 0] : [0, 360])
  const band1X = useTransform(scrollY, [0, 1100], reduce ? [0, 0] : [0, -320])
  const band2X = useTransform(scrollY, [0, 1100], reduce ? [-160, -160] : [-320, 0])

  return (
    <section id="inicio" className="relative min-h-[960px] overflow-hidden bg-secondary">
      <motion.div style={{ y: bgY }} className="absolute inset-x-0 -top-10 h-[760px]">
        <img
          src={IMG_YUNQUE}
          alt="Montañas de El Yunque bajo un cielo nublado"
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.hidden = true
          }}
        />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-foreground/40 via-secondary/30 to-secondary" />

      <div className="relative flex justify-between px-ds-md pt-[max(60px,calc(env(safe-area-inset-top)+12px))]">
        <span className="type-mono text-[10px] text-primary-foreground/90">18°28'05.8"N 66°07'15.9"W</span>
        <span className="type-mono text-[10px] text-primary-foreground/90">18°28'15.5"N 66°26'56.3"W</span>
      </div>

      <motion.div style={{ y: titleY }} className="relative px-ds-md pt-ds-xl">
        <div className="text-center">
          <motion.div style={{ x: line1X }}>
            <p className="type-display text-[56px] leading-[0.95] text-background [-webkit-text-stroke:2px_var(--foreground)] [paint-order:stroke_fill]">
              TRaCKiNG
            </p>
          </motion.div>
          <motion.div style={{ x: line2X }}>
            <h1 className="type-heading -mt-1 text-[58px] leading-[0.9] tracking-[-0.04em] text-primary [-webkit-text-stroke:2px_var(--foreground)] [paint-order:stroke_fill]">
              BAD BUNNY
            </h1>
          </motion.div>
          <motion.div style={{ opacity: subOpacity, y: subY }}>
            <p className="type-mono mx-auto mt-ds-md max-w-[300px] text-primary-foreground">
              La app de fans no oficial: eventos, coleccionables, mensajes en vivo y amor pa' la isla.
            </p>
          </motion.div>
        </div>
      </motion.div>

      <motion.div style={{ y: cardY }} className="relative mx-ds-md mt-[88px]">
        <div className="rotate-[-2deg] overflow-hidden rounded-xl border-4 border-foreground bg-foreground shadow-2xl">
          <LoopMedia gif={GIF_STAGE} mp4={VIDEO_LOOPS.stage.mp4} webm={VIDEO_LOOPS.stage.webm} alt="Bad Bunny en el escenario" className="aspect-video w-full" />
          <div className="flex items-center justify-between gap-ds-sm bg-foreground px-ds-md py-ds-sm">
            <span className="type-mono truncate text-[11px] text-accent">#1 · DeBÍ TiRAR MáS FOToS</span>
            <span className="type-mono shrink-0 text-[11px] text-background">3:03</span>
          </div>
        </div>

        <div className="pointer-events-none absolute -right-2 -top-16 z-10 h-[120px] w-[120px] rounded-full border-4 border-foreground bg-accent shadow-xl" role="img" aria-label="Puerto Rico, seguimo aquí">
          <motion.div style={{ rotate: stickerR }} className="absolute inset-0">
            <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
              <defs>
                <path id="sticker-circle" d="M60,60 m-41,0 a41,41 0 1,1 82,0 a41,41 0 1,1 -82,0" />
              </defs>
              <text className="type-label fill-foreground text-[12px] tracking-[0.12em]">
                <textPath href="#sticker-circle" textLength="252" lengthAdjust="spacing">
                  PUERTO RICO • SEGUIMO AQUÍ •
                </textPath>
              </text>
            </svg>
          </motion.div>
          <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-foreground bg-primary">
            <MapPin className="h-6 w-6 text-accent" />
          </div>
        </div>
      </motion.div>

      <div className="relative mt-ds-xl overflow-hidden py-ds-md">
        <div className="-mx-12 rotate-[-3deg] border-y-4 border-foreground bg-primary py-ds-xs">
          <motion.div style={{ x: band1X }}>
            <p className="type-heading whitespace-nowrap text-[26px] leading-tight text-background">
              PUERTO RICO • SEGUIMO AQUÍ • DtMF • PUERTO RICO • SEGUIMO AQUÍ • DtMF • PUERTO RICO • SEGUIMO AQUÍ • DtMF •
            </p>
          </motion.div>
        </div>
        <div className="-mx-12 -mt-1 rotate-[2deg] border-y-4 border-foreground bg-accent py-ds-xs">
          <motion.div style={{ x: band2X }}>
            <p className="type-display whitespace-nowrap text-[24px] leading-tight text-foreground">
              eventos ✦ en vivo ✦ coleccionistas ✦ donaciones ✦ eventos ✦ en vivo ✦ coleccionistas ✦ donaciones ✦ eventos ✦ en vivo ✦ coleccionistas ✦
            </p>
          </motion.div>
        </div>
      </div>

      <div className="relative mt-ds-xl flex flex-col items-center gap-ds-sm px-ds-md pb-ds-xl">
        <span className="type-display text-[28px] text-background [-webkit-text-stroke:1px_var(--foreground)]">FT</span>
        <p className="type-heading text-center text-[22px] text-background">Fans de 61 países</p>
        <div className="mt-ds-sm flex flex-wrap justify-center gap-ds-sm">
          <a href="#live" className="ds-button ds-button-primary min-h-12 px-ds-lg">
            <Play className="h-4 w-4" />
            Ver Live
          </a>
          <a href="#eventos" className="ds-button min-h-12 border-2 border-background px-ds-lg text-background">
            Próximos eventos
          </a>
        </div>
      </div>
    </section>
  )
}
