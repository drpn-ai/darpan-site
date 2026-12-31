// The six agents as Tara, the red panda from the app, in the hat of each job. Her
// face is the app's own drawing; like hers, the hats are flat
// shapes in three tones and sit in the same 0-64 grid. They blink, each at their
// own pace, and look towards the pointer.
import { useEffect, useRef, type ReactNode } from 'react'
import { AGENTS } from '@/data/nav'

const FUR = '#c56934'
const WHITE = '#fbf6f1'
const INK = '#161412'
const YELLOW = { base: '#e6b23a', light: '#f2cd6b', fold: '#c28f24' }
const GREEN = { base: '#2f6b4f', light: '#4d8a6b', fold: '#1f4c37' }
const TWEED = { base: '#8d7b5f', light: '#a99779', fold: '#67583f' }
const BLACK = { base: '#2b2826', light: '#4a4541', fold: '#161412' }
const FELT = { base: '#6f6b62', light: '#8d887e', fold: '#4b4741' }

/** A shape and its mirror image, either side of the face's middle. */
const Both = ({ children }: { children: ReactNode }) => (
  <>
    {children}
    <g transform="matrix(-1 0 0 1 64 0)">{children}</g>
  </>
)

const EyeOpen = () => (
  <>
    <path d="M23.22 33.06 21.92 29.39 22.43 33.3Z" />
    <path d="M21.88 33.67 19.04 31.33 21.31 34.34Z" />
    <path d="M21.05 34.89 17.55 34.46 20.87 35.79Z" />
    <ellipse cx="23.5" cy="36" rx="3.3" ry="3.7" />
  </>
)
const EyeShut = () => (
  <>
    <path d="M21.43 36.06 20.12 33.3 20.37 36.34Z" />
    <path d="M21.29 35.81 18.78 34.08 20.51 36.59Z" />
    <path d="M21.04 35.67 18 35.42 20.76 36.73Z" />
    <path d="M20.2 36A3.3 3.7 0 0 0 26.8 36H25.7A2.2 2.55 0 0 1 21.3 36Z" />
  </>
)

/** Ears, head, tear stripes, brows, eyes, nose. `oneEye`: the other is behind a lens. */
const Face = ({ brow = 0, oneEye = false }: { brow?: number; oneEye?: boolean }) => (
  <>
    <Both>
      <ellipse cx="11" cy="17" rx="11.5" ry="12" transform="rotate(-28 11 17)" fill={FUR} />
      <ellipse cx="11.5" cy="18.5" rx="5.6" ry="6" transform="rotate(-28 11.5 18.5)" fill={WHITE} />
    </Both>
    <path
      fill={FUR}
      d="M32 16c-12 0-21.5 5-24 14-1.5 5 .5 7-1 9.5-1.2 2.5 2 4 2.5 6.5.7 3.5 5.5 5 8.5 7 4 2.5 9 3.5 14 3.5s10-1 14-3.5c3-2 7.8-3.5 8.5-7 .5-2.5 3.7-4 2.5-6.5-1.5-2.5.5-4.5-1-9.5-2.5-9-12-14-24-14Z"
    />
    <Both>
      <path fill={WHITE} d="M21.4 40.2c-.6 3.8-2 7-3.8 9.4l-2.4-1.4c1.9-2.6 3.2-6 3.7-9.6z" />
      <path
        fill={INK}
        transform={`rotate(${brow} 23.5 27.4)`}
        d="M19.9 27.9Q23.5 25.9 27.1 27.1 23.5 27.3 19.9 28.9Z"
      />
    </Both>
    <g fill={INK} className="open">
      {oneEye ? <EyeOpen /> : <Both><EyeOpen /></Both>}
      <g fill="#fff" className="glint">
        <circle cx="24.6" cy="34.9" r="1.05" />
        {oneEye ? null : <circle cx="41.6" cy="34.9" r="1.05" />}
      </g>
    </g>
    <g fill={INK} className="shut">
      {oneEye ? <EyeShut /> : <Both><EyeShut /></Both>}
    </g>
    <ellipse cx="32" cy="45.2" rx="3" ry="2.2" fill={INK} />
    <path fill={INK} d="M27.9 48.4Q32 51.9 36.1 48.4 32 50.5 27.9 48.4Z" />
  </>
)

