import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SplitBand, SubHero, To, Trademark } from '@/components/sub/Sections'
import { Finding } from '@/components/sub/Finding'
import { Caps, Questions } from '@/components/sub/TwoStories'
import { DaysToInvoice } from '@/components/sub/Charts'
import { breakById } from '@/data/eighth-house'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'Why some NetSuite orders never get billed — Darpan'
const DESCRIPTION =
  'Most NetSuite orders reach their invoice without help. Darpan shows you which ones stopped, at which step, and when it’s time to worry.'

export const Route = createFileRoute('/netsuite/orders')({
  component: OrdersPage,
  head: () => pageHead('/netsuite/orders', TITLE, DESCRIPTION),
})

const PLACES = [
  { n: 2541, k: 'Invoiced', p: 'all the way there', tone: 'done' },
  { n: 138, k: 'On the way', p: 'still in time' },
  { n: 9, k: 'Stopped at fulfillment', p: 'for the warehouse', tone: 'open' },
  { n: 5, k: 'Stopped at billing', p: 'for finance', tone: 'open' },
  { n: 2, k: 'Set aside by your rule', p: 'test orders' },
] as const

function Places() {
  return (
    <div className="vl-places" role="img" aria-label="2,695 sales orders in November: 2,541 invoiced, 138 on the way and still in time, 9 stopped at fulfillment, 5 stopped at billing, 2 test orders set aside by your rule.">
      <div className="vl-places-head">
        <span>Sales Orders · November</span>
        <span>2,695 in all</span>
      </div>
      {PLACES.map((x) => (
        <div className={`vl-places-row${'tone' in x ? ` is-${x.tone}` : ''}`} key={x.k}>
          <span className="k">{x.k}</span>
          <span className="p">{x.p}</span>
          <span className="n">{x.n.toLocaleString('en-US')}</span>
        </div>
      ))}
    </div>
  )
}

const MOMENTS = [
  { k: 'After a big weekend', p: 'More orders shipped than usual. See whether billing kept up with them.' },
  { k: 'After you change a step', p: 'You moved to a new warehouse or changed how billing runs. See if orders now stop somewhere they didn’t before.' },
  { k: 'When the account is new to you', p: 'You took over a NetSuite someone else set up. See the steps its orders really take.' },
] as const

const QUESTIONS = [
  {
    q: 'What if an order never reached NetSuite?',
    a: 'Then it isn’t here, because this follows the orders NetSuite has. To find the missing ones, compare NetSuite with Shopify.',
    links: [['compare NetSuite with Shopify', '/product/run']],
  },
  {
    q: 'What about orders we never bill?',
    a: 'Leave them out with a rule, such as all test orders. A step can have exceptions too, because a store pickup doesn’t need to be shipped.',
  },
  {
    q: 'What does Darpan call this?',
    a: 'It’s a Lifecycle run. You start it for the days you want, and it shows where each order stopped.',
  },
] as const

function OrdersPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/netsuite/orders"
        title="Find the orders that won’t get billed on their own."
        lede="Most orders reach their invoice without any help. A few stop on the way, and they look just like the ones still moving. Darpan tells them apart."
        facts={[
          { k: 'Which orders', p: 'have stopped' },
          { k: 'Which step', p: 'they stopped at' },
          { k: 'Which day', p: 'to start worrying' },
        ]}
      >
        <Places />
      </SubHero>

      <SplitBand
        id="why"
        title="Why would an order just stop?"
        lede={[
          'Here’s one from Eighth House. The box left the warehouse on Sunday morning, so it’s already on its way to the customer.',
          'NetSuite’s stock count is wrong, so it thinks both items are out of stock. It won’t ship the order, so it never bills it, and it will wait like that until someone looks.',
        ]}
        flip
        visual={<Finding item={breakById('8H-24314')} />}
      />

      <SplitBand
        id="late"
        title="When should you start to worry?"
        lede={[
          'Not on day two, if your orders usually take three. Darpan looks at how long yours take, and suggests the day by which nine in ten have their invoice.',
          <>
            An order that takes longer than that counts as late. If orders that are fine keep showing up as late, add a day.
          </>,
        ]}
        visual={<DaysToInvoice />}
      />

      <Band id="when" title="When is it worth a look?">
        <Caps items={MOMENTS} />
      </Band>

      <Band
        id="places"
        title="No order gets left out of the count."
        lede="Every order is in one of four groups. Add them up, and you get every order you started with."
      >
        <div className="vl-caps is-four">
          {[
            { k: 'Invoiced', p: 'The order has its invoice, or its cash sale. Nothing is left to do.' },
            { k: 'On the way', p: 'The order has no invoice yet, and it isn’t late. Darpan counts it, and waits.' },
            {
              k: 'Stopped at a step',
              p: (
                <>
                  The order is late. Darpan names the step, and <To page="/integrations/slack">tells the team</To>.
                </>
              ),
            },
            { k: 'Set aside by your rule', p: 'These could be test orders, for example. They’re counted here, with the reason.' },
          ].map((s) => (
            <div className="vl-cap" key={s.k} data-reveal>
              <div className="k">{s.k}</div>
              <p>{s.p}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band id="setup" title="Four questions to set it up.">
        <div className="vl-caps is-four">
          {[
            {
              k: 'Which account?',
              p: (
                <>
                  Pick the NetSuite account to follow. You can try it in a sandbox first, with{' '}
                  a <To page="/netsuite/access">certificate</To> of its own.
                </>
              ),
            },
            { k: 'Which records?', p: 'Start with sales orders. Returns can be followed the same way, to their refund.' },
            { k: 'Which steps?', p: 'Darpan reads how your orders moved, and lists the steps. The usual ones are already selected.' },
            { k: 'When is it late?', p: 'Start with the day Darpan suggests, and change it whenever you like.' },
          ].map((s) => (
            <div className="vl-cap" key={s.k} data-reveal>
              <div className="k">{s.k}</div>
              <p>{s.p}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band id="questions" title="What people ask about it.">
        <Questions items={QUESTIONS} />
      </Band>

      <NextPages
        pages={[
          ['/netsuite/returns', 'The same path on the way back: refunds, exchanges and store credit.'],
          ['/netsuite/connectors', 'For the orders that didn’t make it into NetSuite at all.'],
          ['/tour/sample', 'Five orders that shipped on Sunday and have no invoice yet.'],
        ]}
      />
      <PageClose
        title="Every order invoiced, or with the team that can fix it."
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <Trademark />
      <JsonLd graph={pageGraph('/netsuite/orders', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
