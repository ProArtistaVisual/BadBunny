import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion"
import { MapPin, Play } from "lucide-react"
import { GIF_STAGE, IMG_YUNQUE } from "../lib/media"

export function HeroSection() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 900], reduce ? [0, 0] : [0, 320])
  const titleY = useTransform(scrollY, [0, 900], reduce ? [0, 0] : [0, -140])
  const cardY = useTransform(scrollY, [0, 900], reduce ? [0, 0] : [0, -190])
  const stickerY = useTransform(scrollY, [0, 900], reduce ? [0, 0] : [0, 24])
  const stickerR = useTransform(scrollY, [0, 900], [-12, 18])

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

      <div className="relative flex justify-between px-ds-md pt-[60px]">
        <span className="type-mono text-[10px] text-primary-foreground/90">18°28'05.8"N 66°07'15.9"W</span>
        <span className="type-mono text-[10px] text-primary-foreground/90">18°28'15.5"N 66°26'56.3"W</span>
      </div>

      <motion.div style={{ y: titleY }} className="relative px-ds-md pt-ds-xl">
        <div className="text-center">
          <p className="type-display text-[56px] leading-[0.95] text-background [-webkit-text-stroke:2px_var(--foreground)] [paint-order:stroke_fill]">
            TRaCKiNG
          </p>
          <h1 className="type-heading -mt-1 text-[58px] leading-[0.9] tracking-[-0.04em] text-primary [-webkit-text-stroke:2px_var(--foreground)] [paint-order:stroke_fill]">
            BAD BUNNY
          </h1>
          <p className="type-mono mx-auto mt-ds-md max-w-[300px] text-primary-foreground">
            La app de fans no oficial: eventos, coleccionables, mensajes en vivo y amor pa' la isla.
          </p>
        </div>
      </motion.div>

      <motion.div style={{ y: cardY }} className="relative mx-ds-md mt-[88px]">
        <div className="rotate-[-2deg] overflow-hidden rounded-xl border-4 border-foreground bg-foreground shadow-2xl">
          <img src={GIF_STAGE} alt="Bad Bunny en el escenario" loading="lazy" className="aspect-video w-full object-cover" />
          <div className="flex items-center justify-between gap-ds-sm bg-foreground px-ds-md py-ds-sm">
            <span className="type-mono truncate text-[11px] text-accent">#1 · DeBÍ TiRAR MáS FOToS</span>
            <span className="type-mono shrink-0 text-[11px] text-background">3:03</span>
          </div>
        </div>
        <motion.div style={{ y: stickerY, rotate: stickerR }} className="pointer-events-none absolute -right-1 -top-16 z-10">
          <div className="flex h-[100px] w-[82px] flex-col items-center justify-center rounded-[50%] border-[5px] border-success bg-accent shadow-xl">
            <span className="type-label text-[10px] text-success">PUERTO RICO</span>
            <MapPin className="my-0.5 h-6 w-6 text-primary" />
            <span className="type-label text-[9px] text-success">SEGUIMO AQUÍ</span>
          </div>
        </motion.div>
      </motion.div>

      <div className="relative mt-ds-2xl flex flex-col items-center gap-ds-sm px-ds-md">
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
