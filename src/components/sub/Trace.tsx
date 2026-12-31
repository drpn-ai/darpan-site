// One record's story, stop by stop: when, where, what happened. The line stops at the last dot.
import type { ReactNode } from 'react'

export type Stop = {
  when: string
  where: ReactNode
  what: ReactNode
  state?: 'open' | 'closed'
  href?: string
  link?: string
}

export function Trace({
  stops,
  tall = false,
}: {
  stops: readonly Stop[]
  tall?: boolean
}) {
  return (
    <ol className={`vl-trace${tall ? ' is-tall' : ''}`} data-reveal>
      {stops.map((s) => (
        <li key={s.when} className={s.state ? `is-${s.state}` : undefined}>
          <span className="vl-trace-when">{s.when}</span>
          <span className="vl-trace-where">{s.where}</span>
          <span className="vl-trace-what">
            {s.what}
            {s.href ? (
              <a className="vl-trace-link" href={s.href}>
                {s.link} <span aria-hidden>&rarr;</span>
              </a>
            ) : null}
          </span>
        </li>
      ))}
    </ol>
  )
}
