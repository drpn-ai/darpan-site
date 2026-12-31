import type { CSSProperties } from 'react'
import { BreakList } from '@/components/BreakList'
import { MarkUnderline } from '@/components/home/MarkUnderline'
import { WALKTHROUGH_HREF } from '@/data/site'

const rise = (i: number) => ({ '--i': i }) as CSSProperties

export function Hero() {
  return (
    <section className="vl-hero" aria-labelledby="vl-hero-heading">
      <div>
        <span className="vl-kicker vl-rise" style={rise(0)}>
          For teams running Shopify and NetSuite
        </span>
        <h1 id="vl-hero-heading" className="vl-rise" style={rise(1)}>
          Every sync says it worked. Darpan{' '}
          <span className="mk">
            checks
            <MarkUnderline />
          </span>{' '}
          that it did.
        </h1>
        <p className="vl-hero-lede vl-rise" style={rise(2)}>
          Daily order reconciliation for ops teams. Every morning Darpan
          reads yesterday&rsquo;s orders, returns and refunds in Shopify, your
          order system and NetSuite. It lists each one that didn&rsquo;t make
          it, with the team that fixes it.
        </p>
        <div className="vl-hero-cta vl-rise" style={rise(3)}>
          <a className="vl-cta" href={WALKTHROUGH_HREF}>
            Talk to us <span className="arr">&rarr;</span>
          </a>
          <a className="vl-textlink" href="/tour/sample">
            Open a sample morning <span aria-hidden>&rarr;</span>
          </a>
        </div>
      </div>

      <div className="vl-rise" style={rise(3)}>
        <BreakList
          title="Tuesday, 6:00 am"
          summary="4 open · 9 closed"
          label="Tuesday’s list. Order 8H-24624 isn’t in NetSuite: its payment is still pending in Shopify, for ops, open 2 days. The exchange on 8H-23019 isn’t in NetSuite: the original order isn’t marked shipped, for ops, open 2 days. Order 8H-24431 now has its invoice, and is closed."
          items={[
            {
              text: 'Order 8H-24624 isn’t in NetSuite',
              meta: 'payment still pending in Shopify · for ops',
              state: 'open',
              badge: 'open 2 days',
            },
            {
              text: 'Exchange on 8H-23019 isn’t in NetSuite',
              meta: 'original order not marked shipped · for ops',
              state: 'open',
              badge: 'open 2 days',
            },
            {
              text: 'Order 8H-24431 now has its invoice',
              meta: 'seen fixed by this morning’s check',
              state: 'closed',
              badge: 'closed',
            },
          ]}
        />
      </div>
    </section>
  )
}

const DOORS = [
  { href: '/netsuite', k: 'We use NetSuite', h: 'See what didn’t arrive.', p: 'Yesterday’s orders, returns and refunds, checked against your books.' },
  { href: '/product/pulse', k: 'We have a big sale coming', h: 'Find out the same day.', p: 'Pulse tells your team when orders stop moving, in time to ship them.' },
  { href: '/agents', k: 'Show me the agents', h: 'Tell Darpan your rule.', p: 'One agent writes the check, another suggests the cause. You approve both.' },
] as const

/** Three ways in, for three different needs. */
export function Doors() {
  return (
    <section className="vl-band vl-home-doors" aria-labelledby="vl-doors-heading">
      <div className="vl-wrap">
        <h2 className="vl-ww-h is-first" id="vl-doors-heading">
          Start where you are
        </h2>
        <div className="vl-doors is-three">
          {DOORS.map((d) => (
            <a className="vl-door" href={d.href} key={d.href} data-reveal>
              <span className="k">{d.k}</span>
              <h3>{d.h}</h3>
              <p>{d.p}</p>
              <span className="go" aria-hidden>
                &rarr;
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