/** A hard hat, with a pencil behind the ear. */
const Builder = () => (
  <>
    <Face />
    <g transform="rotate(34 52 14)">
      <path fill="#f0dcc0" d="M50.2-7 52-12 53.8-7Z" />
      <path fill={INK} d="M51.3-10 52-12 52.7-10Z" />
      <path fill="#b0571b" d="M50.2-7H53.8V22H50.2Z" />
      <path fill="#8f4413" d="M52-7H53.8V22H52Z" />
    </g>
    <path fill={YELLOW.base} d="M14 20C13.4 4 21.5-5 32-5S50.6 4 50 20Z" />
    <path fill={YELLOW.fold} d="M42.6-1.2C48.2 3.6 50.4 11 50 20H45.4C46.2 11.6 45.4 4.4 42.6-1.2Z" />
    <path fill={YELLOW.light} d="M18.2 18C17.8 9.4 20.4 2.6 25.2-1.4 22.6 4.4 21.8 11 22.2 18Z" />
    <path fill={YELLOW.light} d="M27.6-6.4Q32-8.2 36.4-6.4L37.6 19H26.4Z" />
    <path fill={YELLOW.fold} d="M36.4-6.4 37.6 19H35.4L34.8-7Z" />
    <path fill={YELLOW.fold} d="M8.6 21.6C17 15.8 47 15.8 55.4 21.6 56.8 22.8 56 25 54.2 24.5 45 20.9 19 20.9 9.8 24.5 8 25 7.2 22.8 8.6 21.6Z" />
    <path fill={YELLOW.base} d="M8.6 20.4C17 14.6 47 14.6 55.4 20.4 56.4 21.3 56.2 22.8 55 23 46 18.8 18 18.8 9 23 7.8 22.8 7.6 21.3 8.6 20.4Z" />
  </>
)

/** A wide-brimmed hat and a neckerchief. */
const Scout = () => (
  <>
    <path fill={YELLOW.base} d="M13.5 48C21 58 43 58 50.5 48L53.6 52C47.4 58.6 38.6 59.2 34.8 60.2L38.6 66.4 32 63.6 25.4 66.4 29.2 60.2C25.4 59.2 16.6 58.6 10.4 52Z" />
    <path fill={YELLOW.fold} d="M13.5 48C21 58 43 58 50.5 48L51.6 49.4C44.6 59.6 19.4 59.6 12.4 49.4Z" />
    <rect x="29" y="57.6" width="6" height="4.2" rx="1.6" fill={BLACK.base} />
    <Face brow={-4} />
    <path fill={GREEN.base} d="M18.4 17C18.4 7 20.6-7.4 26-9.6 28.6-10.6 30-8.4 32-8.4S35.4-10.6 38-9.6C43.4-7.4 45.6 7 45.6 17Z" />
    <path fill={GREEN.light} d="M21 13C21 5 22.8-4.6 26.4-7.4 25.2-1 24.8 6 25 13Z" />
    <path fill={GREEN.fold} d="M32-8.4C30.6-3.6 30.8 1 32 5.2 33.2 1 33.4-3.6 32-8.4Z" />
    <path fill={GREEN.fold} d="M38-9.6C43.4-7.4 45.6 7 45.6 17H42C42.2 6.6 41.4-3.4 38-9.6Z" />
    <path fill={YELLOW.base} d="M18.5 11.6C25 9 39 9 45.5 11.6L45.7 17.4H18.3Z" />
    <path fill={GREEN.fold} d="M1.6 19.8C12 14.6 52 14.6 62.4 19.8 64 21 63 23.4 61 23 48 19.8 16 19.8 3 23 1 23.4 0 21 1.6 19.8Z" />
    <path fill={GREEN.base} d="M1.6 18.6C12 13.2 52 13.2 62.4 18.6 63.6 19.6 63.2 21.2 61.8 21.2 48 17.8 16 17.8 2.2 21.2.8 21.2.4 19.6 1.6 18.6Z" />
  </>
)

