// One break, opened: both systems' facts, what is wrong, what to do, who does it, and when Darpan will count it as fixed. A closed one shows
// the fix in the system that was wrong, and who did what.
import type { Break, Side } from '@/data/eighth-house'
import { keep } from './keep'

function SideFacts({ system, facts }: Side) {
  return (
    <div className={`vl-find-side${facts.length ? '' : ' is-hole'}`}>
      <span className="vl-find-sys">{system}</span>
      {facts.length ? (
        <dl>
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <span className="vl-find-none">Nothing here</span>
      )}
    </div>
  )
}

export function Finding({
  item,
  status = 'new today',
  closed = false,
  as: Title = 'h3',
}: {
  item: Break
  status?: string
  closed?: boolean
  /** h2 where it stands right under the page's own headline. */
  as?: 'h2' | 'h3'
}) {
  const next: readonly (readonly [label: string, value: string])[] = closed
    ? [
        ['Fixed by', `${item.owner}, on Monday`],
        ['Closed by', 'Darpan, on Tuesday at 6:00 am'],
      ]
    : [
        ['Do this', item.fix],
        ['For', item.owner],
        ['Fixed when', item.fixedWhen],
      ]
  return (
    <div className={`vl-find${closed ? ' is-closed' : ''}`}>
      <div className="vl-find-top">
        <span className="vl-find-cause">{item.cause}</span>
        <span className={`vl-verdict ${closed ? 'ok' : 'drift'}`}>{closed ? 'closed' : status}</span>
      </div>
      <Title className="vl-find-title">{keep(item.text)}</Title>
      <div className="vl-find-sides">
        <SideFacts {...item.left} />
        <SideFacts system={item.right.system} facts={(closed && item.mended) || item.right.facts} />
      </div>
      <p className="vl-find-wrong">{keep(closed ? item.fixedWhen : item.wrong)}</p>
      <dl className="vl-find-next">
        {next.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{keep(v)}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
