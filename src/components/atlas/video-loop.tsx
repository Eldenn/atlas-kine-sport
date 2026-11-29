// A short silent loop of the practice (src/content/photos.ts). It plays only while on screen, never
// when the visitor asks for reduced motion, and always has a pause button (WCAG 2.2.2). Without
// JavaScript, the poster frame stays.
import { PauseIcon, PlayIcon } from 'lucide-react'
import * as React from 'react'

import type { VideoLoop as Video } from '@/content/photos'
import { cn } from '@/lib/utils'

export function VideoLoop({ video, className }: { video: Video | null; className?: string }) {
  const ref = React.useRef<HTMLVideoElement>(null)
  // Whether the loop should play; the visitor's choice wins over visibility.
  const [playing, setPlaying] = React.useState(false)
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true)
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.25,
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    if (playing && visible) void el.play().catch(() => setPlaying(false))
    else el.pause()
  }, [playing, visible])

  if (!video) return null
  return (
    <div className={cn('relative overflow-hidden bg-inset', className)}>
      <video
        ref={ref}
        src={video.src}
        poster={video.poster}
        width={video.width}
        height={video.height}
        aria-label={video.label}
        muted
        loop
        playsInline
        preload="none"
        className="size-full object-cover"
      />
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? 'Mettre la vidéo en pause' : 'Lire la vidéo'}
        className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-background/70 text-foreground backdrop-blur-sm transition-colors outline-none hover:bg-background/90 focus-visible:ring-[3px] focus-visible:ring-ring"
      >
        {playing ? <PauseIcon className="size-4" /> : <PlayIcon className="size-4" />}
      </button>
    </div>
  )
}
