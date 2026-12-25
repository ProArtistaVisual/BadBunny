import { assetPath } from "./assetPath"

export const GIF_STAGE = assetPath(
  "mercury-assets/urn_aaid_sc_US_c1059249-91a2-448d-9b65-03ee641b92a7-wwwwwwwwwwwwww.gif",
)
export const GIF_CROWD = assetPath(
  "mercury-assets/urn_aaid_sc_US_7937bcdf-209a-4971-89d1-2b4d15458ed9-gfffffffffff.gif",
)
export const GIF_LIVE = assetPath(
  "mercury-assets/urn_aaid_sc_US_62bb2473-45d6-4ca1-9142-8f53fa4bb5c8-ggggg.gif",
)
export const GIF_DANCE = assetPath(
  "mercury-assets/urn_aaid_sc_US_d0c6ee56-96a6-47ac-8976-8f044bb9009d-rrrrrrr.gif",
)

/**
 * Optimized video loops (MP4 H.264 + WebM VP9, muted, ~2–4 MB max) that replace the GIFs.
 * Put the files in apps/vite/public/mercury-assets/video/ and fill in e.g.
 *   live: { mp4: assetPath("mercury-assets/video/live.mp4"), webm: assetPath("mercury-assets/video/live.webm") }
 * LoopMedia switches to the video automatically; until then it lazy-loads the GIF.
 */
export const VIDEO_LOOPS: Record<"stage" | "crowd" | "live" | "dance" | "bgAlbum" | "bgCredits", { mp4?: string; webm?: string }> = {
  stage: {},
  crowd: {},
  live: {},
  dance: {},
  // Fixed app background (replaces the album / credits photos when filled in)
  bgAlbum: {},
  bgCredits: {},
}

export const IMG_YUNQUE = assetPath("mercury-stock/adobe-stock-337598854-f80954a323fc.jpg")
export const IMG_FLAG_STREET = assetPath("mercury-stock/adobe-stock-409751195-2992560ed046.jpg")
export const IMG_VOLUNTEERS = assetPath("mercury-stock/adobe-stock-345554623-b883fdf664c0.jpg")
export const IMG_FLAMENCO = assetPath("mercury-stock/adobe-stock-240519733-464e51502fbc.jpg")