/** A deerstalker, and one eye behind the glass. */
const Investigator = () => (
  <>
    <Face brow={6} oneEye />
    <path fill={TWEED.base} d="M14 21C13 6 21-4.6 32-4.6S51 6 50 21Z" />
    <Both>
      <path fill={TWEED.light} d="M13.8 20C11.6 9.6 17.4-1.4 31.4-6 29 2.4 23 8.6 22.4 20Z" />
      <path fill={TWEED.fold} opacity=".5" d="M31.4-6C29 2.4 23 8.6 22.4 20H20.9C21.5 8 27.4 1.8 29.6-5.3Z" />
      <path fill={TWEED.fold} d="M32-6.4C27.6-12.6 21.6-10.6 22.8-6.8 23.8-3.8 28.8-4.4 32-6.4Z" />
    </Both>
    <path
      fill="none"
      stroke={TWEED.fold}
      strokeWidth=".7"
      opacity=".55"
      d="M15.4 9.6C24 5.8 40 5.8 48.6 9.6M14 15C24 11.2 40 11.2 50 15M32-4V16M26 0C25 6 25 11 25.4 16M38 0C39 6 39 11 38.6 16"
    />
    <circle cx="32" cy="-6.2" r="1.9" fill={TWEED.light} />
    <path fill={TWEED.fold} d="M14.6 21.4C21 15.4 43 15.4 49.4 21.4 51.8 24.4 50.2 27.2 47.4 26.4 39 22.6 25 22.6 16.6 26.4 13.8 27.2 12.2 24.4 14.6 21.4Z" />
    <path fill={TWEED.base} d="M14.6 20C21 14 43 14 49.4 20 51.4 22.4 50.6 24.6 48.6 24.4 39.6 20.4 24.4 20.4 15.4 24.4 13.4 24.6 12.6 22.4 14.6 20Z" />
    <g transform="rotate(-45 41.4 37.4)">
      <path fill={YELLOW.base} d="M39.2 47.6H43.6V52H39.2Z" />
      <rect x="38.6" y="51.4" width="5.6" height="17" rx="2.6" fill={INK} />
    </g>
    <circle cx="41.4" cy="37.4" r="10.4" fill="#dc9468" stroke={INK} strokeWidth="2.3" />
    <ellipse cx="40.9" cy="37.6" rx="5.4" ry="6" fill={INK} />
    <circle cx="42.6" cy="35.6" r="1.9" fill="#fff" className="glint" />
    <path fill="#fff" opacity=".7" d="M34.6 33.6C36 30.8 38.6 29.4 41.6 29.4 38.8 30.6 36.6 32 35.6 34.4Z" />
  </>
)

/** A mortarboard and its tassel. */
const Advisor = () => (
  <>
    <Face brow={-6} />
    <path fill={BLACK.base} d="M15.6 22C15 10 21 5 32 5S49 10 48.4 22C40 17.4 24 17.4 15.6 22Z" />
    <path fill={BLACK.fold} d="M32 11 62 .8V3L32 13.4 2 3V.8Z" />
    <path fill={BLACK.base} d="M32-10 62 .8 32 11.4 2 .8Z" />
    <path fill={BLACK.light} d="M32-10 2 .8 7 2.6 36.4-8.4Z" />
    <path fill="none" stroke={YELLOW.base} strokeWidth="1.3" strokeLinecap="round" d="M32 .6C40 1.6 50 3 55 5.4 56.2 9 56 13 55.8 17" />
    <ellipse cx="32" cy=".5" rx="2.4" ry="1.4" fill={YELLOW.base} />
    <path fill={YELLOW.base} d="M54 16H57.8L59.4 27Q55.8 28.6 52.2 27Z" />
    <path fill={YELLOW.fold} d="M57.8 16 59.4 27Q58 27.7 56.6 27.8V16Z" />
    <rect x="53.6" y="15.4" width="4.6" height="2.6" rx="1.2" fill={YELLOW.fold} />
  </>
)

