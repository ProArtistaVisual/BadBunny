import { Parallax } from "./Parallax"

export function CreditsFooter() {
  return (
    <footer className="relative overflow-hidden bg-background/90 backdrop-blur-md px-ds-md pb-ds-2xl pt-ds-2xl">
      <Parallax offset={16}>
        <p className="type-heading text-[64px] leading-[0.85] tracking-[-0.05em] text-primary">BAD BUNNY</p>
      </Parallax>
      <p className="type-display mt-ds-lg text-center text-[28px] text-secondary">FT</p>
      <ul className="mt-ds-sm space-y-1">
        <li className="flex justify-between gap-ds-sm">
          <span className="type-mono text-foreground">182M fans</span>
          <span className="type-mono text-[11px] text-muted-foreground">61 países</span>
        </li>
        <li className="flex justify-between gap-ds-sm">
          <span className="type-mono text-foreground">30M+ interacciones</span>
          <span className="type-mono text-[11px] text-muted-foreground">orgánicas</span>
        </li>
        <li className="flex justify-between gap-ds-sm">
          <span className="type-mono text-foreground">#1 Global Album</span>
          <span className="type-mono text-[11px] text-muted-foreground">Billboard 100</span>
        </li>
      </ul>
      <p className="type-caption mt-ds-xl text-center text-muted-foreground">App de fans no oficial, sin afiliación con Bad Bunny ni su equipo · Puerto Rico seguimo aquí · 2025</p>
    </footer>
  )
}
