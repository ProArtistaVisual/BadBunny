import type { RefObject } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { assetPath } from "../lib/assetPath"
import { VIDEO_LOOPS } from "../lib/media"

function BackdropLoop({ mp4, webm }: { mp4?: string; webm?: string }) {
  return (
    <video muted loop playsInline autoPlay preload="metadata" className="absolute inset-0 h-full w-full object-cover">
      {webm && <source src={webm} type="video/webm" />}
      {mp4 && <source src={mp4} type="video/mp4" />}
    </video>
  )
}

const BG_TRACKING = assetPath("mercury-attachments/bg-tracking.jpg")
const BG_CREDITS = assetPath("mercury-attachments/bg-credits.jpg")

export function AppBackdrop({ switchRef }: { switchRef: RefObject<HTMLDivElement> }) {
  // Crossfade while the gap dominates the screen (gap top at 25% → gap bottom at 75% of viewport, ~670px of scroll at 430x932).
  // Eased ends keep it near 0/1 whenever a section edge is visible.
  const { scrollYProgress } = useScroll({ target: switchRef, offset: ["start 0.25", "end 0.75"] })
  const creditsOpacity = useTransform(scrollYProgress, [0, 0.15, 0.5, 0.85, 1], [0, 0.06, 0.5, 0.94, 1])

  return (
    <div className="pointer-events-none fixed inset-y-0 left-1/2 z-0 w-full max-w-[430px] -translate-x-1/2 overflow-hidden bg-foreground" aria-hidden="true">
      <img src={BG_TRACKING} alt="" className="absolute inset-0 h-full w-full object-cover object-[30%_center]" onError={(e) => { e.currentTarget.hidden = true }} />
      {(VIDEO_LOOPS.bgAlbum.mp4 || VIDEO_LOOPS.bgAlbum.webm) && <BackdropLoop {...VIDEO_LOOPS.bgAlbum} />}
      <motion.div style={{ opacity: creditsOpacity }} className="absolute inset-0">
        <img src={BG_CREDITS} alt="" className="h-full w-full object-cover object-[65%_center]" onError={(e) => { e.currentTarget.hidden = true }} />
        {(VIDEO_LOOPS.bgCredits.mp4 || VIDEO_LOOPS.bgCredits.webm) && <BackdropLoop {...VIDEO_LOOPS.bgCredits} />}
      </motion.div>
      <div className="absolute inset-0 bg-foreground/35" />
    </div>
  )
}
