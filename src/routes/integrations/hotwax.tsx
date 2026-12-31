import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SplitBand, SubHero, To, Trademark } from '@/components/sub/Sections'
import { Table } from '@/components/sub/Table'
import { Caps, Questions } from '@/components/sub/TwoStories'
import { keep } from '@/components/sub/keep'
import { faqNode, pageGraph, pageHead } from '@/data/site'

const TITLE = 'HotWax Commerce: find what got stuck on either side — Darpan'
const DESCRIPTION =
  'HotWax sits between your store and your books. Every morning, Darpan lists the orders that didn’t get in, and the shipments NetSuite never billed.'

export const Route = createFileRoute('/integrations/hotwax')({
  component: HotWaxPage,
  head: () => pageHead('/integrations/hotwax', TITLE, DESCRIPTION),
})

const FAQ = [
  {
    q: 'Doesn’t HotWax tell us this?',
    a: 'HotWax can only tell you about the orders it has. Darpan reads Shopify and NetSuite too, so it can see what HotWax never received, and what happened after it shipped.',
  },
  {
    q: 'Does it change our orders?',
    a: 'No. Darpan never changes an order. When an order has to be sent again, your team or your own workflow does it in HotWax. Once the order arrives, it leaves the list by itself.',
  },
  {
    q: 'Does it see our customers’ names?',
    a: 'Yes, the first and last name on each order, so that your list can say whose it is. It doesn’t read emails, phone numbers or addresses.',
  },
  {
    q: 'What if we use something else?',
    a: 'The same rules work with another order system. If it has an API, a database or a file export, Darpan can read it.',
  },
] as const

const SAME_ORDER = [
  ['Shopify', 'Fulfilled'],
  ['HotWax', 'Completed'],
  ['NetSuite', 'Pending Billing'],
] as const

const MOMENTS = [
  {
    k: 'You open a pop-up',
    p: 'The new register isn’t connected yet, so its first sale never reaches HotWax. The stores team hears about it the next morning.',
  },
  {
    k: 'You run a sale',
    p: 'A discount code doesn’t come across, and HotWax expects $358.00 for an order that cost $286.40. You see which orders to send again.',
  },
  {
    k: 'Billing stops early',
    p: 'The night’s billing run ends before it gets to four orders. Finance has their numbers in the morning, not at month-end.',
  },
] as const

function HotWaxPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/integrations/hotwax"
        title="Know what got stuck on either side of HotWax."
        lede="HotWax sits between your store and your books. Every morning, Darpan tells you which orders didn’t get in, and which ones shipped but were never billed."
        link={{ href: '#rules', label: 'See what it checks' }}
        facts={[
          { k: 'Both sides', p: 'checked each morning' },
          { k: '9 rules', p: 'to start from' },
          { k: 'Read-only', p: 'changes no record' },
        ]}
      >
        <div
          className="vl-flow"
          role="img"
          aria-label="Shopify took 195 orders. Two didn’t arrive. HotWax has 193 orders and shipped 134. Five weren’t billed. NetSuite has 129 invoices."
        >
          <span className="vl-flow-box">
            <span className="k">Shopify</span>
            <span className="v">195 orders</span>
          </span>
          <span className="vl-flow-gap">2 didn’t arrive</span>
          <span className="vl-flow-box is-mid">
            <span className="k">HotWax</span>
            <span className="v">193 orders, 134 shipped</span>
          </span>
          <span className="vl-flow-gap">5 weren’t billed</span>
          <span className="vl-flow-box">
            <span className="k">NetSuite</span>
            <span className="v">129 invoices</span>
          </span>
        </div>
      </SubHero>

      <SplitBand
        id="fine"
        title="Every system says it’s fine."
        lede={[
          'A customer at Eighth House gets their necklace on time. Shopify is happy, and so is HotWax.',
          'NetSuite is still waiting to bill it. You’d have to open all three to notice, for every order. Darpan does that for you.',
        ]}
        flip
        visual={
          <div className="vl-names" role="img" aria-label="Order 8H-24431. Shopify says Fulfilled, HotWax says Completed, NetSuite says Pending Billing. It shipped on Sunday, and $152.95 isn’t billed.">
            {SAME_ORDER.map(([system, status]) => (
              <span className="vl-names-row" key={system}>
                <span className="k">{system}</span>
                <span className="v">{status}</span>
              </span>
            ))}
            <span className="vl-names-one is-open">Shipped on Sunday, and $152.95 isn’t billed</span>
          </div>
        }
      />

      <Band id="when" title="When will you be glad it looked?">
        <Caps items={MOMENTS} />
      </Band>

      <Band
        id="rules"
        title="Nine rules to start with."
        lede={
          <>
            Pick the ones you want, and Darpan checks them every morning once you’ve approved them. On a busy day, <To page="/product/pulse">Pulse</To> can check during the day
            that new orders still reach HotWax.
          </>
        }
      >
        <Table
          caption="Every rule about HotWax, where it looks, and what it catches"
          head={['The rule', 'Between', 'What it catches']}
          rows={[
            ['Every Shopify order is in HotWax.', 'Shopify and HotWax', 'Sold at the pop-up, missing from HotWax'],
            ['Every order paid in Shopify is paid in HotWax.', 'Shopify and HotWax', 'Paid on Sunday, no payment in HotWax'],
            ['Every order has the same total in both.', 'Shopify and HotWax', 'HotWax says $358.00, the customer paid $286.40'],
            ['Every order HotWax ships is fulfilled in Shopify.', 'HotWax and Shopify', 'Shipped, and Shopify still says Unfulfilled'],
            ['Every item HotWax ships is billed in NetSuite.', 'HotWax and NetSuite', 'Shipped on Sunday, no invoice on Monday'],
            ['Every pickup in a store has its invoice.', 'HotWax and NetSuite', 'Picked up on Saturday, never billed'],
            ['An order canceled in HotWax is closed or canceled in NetSuite.', 'HotWax and NetSuite', 'Canceled in one, still open in the other'],
            [
              <>
                Every return HotWax receives is <To page="/netsuite/returns">in NetSuite</To>.
              </>,
              'HotWax and NetSuite',
              'The package is back, but the return isn’t in NetSuite',
            ],
            ['An exchange handed over in a store is booked to that store.', 'HotWax and NetSuite', 'Handed over in Austin, booked to the warehouse'],
          ]}
        />
        <p className="vl-ww-foot">
          Between Shopify and NetSuite there are <To page="/netsuite/rules">twelve more</To>.
        </p>
      </Band>

      <SplitBand
        id="packed"
        title="Some boxes get packed and never leave."
        lede={[
          'The label is printed and the order says Packed. The box is behind a pallet.',
          <>
            Darpan lists every shipment that’s still packed, the oldest first, and can send the list to the warehouse’s
            own <To page="/integrations/slack">room in Slack</To>.
          </>,
        ]}
        visual={
          <div className="vl-runs" role="img" aria-label="Three shipments still packed on Monday, November 30: one for 19 days, one for 6 days and one for 2 days.">
            <div className="vl-steps-head">
              <span>Still packed</span>
              <span>Monday, Nov 30</span>
            </div>
            {[
              ['8H-22107', 'packed Nov 11', '19 days'],
              ['8H-23560', 'packed Nov 24', '6 days'],
              ['8H-24198', 'packed Nov 28', '2 days'],
            ].map(([order, when, age], i) => (
              <span className="vl-runs-row" key={order}>
                <span>{keep(order)}</span>
                <span className="m">{when}</span>
                <span className={`vl-verdict ${i < 2 ? 'drift' : 'ok'}`}>{age}</span>
              </span>
            ))}
          </div>
        }
      />

      <SplitBand
        id="send"
        title="HotWax can get the list, too."
        lede={[
          <>
            Say you want the orders NetSuite never got to be sent again. Save that question as an{' '}
            <To page="/product/insight">insight</To>, and Darpan sends the answer to HotWax as a file, on the days you pick.
          </>,
          'What HotWax does with the file is up to you. Sending it is set up from Darpan’s command line for now, not in the app.',
        ]}
        flip
        visual={
          <div className="vl-once" role="img" aria-label="Darpan finds the orders NetSuite never got. HotWax gets a file with their numbers. Your workflow sends them again.">
            <span className="vl-once-box is-keep">
              <span className="k">Darpan</span>
              <span className="v">finds the orders NetSuite never got</span>
            </span>
            <span className="vl-once-arrow" />
            <span className="vl-once-box">
              <span className="k">HotWax</span>
              <span className="v">gets a file with their numbers</span>
            </span>
            <span className="vl-once-arrow" />
            <span className="vl-once-box">
              <span className="k">Your workflow</span>
              <span className="v">sends them again</span>
            </span>
          </div>
        }
      />

      <Band id="connect" title="How to connect HotWax.">
        <div className="vl-caps">
          {[
            { k: 'Give Darpan a sign-in', p: 'Your HotWax address, with a username and password, a token or an API key.' },
            { k: 'Test the connection', p: 'One button reads a single order, and tells you if it worked.' },
            {
              k: 'Read your first list',
              p: 'It arrives the next morning, with every order that stopped on either side.',
            },
          ].map((s) => (
            <div className="vl-cap" key={s.k} data-reveal>
              <div className="k">{s.k}</div>
              <p>{s.p}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band id="questions" title="What people ask us about HotWax.">
        <Questions items={FAQ} />
      </Band>

      <NextPages
        pages={[
          ['/netsuite/orders', 'Follow each order in NetSuite, step by step, to its invoice.'],
          ['/product/run', 'Compare HotWax with any other system, whenever you like.'],
          ['/integrations/shopify', 'What Darpan reads in Shopify, and what it leaves alone.'],
        ]}
      />
      <PageClose
        title="Both sides of HotWax, every morning."
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <Trademark />
      <JsonLd graph={[...pageGraph('/integrations/hotwax', TITLE, DESCRIPTION), faqNode(FAQ)]} />
    </VlPage>
  )
}
