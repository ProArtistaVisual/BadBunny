import type { RefObject } from "react"
import { motion, useScroll, useSpring, useTransform } from "framer-motion"
import { assetPath } from "../lib/assetPath"

const BG_TRACKING = assetPath("mercury-attachments/bg-tracking.jpg")
const BG_CREDITS = assetPath("mercury-attachments/bg-credits.jpg")

export function AppBackdrop({ switchRef }: { switchRef: RefObject<HTMLDivElement> }) {
  // Slow, eased crossfade spread across the whole pass of the second image window (~1450px of scroll at 430x932).
  const { scrollYProgress } = useScroll({ target: switchRef, offset: ["start end", "end start"] })
  const eased = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.8, 1], [0, 0.08, 0.5, 0.92, 1])
  const creditsOpacity = useSpring(eased, { stiffness: 60, damping: 20, mass: 0.6 })

  return (
    <div className="pointer-events-none fixed inset-y-0 left-1/2 z-0 w-full max-w-[430px] -translate-x-1/2 overflow-hidden bg-foreground" aria-hidden="true">
      <img src={BG_TRACKING} alt="" className="absolute inset-0 h-full w-full object-cover object-[30%_center]" onError={(e) => { e.currentTarget.hidden = true }} />
      <motion.div style={{ opacity: creditsOpacity }} className="absolute inset-0">
        <img src={BG_CREDITS} alt="" className="h-full w-full object-cover object-[65%_center]" onError={(e) => { e.currentTarget.hidden = true }} />
      </motion.div>
      <div className="absolute inset-0 bg-foreground/35" />
    </div>
  )
}