/** A felt hat with a press card in its band. */
const Reporter = () => (
  <>
    <Face />
    <g transform="rotate(-7 32 14)">
      <path fill={FELT.base} d="M16.6 17C16.6 6 18.6-6.4 25.4-8 28.6-8.7 30-5.8 32-5.8S35.4-8.7 38.6-8C45.4-6.4 47.4 6 47.4 17Z" />
      <path fill={FELT.light} d="M19.2 11C19.2 4 21-4 25.4-6 23.8 0 23.2 5.6 23.4 11Z" />
      <path fill={FELT.fold} d="M32-5.8C30-2 30.2 2.4 32 6.4 33.8 2.4 34-2 32-5.8Z" />
      <path fill={FELT.fold} d="M38.6-8C45.4-6.4 47.4 6 47.4 17H43.6C43.8 7 43-2 38.6-8Z" />
      <path fill={INK} d="M16.6 10.4C24.6 7.4 39.4 7.4 47.4 10.4L47.6 17.6H16.4Z" />
      <g transform="rotate(14 42 7)">
        <rect x="35.6" y="1" width="14" height="9.4" rx=".9" fill="#fffdf8" />
        <path fill="#b0571b" d="M35.6 3.1V1.9A.9.9 0 0 1 36.5 1H48.7A.9.9 0 0 1 49.6 1.9V3.1Z" />
        <text x="42.6" y="8.1" textAnchor="middle" fontSize="4.1" fill={INK}>
          PRESS
        </text>
      </g>
      <path fill={FELT.fold} d="M4.6 19.4C13.6 13.6 50.4 13.6 59.4 19.4 62 21.4 60.6 24.6 57.8 24.2 46.6 20.2 17.4 20.2 6.2 24.2 3.4 24.6 2 21.4 4.6 19.4Z" />
      <path fill={FELT.base} d="M4.6 18C13.6 12.2 50.4 12.2 59.4 18 61.4 19.6 60.8 22 58.8 22 47 17.8 17 17.8 5.2 22 3.2 22 2.6 19.6 4.6 18Z" />
    </g>
  </>
)

/** A bookkeeper's green visor and round glasses. */
const Analyst = () => (
  <>
    <Face />
    <path fill={GREEN.fold} d="M10.8 22.6C18 13.8 46 13.8 53.2 22.6L52 26C44.6 18.4 19.4 18.4 12 26Z" />
    <path fill={GREEN.base} d="M12 24.2C19.4 16.6 44.6 16.6 52 24.2 55.6 28.6 53.4 32 49.4 30.6 41 26.4 23 26.4 14.6 30.6 10.6 32 8.4 28.6 12 24.2Z" />
    <path fill={GREEN.light} d="M15.4 24.4C21 20 31 18.6 38 19.4 29.6 19.8 22 22 17 26.6 15.4 28 14 26 15.4 24.4Z" />
    <Both>
      <circle cx="23.3" cy="37.2" r="7.1" fill="#fff" fillOpacity=".16" stroke={YELLOW.base} strokeWidth="1.5" />
      <path fill="none" stroke={YELLOW.base} strokeWidth="1.5" d="M16.3 36 8.4 34" />
    </Both>
    <path fill="none" stroke={YELLOW.base} strokeWidth="1.5" d="M30 35.6Q32 34 34 35.6" />
  </>
)

const FACES: Readonly<Record<string, () => ReactNode>> = { Builder, Scout, Investigator, Advisor, Reporter, Analyst }

export function AgentFaces() {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = box.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const look = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const to = (at: number, mid: number, far: number) => Math.max(-1, Math.min(1, (at - mid) / far)).toFixed(2)
      el.style.setProperty('--gaze-x', to(e.clientX, r.left + r.width / 2, window.innerWidth / 2))
      el.style.setProperty('--gaze-y', to(e.clientY, r.top + r.height / 2, window.innerHeight / 2))
    }
    window.addEventListener('pointermove', look, { passive: true })
    return () => window.removeEventListener('pointermove', look)
  }, [])
  return (
    <div className="vl-faces" ref={box}>
      {AGENTS.columns.flatMap((c) => c.pages).map(({ label, href }) => {
        const Panda = FACES[label]
        return (
          <a href={href} key={href}>
            <svg viewBox="-12 -14 88 83" aria-hidden focusable="false">
              <Panda />
            </svg>
            <span>{label}</span>
          </a>
        )
      })}
    </div>
  )
}
