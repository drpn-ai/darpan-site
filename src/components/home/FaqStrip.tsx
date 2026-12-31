import { Linked } from '@/components/sub/Sections'

// Buyer objections, answered in one or two sentences each. The same list feeds the
// homepage FAQPage JSON-LD (routes/index.tsx), so page and structured data can't
// drift.
type Question = {
  q: string
  a: string
  /** Words of the answer that lead to the page that says more. */
  links?: readonly (readonly [string, string])[]
}

export const FAQ: readonly Question[] = [
  {
    q: 'How long does setup take?',
    a: 'About a day. Connect your systems, and your first list arrives the next morning.',
    links: [['Connect your systems', '/integrations']],
  },
  {
    q: 'Who writes the checks?',
    a: 'Builder does. It’s one of Darpan’s agents, and it works from the rules you say in plain words. You approve each one.',
    links: [['one of Darpan’s agents', '/agents']],
  },
  {
    q: 'Does it change our data?',
    a: 'No. It never changes an order, a return or a refund. You fix each break at its source.',
    links: [['It never changes', '/netsuite/access']],
  },
  {
    q: 'What if a check is wrong?',
    a: 'Change the rule. It’s written in plain words.',
  },
  {
    q: 'What does it catch?',
    a: 'Orders that never reached NetSuite, store returns credited at the counter but never received back, canceled orders that still shipped or were still charged, and refunds the ERP never saw.',
    links: [
      ['Orders that never reached NetSuite', '/netsuite/connectors'],
      ['refunds the ERP never saw', '/netsuite/returns'],
    ],
  },
  {
    q: 'What if an order can’t wait a day?',
    a: 'For those orders, Darpan looks every hour, and tells you which ones are late.',
    links: [['looks every hour', '/product/pulse']],
  },
  {
    q: 'How is it different from an integration?',
    a: 'An integration moves the record and reports that the hand-off worked. Darpan checks the result the next morning, in every system, and names who fixes each break.',
    links: [['An integration moves the record', '/netsuite/connectors']],
  },
  {
    q: 'How is it different from month-end close tools?',
    a: 'Those match the books once a month for accounting. Darpan checks each order’s journey every day for the ops team, so a break is fixed at its source while its cause is fresh.',
    links: [['each order’s journey', '/product/run']],
  },
]

export function FaqStrip() {
  return (
    <section className="vl-band" aria-labelledby="vl-faq-heading">
      <div className="vl-wrap">
        <div className="vl-sec-head" data-reveal>
          <span className="vl-kicker">Questions</span>
          <h2 className="vl-h2" id="vl-faq-heading">
            What teams ask first.
          </h2>
        </div>
        <dl className="vl-faq">
          {FAQ.map((f) => (
            <div key={f.q} data-reveal>
              <dt>{f.q}</dt>
              <dd>
                <Linked text={f.a} links={f.links} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
