// A recording of the real product, with its own controls. They sit under the
// picture, because the browser's would cover the captions at the bottom of it.
// On a phone it opens over the whole screen: a wide app is too small to read in
// a column. Nothing is downloaded until somebody presses play.
import { useEffect, useRef, useState, type CSSProperties } from 'react'

type PhoneVideo = HTMLVideoElement & { webkitExitFullscreen?: () => void }
type Turnable = ScreenOrientation & { lock?: (way: 'landscape') => Promise<void> }

export const clock = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`

export function useFilm() {
  const video = useRef<HTMLVideoElement>(null)
  const [now, setNow] = useState(0)
  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [full, setFull] = useState(false)

  useEffect(() => {
    const onFull = () => setFull(Boolean(video.current) && document.fullscreenElement === video.current)
    document.addEventListener('fullscreenchange', onFull)
    return () => document.removeEventListener('fullscreenchange', onFull)
  }, [])

  const fill = () => {
    void video.current
      ?.requestFullscreen?.()
      .then(() => (screen.orientation as Turnable).lock?.('landscape'))
      .catch(() => {})
  }

  /** From the start, from where it was paused, or from a moment you name. */
  const play = (at?: number) => {
    const v = video.current
    if (!v) return
    setStarted(true)
    if (at !== undefined) {
      v.currentTime = at
      setNow(at)
    }
    if (window.matchMedia('(max-width: 760px)').matches) {
      // An iPhone opens its own player for a video that may leave the page.
      v.playsInline = false
      fill()
    }
    void v.play().catch(() => {})
  }

  const toggle = () => {
    if (playing) video.current?.pause()
    else play()
  }

  const events = {
    onTimeUpdate: () => setNow(video.current?.currentTime ?? 0),
    onPlay: () => setPlaying(true),
    onPause: () => setPlaying(false),
    onEnded: () => {
      if (document.fullscreenElement) void document.exitFullscreen()
      ;(video.current as PhoneVideo | null)?.webkitExitFullscreen?.()
      setStarted(false)
      setNow(0)
    },
  }

  return { video, now, started, playing, full, play, toggle, fill, events }
}

export function Film({
  film,
  name,
  seconds,
  label,
}: {
  film: ReturnType<typeof useFilm>
  /** The files in public/video: name.mp4, name-wide.jpg and name-phone.jpg. */
  name: string
  seconds: number
  label: string
}) {
  const { video, now, started, playing, full } = film
  const pause = useRef<HTMLButtonElement>(null)
  return (
    <>
      <div className={`vl-rec${started ? ' is-on' : ''}`}>
        <video
          ref={video}
          className="vl-demo-video"
          controls={full}
          muted
          playsInline
          preload="none"
          width={1920}
          height={1080}
          aria-label={label}
          onClick={full ? undefined : film.toggle}
          {...film.events}
        >
          <source src={`/video/${name}.mp4`} type="video/mp4" />
        </video>
        {started ? null : (
          <button
            type="button"
            className="vl-rec-play"
            aria-label={`Play the recording, ${clock(seconds)}`}
            onClick={() => {
              film.play()
              pause.current?.focus({ preventScroll: true })
            }}
          >
            <picture>
              <source media="(max-width: 760px)" srcSet={`/video/${name}-phone.jpg`} />
              <img src={`/video/${name}-wide.jpg`} alt="" loading="lazy" />
            </picture>
            <span>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
                <path d="M8 5v14l11-7z" fill="currentColor" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <div className="vl-rec-bar">
        <button type="button" ref={pause} onClick={film.toggle}>
          {playing ? 'Pause' : 'Play'}
        </button>
        <input
          type="range"
          aria-label="Where you are in the recording"
          aria-valuetext={`${clock(now)} of ${clock(seconds)}`}
          min={0}
          max={seconds}
          step={1}
          value={Math.min(Math.floor(now), seconds)}
          style={{ '--at': `${Math.min(1, now / seconds) * 100}%` } as CSSProperties}
          onChange={(e) => film.play(Number(e.target.value))}
        />
        <span className="t">
          {clock(now)} of {clock(seconds)}
        </span>
        <button
          type="button"
          onClick={() => {
            if (!started) film.play()
            film.fill()
          }}
        >
          Full screen
        </button>
      </div>
    </>
  )
}
