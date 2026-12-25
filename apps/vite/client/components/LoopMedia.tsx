import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "framer-motion"

type LoopMediaProps = {
  /** GIF used until an optimized video loop exists (or if the video fails). */
  gif: string
  mp4?: string
  webm?: string
  poster?: string
  alt: string
  /** Sizing classes for the media box, e.g. "aspect-video w-full". */
  className?: string
}

/**
 * Muted, inline, looping media that only loads when it nears the viewport.
 * Plays an MP4/WebM loop when provided (much lighter than GIF on mobile) and pauses it off-screen.
 */
export function LoopMedia({ gif, mp4, webm, poster, alt, className }: LoopMediaProps) {
  const boxRef = useRef<HTMLSpanElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const reduce = useReducedMotion()
  const [seen, setSeen] = useState(false)
  const [inView, setInView] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)

  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting) setSeen(true)
      },
      { rootMargin: "300px 0px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (inView && !reduce) v.play().catch(() => undefined)
    else v.pause()
  }, [inView, reduce, seen])

  const useVideo = Boolean(mp4 || webm) && !videoFailed

  return (
    <span ref={boxRef} className={`relative block overflow-hidden bg-foreground ${className ?? ""}`}>
      {seen && useVideo && (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          autoPlay={!reduce}
          preload="metadata"
          poster={poster}
          aria-label={alt}
          className="absolute inset-0 h-full w-full object-cover"
        >
          {webm && <source src={webm} type="video/webm" />}
          {mp4 && <source src={mp4} type="video/mp4" onError={() => setVideoFailed(true)} />}
        </video>
      )}
      {seen && !useVideo && (
        <img
          src={gif}
          alt={alt}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.hidden = true
          }}
        />
      )}
    </span>
  )
}
