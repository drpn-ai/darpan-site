// One day, or one job, told twice: two cards of equal height, side by side.
import type { ReactNode } from 'react'
import { Linked } from '@/components/sub/Sections'

type Story = {
  k: string
  rows: readonly (readonly [when: string, what: string])[]
  end: string
  /** The better way: its last line is green. */
  good?: boolean
}

export function TwoStories({ stories }: { stories: readonly [Story, Story] }) {
  return (
    <div className="vl-sides">
      {stories.map((d) => (
        <div className={`vl-jobs is-story${d.good ? ' is-good' : ''}`} key={d.k} data-reveal>
          <h3 className="vl-jobs-head">{d.k}</h3>
          {d.rows.map(([when, what]) => (
            <span className="vl-jobs-row" key={when}>
              <span>{when}</span>
              <span>{what}</span>
            </span>
          ))}
          <span className="vl-jobs-say">{d.end}</span>
        </div>
      ))}
    </div>
  )
}

/** Short cards: a green name and a sentence that makes sense without it. */
export function Caps({ items, four = false }: { items: readonly { k: string; p: ReactNode }[]; four?: boolean }) {
  return (
    <div className={`vl-caps${four ? ' is-four' : ''}`}>
      {items.map((x) => (
        <div className="vl-cap" key={x.k} data-reveal>
          <div className="k">{x.k}</div>
          <p>{x.p}</p>
        </div>
      ))}
    </div>
  )
}

/** Questions and short answers, with links inside the answers. */
export function Questions({
  items,
}: {
  items: readonly { q: string; a: string; links?: readonly (readonly [words: string, page: string])[] }[]
}) {
  return (
    <dl className="vl-faq" data-reveal>
      {items.map((f) => (
        <div key={f.q}>
          <dt>{f.q}</dt>
          <dd>
            <Linked text={f.a} links={f.links} />
          </dd>
        </div>
      ))}
    </dl>
  )
}
