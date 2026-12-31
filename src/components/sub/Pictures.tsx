// The pictures the product, agent and consultant pages open with. Each one is
// the thing the page is about, small enough to read at a glance; the ones with
// buttons can be used.
import { useState } from 'react'
import { PulseChart } from '@/components/sub/Charts'
import { Film, useFilm } from '@/components/sub/Film'
import { keep } from '@/components/sub/keep'
import { CAUSES, amountOf, breakById } from '@/data/eighth-house'

/** A chat message from Darpan, as it lands. */
export function ChatCard({
  room,
  messages,
}: {
  room: string
  messages: readonly {
    who?: string
    at: string
    /** The small grey line above the text: brand, audit and dates. */
    above?: string
    /** What an audit's message starts with: "13 open · 13 new". */
    count?: string
    head: string
    lines?: readonly string[]
    /** The words of the message's own link. */
    open?: string
    good?: boolean
  }[]
}) {
  return (
    <div className="vl-room">
      <div className="vl-room-head">{room}</div>
      {messages.map((m) => (
        <div className="vl-room-msg" key={m.head}>
          <span className={`vl-room-face${m.good ? ' is-good' : ''}`} aria-hidden>
            D
          </span>
          <div>
            <span className="vl-room-who">
              {m.who ?? 'Darpan'} · {m.at}
            </span>
            {m.above ? <span className="vl-room-above">{keep(m.above)}</span> : null}
            {m.count ? <span className="vl-room-count">{m.count}</span> : null}
            <span className="vl-room-text">{m.head}</span>
            {m.lines?.map((l) => (
              <span className="vl-room-line" key={l}>
                {keep(l)}
              </span>
            ))}
            {m.open ? <span className="vl-room-link">{m.open}</span> : null}
          </div>
        </div>
      ))}
    </div>
  )
}

