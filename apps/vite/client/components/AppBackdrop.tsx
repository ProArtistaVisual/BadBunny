import type { RefObject } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { assetPath } from "../lib/assetPath"

const BG_TRACKING = assetPath("mercury-attachments/bg-tracking.jpg")
const BG_CREDITS = assetPath("mercury-attachments/bg-credits.jpg")

export function AppBackdrop({ switchRef }: { switchRef: RefObject<HTMLDivElement> }) {
  // Crossfade runs while the second image window is on screen (430x932: from ~360px visible until it nears the top).
  const { scrollYProgress } = useScroll({ target: switchRef, offset: ["start end", "end start"] })
  const creditsOpacity = useTransform(scrollYProgress, [0.25, 0.6], [0, 1])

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
