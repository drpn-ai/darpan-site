import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SectionDoors, SubHero, To, Trademark } from '@/components/sub/Sections'
import { Ledger } from '@/components/sub/Ledger'
import { Table } from '@/components/sub/Table'
import { Trace } from '@/components/sub/Trace'
import { SUNDAY } from '@/data/eighth-house'
import { NETSUITE } from '@/data/nav'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'What didn’t reach NetSuite, and who fixes it — Darpan'
const DESCRIPTION =
  'Each morning Darpan reads Shopify and NetSuite, and lists every order, return and refund that didn’t make it, with the team that fixes it.'

export const Route = createFileRoute('/netsuite/')({
  component: NetSuitePage,
  head: () => pageHead('/netsuite', TITLE, DESCRIPTION),
})

const PAGES = {
  Orders: ['Where did it stop?', 'Every sales order, followed step by step to its invoice.'],
  Returns: ['Was it ever booked?', 'What each refund, exchange and store credit should become.'],
  Rules: ['What should we check?', 'Twelve rules worth starting with, in plain words.'],
  Connectors: ['Do we keep our connector?', 'Yes. Darpan finds the orders its error list never mentions.'],
  Access: ['What can Darpan see?', 'Nineteen permissions, each with its level and the reason.'],
  'Go-live': ['Did it all arrive?', 'Four numbers a day that prove a new connector works.'],
} as const

const STOPS = [
  {
    k: 'A Shopify store you haven’t connected',
    p: 'Darpan starts from the systems you give it. Connect the new store too, and its sales join the list.',
  },
  {
    k: 'Whether it’s the right account',
    p: 'Darpan checks that the credit memo is there, at the right amount. It looks at the account only if you give it a number to look for.',
  },
  {
    k: 'A record it isn’t allowed to see',
    p: (
      <>
        NetSuite shows Darpan only what <To page="/netsuite/access">its role</To> allows. We go through it with you
        before the first list.
      </>
    ),
  },
] as const

function NetSuitePage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/netsuite"
        title="What didn’t reach NetSuite, and who fixes it."
        lede="At one brand, one in a hundred orders broke between two systems in a month. Every morning, Darpan lists yesterday’s breaks."
        facts={[
          { k: 'Read-only', p: 'on every record' },
          { k: 'No install', p: 'in your NetSuite' },
          { k: 'Next day', p: 'you get a list' },
        ]}
      >
        <Ledger
          left="Shopify"
          right="NetSuite"
          label="Five things that happened in Shopify on Sunday and what NetSuite has for each. An order, a refund and another order are there. An exchange and a refund are missing."
          rows={SUNDAY}
          foot="Sunday’s records, read Monday at 6:00 am"
        />
      </SubHero>

      <Band id="parts" kicker="Six pages on NetSuite" title="Pick the question you’d ask first.">
        <SectionDoors section={NETSUITE} say={PAGES} />
      </Band>

      <Band
        id="trace"
        kicker="Start to finish"
        title="One exchange, from store to books."
        lede="A customer swaps a pendant on Tuesday. By Thursday it’s in NetSuite."
      >
        <Trace
          stops={[
            { when: 'Tue 4:12 pm', where: 'Shopify', what: 'A store swaps the pendant from order 8H-23512.' },
            { when: 'Wed 6:00 am', where: 'Darpan', what: 'The exchange isn’t in NetSuite. It goes on the list.', state: 'open' },
            { when: 'Wed 6:02 am', where: <To page="/integrations/slack">Slack</To>, what: 'It says why: the original isn’t marked shipped.', state: 'open' },
            { when: 'Wed 10:30 am', where: 'Ops', what: 'Someone marks it shipped, then adds the exchange.' },
            { when: 'Thu 6:00 am', where: 'Darpan', what: 'The exchange is in NetSuite, and the break closes itself.', state: 'closed' },
          ]}
        />
      </Band>

      <Band id="changes" kicker="What changes" title="One new thing to open in the morning.">
        <div className="vl-mv" data-reveal>
          <div className="vl-mv-cell move">
            <span className="k">Stays as it is</span>
            <h3>Everything you have now.</h3>
            <p>
              The connector still moves the orders, and NetSuite keeps its
              setup. Your team makes the fixes where they do today.
            </p>
          </div>
          <div className="vl-mv-cell verify">
            <span className="k">New every morning</span>
            <h3>A list of what didn’t arrive.</h3>
            <p>
              Each line has a team and, once it’s known, a cause. When the work
              is done, Darpan sees it in NetSuite and takes the line off.
            </p>
          </div>
        </div>
      </Band>

      <Band
        id="normal"
        kicker="What only looks wrong"
        title="Not every missing order is a mistake."
        lede="You can find a missing order with a saved search. Knowing if it matters is harder, because that depends on how you do things."
      >
        <Table
          caption="The same gap, seen by a general tool and by Darpan"
          head={['What happened', 'A general tool tells you', 'Darpan knows']}
          rows={[
            [
              'A customer bought a jacket in your store and changed their mind at the counter.',
              'This order isn’t in NetSuite.',
              'You treat that as a cancellation, so there’s nothing to fix.',
            ],
            [
              'You sent a customer new sunglasses under warranty.',
              'Nobody paid for this order.',
              'It’s a warranty return. The credit for the old pair covers the new one.',
            ],
            [
              'An order came in an hour ago.',
              'This order isn’t in NetSuite.',
              'NetSuite is still working on it. Darpan checks again tomorrow.',
            ],
            [
              'A customer asked to return a sweater and hasn’t mailed it yet.',
              'This return isn’t in NetSuite.',
              'The sweater is still with the customer. Nothing is wrong yet.',
            ],
          ]}
        />
        <p className="vl-ww-foot" data-reveal>
          Tell Darpan once how you handle something. It writes the rule, you approve it, and your list follows it
          every morning.
        </p>
      </Band>

      <Band
        id="stops"
        kicker="Where the list stops"
        title="Three things Darpan can’t see."
        lede="It’s better to know them before you start."
      >
        <div className="vl-caps">
          {STOPS.map((x) => (
            <div className="vl-cap" key={x.k} data-reveal>
              <div className="k">{x.k}</div>
              <p>{x.p}</p>
            </div>
          ))}
        </div>
      </Band>

      <NextPages
        pages={[
          ['/agents/investigator', 'When the reason for a break isn’t clear, it suggests the cause.'],
          ['/integrations/shopify', 'What Darpan reads in your store, and what it leaves alone.'],
          ['/product/audit', 'How the morning list works, and how a break leaves it.'],
        ]}
      />
      <PageClose
        title="Found one morning, in NetSuite the next."
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <Trademark />
      <JsonLd graph={pageGraph('/netsuite', TITLE, DESCRIPTION, 'CollectionPage')} />
    </VlPage>
  )
}