/** The thirteen breaks, by cause. */
export function CauseList() {
  return (
    <div className="vl-tally">
      <div className="vl-tally-head">
        <span>Audit · Monday, 6:00 am</span>
        <span>13 open</span>
      </div>
      <ul>
        {CAUSES.map((c) => (
          <li key={c.cause}>
            <span className="n">{c.count}</span>
            <span className="c">{c.cause}</span>
            <span className="o">{c.owner}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

const SYSTEMS = ['Shopify', 'HotWax', 'NetSuite'] as const
type System = (typeof SYSTEMS)[number]

// What a first run finds between each two systems, on the invented day. It
// matters which way round you ask: everything downstream did start in Shopify.
const BETWEEN: Record<string, { missing: string; read: string; rows: readonly (readonly [id: string, name: string])[] }> = {
  'Shopify>HotWax': {
    missing: '1 online order and 1 store sale',
    read: 'Shopify has 195 orders. HotWax has 193.',
    rows: [
      ['8H-24624', 'Order 8H-24624'],
      ['8H-24726', 'Store sale 8H-24726'],
    ],
  },
  'HotWax>NetSuite': {
    missing: '5 shipped orders with no invoice',
    read: 'HotWax shipped 134. NetSuite has billed 129.',
    rows: ['8H-24431', '8H-24454', '8H-24590', '8H-24079', '8H-24314'].map((id) => [id, `Order ${id}`] as const),
  },
  'Shopify>NetSuite': {
    missing: '2 orders, 1 refund and 2 exchanges',
    read: 'Shopify has 195 orders and 7 refunds or exchanges. NetSuite has 193 and\u00a04.',
    rows: [
      ['8H-24624', 'Order 8H-24624'],
      ['8H-24726', 'Store sale 8H-24726'],
      ['RF-5034', 'Refund on 8H-22988'],
      ['EX-3305', 'Exchange on 8H-23237'],
      ['EX-3306', 'Exchange on 8H-23019'],
    ],
  },
  'HotWax>Shopify': { missing: 'Nothing missing', read: 'HotWax has 193 orders, and Shopify has them all.', rows: [] },
  'NetSuite>HotWax': { missing: 'Nothing missing', read: 'NetSuite has billed 129, and HotWax shipped them all.', rows: [] },
  'NetSuite>Shopify': {
    missing: 'Nothing missing',
    read: 'NetSuite has 193 orders and 4 refunds or exchanges. Shopify has them all.',
    rows: [],
  },
}

/** Pick two systems, see what is missing between them. */
export function PickTwo() {
  const [from, setFrom] = useState<System>('Shopify')
  const [to, setTo] = useState<System>('NetSuite')
  const pair = BETWEEN[`${from}>${to}`]

  const choose = (side: 'from' | 'to', system: System) => {
    const other = side === 'from' ? to : from
    const swap = SYSTEMS.find((s) => s !== system) as System
    if (side === 'from') {
      setFrom(system)
      if (other === system) setTo(swap)
    } else {
      setTo(system)
      if (other === system) setFrom(swap)
    }
  }

  return (
    <div className="vl-pick">
      {(['from', 'to'] as const).map((side) => (
        <div className="vl-pick-row" key={side}>
          <span className="vl-pick-k">{side === 'from' ? 'What’s in' : 'and missing from'}</span>
          <span className="vl-pick-opts" role="group" aria-label={side === 'from' ? 'First system' : 'Second system'}>
            {SYSTEMS.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={(side === 'from' ? from : to) === s}
                onClick={() => choose(side, s)}
              >
                {s}
              </button>
            ))}
          </span>
        </div>
      ))}
      <div className="vl-pick-out" aria-live="polite">
        <span className={`n${pair.rows.length ? '' : ' is-clear'}`}>{pair.rows.length}</span>
        <span>
          <span className="t">{pair.missing}</span>
          <span className="m">{pair.read}</span>
        </span>
      </div>
      <ul className="vl-pick-rows">
        {pair.rows.map(([id, name]) => (
          <li key={id}>
            <span>{keep(name)}</span>
            <span>{amountOf(breakById(id))}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Pulse looks every hour, so you hear at the first look past the limit and again
// at the first look back under it.
// About 21 orders an hour come in, so `n` is how many of those had waited past the limit at that hour.
const LIMITS = [
  { m: 15, label: '15 min', at: '10:00 am', n: 3, back: '2:00 pm' },
  { m: 30, label: '30 min', at: '11:00 am', n: 6, back: '1:00 pm' },
  { m: 60, label: '1 hour', at: '12:00 pm', n: 16, back: '1:00 pm' },
] as const

/** Choose how long an order may wait; the line, the time and the message follow. */
export function LimitDemo() {
  const [pick, setPick] = useState(1)
  const a = LIMITS[pick]
  return (
    <div className="vl-allow">
      <div className="vl-allow-pick" role="group" aria-label="How long an order may wait">
        <span>An order may wait</span>
        {LIMITS.map((x, i) => (
          <button key={x.m} type="button" aria-pressed={i === pick} onClick={() => setPick(i)}>
            {x.label}
          </button>
        ))}
      </div>
      <PulseChart limit={a.m} late={a.n} />
      <p className="vl-allow-say" aria-live="polite">
        {a.at}: {a.n} orders have waited longer than {a.label.replace('min', 'minutes')}. {a.back}: all of them are through.
      </p>
    </div>
  )
}

/** The agent's draft of a rule, with the buttons that decide it. */
export function DraftCard() {
  const [state, setState] = useState<'draft' | 'approved' | 'rejected'>('draft')
  return (
    <div className="vl-draftcard">
      <p className="vl-draftcard-you">
        <span>You</span>
        If we shipped it, it should be billed in NetSuite. Finance looks after that.
      </p>
      <span className="vl-once-arrow" />
      <div className="vl-draftcard-box">
        <div className="vl-draftcard-top">
          <span>New check</span>
          <span className={state === 'approved' ? 'is-on' : undefined}>
            {state === 'draft' ? 'Draft' : state === 'approved' ? 'On' : 'Rejected'}
          </span>
        </div>
        <dl>
          <div>
            <dt>Before the change</dt>
            <dd>No check for this yet</dd>
          </div>
          <div>
            <dt>After the change</dt>
            <dd>Every order we ship is billed in NetSuite.</dd>
          </div>
          <div>
            <dt>Compares</dt>
            <dd>HotWax and NetSuite, every morning</dd>
          </div>
          <div>
            <dt>For</dt>
            <dd>finance</dd>
          </div>
        </dl>
        <div className="vl-draftcard-act" aria-live="polite">
          {state === 'draft' ? (
            <>
              <button type="button" className="is-yes" onClick={() => setState('approved')}>
                Approve
              </button>
              <button type="button" onClick={() => setState('rejected')}>
                Reject
              </button>
            </>
          ) : (
            <>
              <button type="button" onClick={() => setState('draft')}>
                {state === 'approved' ? 'Undo' : 'Bring it back'}
              </button>
              <span>{state === 'approved' ? 'First results tomorrow, 6:00 am.' : 'Nothing changed.'}</span>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/** A break no rule could explain, the cause the agent proposes, and your answer. */
export function CauseCard() {
  const [answer, setAnswer] = useState<'yes' | 'no' | null>(null)
  return (
    <div className="vl-draftcard">
      <div className="vl-draftcard-box">
        <div className="vl-draftcard-top">
          <span>Order 8H-24314 shipped, no invoice</span>
          <span className={answer === 'yes' ? 'is-on' : undefined}>{answer === 'yes' ? 'Explained' : 'Unexplained'}</span>
        </div>
        <dl>
          <div>
            <dt>What Investigator read</dt>
            <dd>{keep('HotWax shipped it on Sunday at 10:33 am.')}</dd>
            <dd>NetSuite says both items are out of stock.</dd>
            <dd>Everything else lines up: same items, same $226.00.</dd>
          </div>
          <div>
            <dt>The cause it proposes</dt>
            <dd>Stock count wrong in NetSuite</dd>
          </div>
          <div>
            <dt>If you say yes</dt>
            <dd>This cause explains every break like it, today and from now on.</dd>
          </div>
        </dl>
        <div className="vl-draftcard-act" aria-live="polite">
          {answer === null ? (
            <>
              <button type="button" className="is-yes" onClick={() => setAnswer('yes')}>
                Yes, that’s why
              </button>
              <button type="button" onClick={() => setAnswer('no')}>
                No
              </button>
            </>
          ) : (
            <>
              <button type="button" onClick={() => setAnswer(null)}>
                Undo
              </button>
              <span>
                {answer === 'yes'
                  ? 'Saved. Darpan will know this cause the next time.'
                  : 'The break stays unexplained until you tell Investigator why.'}
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/** A question in plain words and the rows that answer it. */
export function QuestionCard() {
  return (
    <div className="vl-ask">
      <p className="vl-ask-q">
        <span className="vl-ask-when">Friday, December 4</span>
        Which orders shipped in the past week and still have no invoice?
      </p>
      <table>
        <caption>2 orders · $280.95</caption>
        <thead>
          <tr>
            <th scope="col">Order</th>
            <th scope="col">Shipped</th>
            <th scope="col">In NetSuite</th>
            <th scope="col">Total</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>8H-24079</td>
            <td>Nov 29</td>
            <td>Pending Billing</td>
            <td>$54.95</td>
          </tr>
          <tr>
            <td>8H-24314</td>
            <td>Nov 29</td>
            <td>Pending Fulfillment</td>
            <td>$226.00</td>
          </tr>
        </tbody>
      </table>
      <div className="vl-ask-foot">
        <span>Email this every Friday, 8:00 am</span>
        <span>finance</span>
      </div>
    </div>
  )
}

/** Shopify and NetSuite counts, what was left out and what is still open. */
export function FourNumbers() {
  const items = [
    { n: '148', k: 'in Shopify' },
    { n: '147', k: 'in NetSuite' },
    { n: '1', k: 'left out', p: 'canceled before it was paid' },
    { n: '0', k: 'still open', p: 'every order has an answer', clear: true },
  ]
  return (
    <div className="vl-nums">
      <div className="vl-nums-head">
        <span>Yesterday’s orders</span>
        <span>Day 24 since go-live</span>
      </div>
      <dl>
        {items.map((i) => (
          <div key={i.k} className={i.clear ? 'is-clear' : undefined}>
            <dt>{i.k}</dt>
            <dd>{i.n}</dd>
            {i.p ? <dd className="p">{i.p}</dd> : null}
          </div>
        ))}
      </dl>
    </div>
  )
}

/** A line of text to copy into an assistant. */
export function Prompt({ n, title, text }: { n: number; title: string; text: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    void navigator.clipboard?.writeText(text).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    })
  }
  return (
    <li className="vl-prompt" data-reveal>
      <span className="vl-prompt-n">{n}</span>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <button type="button" onClick={copy}>
        {copied ? 'Copied' : 'Copy'}
      </button>
    </li>
  )
}

/** A recording of the real product, with a line under it. */
export function Recording({
  caption,
  ...rest
}: {
  name: string
  seconds: number
  label: string
  caption: string
}) {
  const film = useFilm()
  return (
    <figure className="vl-demo" data-reveal>
      <Film film={film} {...rest} />
      <figcaption className="vl-demo-fine">{caption}</figcaption>
    </figure>
  )
}
