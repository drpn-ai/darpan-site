// The site's three charts. Rust marks what is open or late, green what is fine, a
// soft gray plain counts, and words say so too. Every chart carries its
// numbers as text for anyone who can't see it, and shows a value on hover.
import { useState } from 'react'

const W = 520
const H = 300

/** Oldest wait, in minutes, by the hour on a sale day. Nothing gets through from 10:14 until after noon, so the
    order that has waited 46 minutes at 11 has waited 106 at noon; by 1 pm the oldest one waiting came in at 12:32. */
export const SALE_DAY: ReadonlyArray<readonly [hour: string, minutes: number]> = [
  ['6 am', 4],
  ['7 am', 6],
  ['8 am', 9],
  ['9 am', 14],
  ['10 am', 24],
  ['11 am', 46],
  ['12 pm', 106],
  ['1 pm', 28],
  ['2 pm', 14],
  ['3 pm', 9],
  ['4 pm', 8],
  ['5 pm', 7],
  ['6 pm', 5],
]

const waitText = (m: number) => `${m} min`

/** `late` is how many orders are past the limit at the first look that finds any. */
export function PulseChart({ limit, late: count }: { limit: number; late: number }) {
  const [at, setAt] = useState<number | null>(null)
  const top = 120
  const x = (i: number) => 44 + (i * (W - 64)) / (SALE_DAY.length - 1)
  const y = (m: number) => H - 34 - (Math.min(m, top) / top) * (H - 74)
  const line = SALE_DAY.map(([, m], i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(m).toFixed(1)}`).join(' ')
  const area = `${line} L${x(SALE_DAY.length - 1)} ${H - 34} L${x(0)} ${H - 34} Z`
  const limitY = y(limit)
  const id = `late-${limit}`
  const from = SALE_DAY.findIndex(([, m]) => m > limit)
  const until = SALE_DAY.findIndex(([, m], i) => i > from && m <= limit)
  const hover = at === null ? null : SALE_DAY[at]
  const peak = SALE_DAY.reduce((a, b) => (b[1] > a[1] ? b : a))
  const peakAt = SALE_DAY.indexOf(peak)

  return (
    <figure className="vl-chart">
      <figcaption>
        <span>Longest wait on Cyber Monday, by the hour</span>
        <span className="vl-chart-read">
          {hover ? `${hover[0]}: ${waitText(hover[1])}` : `Your limit: ${waitText(limit)}`}
        </span>
      </figcaption>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`The longest wait passes your limit of ${waitText(limit)} at ${SALE_DAY[from][0]}, when ${count} orders are late. It peaks at ${waitText(peak[1])} at ${peak[0]}, and is back under the limit at ${SALE_DAY[until][0]}.`}
        onPointerLeave={() => setAt(null)}
        onPointerMove={(e) => {
          const box = e.currentTarget.getBoundingClientRect()
          const px = ((e.clientX - box.left) / box.width) * W
          const i = Math.round(((px - 44) / (W - 64)) * (SALE_DAY.length - 1))
          setAt(Math.max(0, Math.min(SALE_DAY.length - 1, i)))
        }}
      >
        <defs>
          <clipPath id={id}>
            <rect x="0" y="0" width={W} height={limitY} />
          </clipPath>
        </defs>
        {[0, 30, 60, 90, 120].map((m) => (
          <g key={m}>
            <line className="grid" x1="44" x2={W - 20} y1={y(m)} y2={y(m)} />
            <text x="36" y={y(m) + 4} textAnchor="end">
              {m}
            </text>
          </g>
        ))}
        {SALE_DAY.map(([hour], i) =>
          i % 3 === 0 ? (
            <text key={hour} x={x(i)} y={H - 12} textAnchor="middle">
              {hour}
            </text>
          ) : null,
        )}
        <path className="area" d={area} />
        <path className="area is-late" d={area} clipPath={`url(#${id})`} />
        <line className="limit" x1="44" x2={W - 20} y1={limitY} y2={limitY} />
        <path className="line" d={line} />
        <path className="line is-late" d={line} clipPath={`url(#${id})`} />
        <text className="say" x={x(peakAt) + 12} y={y(peak[1]) + 2}>
          {waitText(peak[1])}
        </text>
        <circle className="dot is-late" cx={x(peakAt)} cy={y(peak[1])} r="4.5" />
        {from === peakAt ? null : (
          <text className="say" x={x(from) - 12} y={y(SALE_DAY[from][1]) + 2} textAnchor="end">
            {count} late
          </text>
        )}
        <circle className="dot is-late" cx={x(from)} cy={y(SALE_DAY[from][1])} r="4.5" />
        <text className="say is-clear" x={x(until) + 6} y={limitY - 9}>
          all through
        </text>
        <circle className="dot is-clear" cx={x(until)} cy={y(SALE_DAY[until][1])} r="4.5" />
        {at !== null && hover ? (
          <g>
            <line className="hair" x1={x(at)} x2={x(at)} y1="16" y2={H - 34} />
            <circle className="dot" cx={x(at)} cy={y(hover[1])} r="4.5" />
          </g>
        ) : null}
      </svg>
      <span className="vl-chart-axis">Minutes. The dashed line is the limit you set.</span>
    </figure>
  )
}

/** Share of orders invoiced on each day after the sale, in percent. */
const DAYS: readonly number[] = [18, 41, 23, 9, 4, 3, 1, 1]

export function DaysToInvoice() {
  const [at, setAt] = useState<number | null>(null)
  const top = 45
  const base = H - 46
  const slot = (W - 56) / DAYS.length
  const y = (v: number) => base - (v / top) * (base - 44)
  const cut = 48 + slot * 4
  return (
    <figure className="vl-chart">
      <figcaption>
        <span>Days from the order to its invoice</span>
        <span className="vl-chart-read">
          {at === null
            ? '9 in 10 by day 3'
            : `Day ${at === 7 ? '7 or later' : at}: ${DAYS[at]} of every 100 orders`}
        </span>
      </figcaption>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Of every 100 orders, 18 are invoiced the same day, 41 on day 1, 23 on day 2 and 9 on day 3. That is 91 by day 3, so an order counts as late from day 4."
        onPointerLeave={() => setAt(null)}
      >
        <line className="grid" x1="36" x2={W - 12} y1={base} y2={base} />
        {DAYS.map((v, i) => {
          const cx = 48 + slot * i + slot / 2 - 4
          const h = base - y(v)
          return (
            <g key={i} onPointerEnter={() => setAt(i)}>
              <rect x={48 + slot * i - 4} y="30" width={slot} height={base - 30} fill="transparent" />
              <path
                className={`bar${i > 3 ? ' is-late' : ''}`}
                d={`M${cx - 12} ${base} v${-(h - 4)} q0 -4 4 -4 h16 q4 0 4 4 v${h - 4} z`}
              />
              <text x={cx} y={base + 20} textAnchor="middle">
                {i === 7 ? '7+' : i}
              </text>
              <text className="say" x={cx} y={y(v) - 8} textAnchor="middle">
                {v}
              </text>
            </g>
          )
        })}
        <line className="limit" x1={cut - 4} x2={cut - 4} y1="30" y2={base} />
        <text className="say" x={cut + 6} y="42">
          Late from here
        </text>
      </svg>
      <span className="vl-chart-axis">Out of every 100 orders, by day.</span>
    </figure>
  )
}

/** Open breaks each morning for thirty days after a go-live. */
const THIRTY: readonly number[] = [
  6, 14, 19, 17, 16, 12, 13, 9, 8, 8, 6, 5, 7, 4, 4, 3, 3, 2, 4, 2, 2, 1, 1, 0, 1, 0, 0, 0, 0, 0,
]

export function ThirtyDays() {
  const [at, setAt] = useState<number | null>(null)
  return (
    <figure className="vl-chart is-month" data-reveal>
      <figcaption>
        <span>Open breaks in an example month</span>
        <span className="vl-chart-read">
          {at === null ? 'Day 24: the first clear morning' : `Day ${at + 1}: ${THIRTY[at]} open`}
        </span>
      </figcaption>
      <Month w={1040} every={5} onDay={setAt} />
      <Month w={520} every={10} narrow onDay={setAt} />
    </figure>
  )
}

function Month({
  w,
  every,
  narrow = false,
  onDay,
}: {
  w: number
  every: number
  narrow?: boolean
  onDay: (day: number | null) => void
}) {
  const base = 196
  const slot = (w - 20) / THIRTY.length
  const bar = slot * 0.6
  const r = Math.min(4, bar / 3)
  const y = (v: number) => base - (v / 20) * 150
  return (
    <svg
      className={narrow ? 'is-narrow' : 'is-broad'}
      viewBox={`0 0 ${w} 236`}
      role="img"
      aria-label="Open breaks rise from 6 on day 1 to 19 on day 3, fall to 8 by day 9 and 3 by day 16, reach zero on day 24 and stay there from day 26."
      onPointerLeave={() => onDay(null)}
    >
      <line className="grid" x1="0" x2={w} y1={base} y2={base} />
      {THIRTY.map((v, i) => {
        const cx = 10 + slot * i + slot / 2
        const h = base - y(v)
        return (
          <g key={i} onPointerEnter={() => onDay(i)}>
            <rect x={10 + slot * i} y="10" width={slot} height={base - 10} fill="transparent" />
            {v === 0 ? (
              <circle className="clear" cx={cx} cy={base - 8} r={narrow ? 4 : 3.5} />
            ) : (
              <path
                className={`bar ${v === Math.max(...THIRTY) ? 'is-late' : 'is-open'}`}
                d={`M${cx - bar / 2} ${base} v${-(h - r)} q0 ${-r} ${r} ${-r} h${bar - 2 * r} q${r} 0 ${r} ${r} v${h - r} z`}
              />
            )}
            {(i + 1) % every === 0 || i === 0 ? (
              <text x={i === 0 ? 0 : cx} y={base + 28} textAnchor={i === 0 ? 'start' : 'middle'}>
                {i === 0 ? 'Day 1' : i + 1}
              </text>
            ) : null}
            {i === 2 ? (
              <text className="say" x={cx} y={y(v) - 8} textAnchor="middle">
                19
              </text>
            ) : null}
          </g>
        )
      })}
    </svg>
  )
}
