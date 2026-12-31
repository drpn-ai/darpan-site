import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SplitBand, SubHero, To, Trademark } from '@/components/sub/Sections'
import { Table } from '@/components/sub/Table'
import { faqNode, pageGraph, pageHead } from '@/data/site'

const TITLE = 'Follow every Shopify order past the thank-you page — Darpan'
const DESCRIPTION =
  'Darpan follows each Shopify order after checkout, through your order system and into NetSuite, and lists the ones that stopped on the way.'

export const Route = createFileRoute('/integrations/shopify')({
  component: ShopifyPage,
  head: () => pageHead('/integrations/shopify', TITLE, DESCRIPTION),
})

const FAQ = [
  {
    q: 'Do our store sales count?',
    a: 'Yes. A sale rung up on Shopify POS is followed like any other, and Darpan checks that NetSuite knows which store made it.',
  },
  {
    q: 'What if we don’t use NetSuite?',
    a: 'Darpan compares Shopify with whatever comes after it: an order system, a warehouse, another ERP, a database or a file.',
  },
  {
    q: 'How far back can it look?',
    a: 'Shopify gives an app the last 60 days of orders, so that’s where Darpan starts. From then on, it reads every morning.',
  },
  {
    q: 'Will it slow our store down?',
    a: 'No. Shopify gives every app a limit of its own, so what Darpan reads takes nothing from your store or your other apps.',
  },
] as const

const PATH = [
  { k: 'Paid', p: 'in Shopify, $152.95', at: 'Sat 9:02 am', ok: true },
  { k: 'Received', p: 'by HotWax, for shipping', at: 'Sat 9:04 am', ok: true },
  { k: 'Shipped', p: 'from the warehouse', at: 'Sun 4:38 pm', ok: true },
  { k: 'Billed', p: 'in NetSuite', at: 'not yet', ok: false },
] as const

function ShopifyPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/integrations/shopify"
        title="Follow every Shopify order past the thank-you page."
        lede="Your customer sees “Order confirmed” and closes the tab. The rest happens in other systems, and Darpan follows the order through each one."
        link={{ href: '#connect', label: 'See how it connects' }}
        facts={[
          { k: 'Every order', p: 'online and in store' },
          { k: 'Read-only', p: 'changes no record' },
          { k: 'Private', p: 'no customer names' },
        ]}
      >
        <div
          className="vl-steps"
          role="img"
          aria-label="Order 8H-24431. Paid in Shopify, $152.95, Saturday at 9:02 am. Received by HotWax, for shipping, at 9:04 am. Shipped from the warehouse on Sunday at 4:38 pm. Billed in NetSuite: not yet. It’s on the list for finance, new today."
        >
          <div className="vl-steps-head">
            <span>Order 8H-24431</span>
            <span>Monday, 6:00 am</span>
          </div>
          {PATH.map((s) => (
            <div className={`vl-steps-row${s.ok ? '' : ' is-open'}`} key={s.k}>
              <span className="t">{s.ok ? '✓' : ''}</span>
              <span>
                <span className="k">{s.k}</span>
                <span className="p">{s.p}</span>
              </span>
              <span className="at">{s.at}</span>
            </div>
          ))}
          <div className="vl-steps-foot">
            <span>On the list, for finance</span>
            <span className="vl-verdict drift">new today</span>
          </div>
        </div>
      </SubHero>

      <Band
        id="knows"
        kicker="What gets lost on the way"
        title="Shopify knows it. Do your other systems?"
        lede="An order carries more than a total. Each of these has to arrive somewhere else, and any of them can go missing."
      >
        <Table
          caption="What Shopify knows, who needs it, and what happens when it doesn’t arrive"
          head={['Shopify knows', 'Who needs it', 'If it’s missing']}
          rows={[
            ['The discount code', 'Your order system and NetSuite', 'Your books say the customer paid full price'],
            ['Which store made the sale', 'NetSuite', 'One store’s month looks worse than it was'],
            ['That the payment cleared', 'Your order system', 'The order waits, and so does the customer'],
            [<To page="/netsuite/returns">That money went back</To>, 'NetSuite', 'You count a sale you no longer have'],
            ['What’s coming back and what’s going out', 'Your order system and NetSuite', 'Half of the exchange never happens'],
            ['The words for the engraving', 'The workshop', 'The wrong words, in gold'],
          ]}
        />
        <p className="vl-ww-foot">
          Most of these have <To page="/netsuite/rules">a rule already</To>. For the rest,{' '}
          <To page="/agents/builder">tell us</To>.
        </p>
      </Band>

      <SplitBand
        id="private"
        kicker="What stays in Shopify"
        title="It never asks Shopify for your customer’s name."
        lede={[
          'Darpan checks that an order arrived, and that what’s on it is right. Order numbers, items and amounts are enough. HotWax and NetSuite give it the name, so your list can say whose order it is.',
          'If you check engravings, it reads those words too, and they’re often a name.',
        ]}
        link={{ href: '/security', label: 'What Darpan reads, and where it stays' }}
        flip
        visual={
          <div
            className="vl-slip"
            role="img"
            aria-label="An order as Darpan sees it in Shopify. Order 8H-24431, total $152.95, paid, sold through the online store, with the customer’s ID and nothing else about them. The name, email, phone and address are blank: never read."
          >
            <div className="vl-slip-head">
              <span>Order 8H-24431</span>
              <span>as Darpan sees it</span>
            </div>
            <dl>
              {[
                ['Total', '$152.95'],
                ['Payment', 'Paid'],
                ['Sold through', 'Online store'],
                ['Customer', 'an ID, nothing else'],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
              {['Name', 'Email', 'Phone', 'Address'].map((k) => (
                <div className="is-blank" key={k}>
                  <dt>{k}</dt>
                  <dd>never read</dd>
                </div>
              ))}
            </dl>
          </div>
        }
      />

      <Band id="connect" kicker="Connecting it" title="How to connect your store.">
        <div className="vl-caps">
          {[
            {
              k: 'Install the Darpan app',
              p: 'Shopify shows you a list of what the app may read, and you approve it.',
            },
            {
              k: 'Test the connection',
              p: 'One button asks Shopify if it works, before your first morning depends on it.',
            },
            {
              k: 'Read your first list',
              p: (
                <>
                  It arrives the next morning, with every order that stopped on the way.{' '}
                  <To page="/tour/sample">Here’s a sample</To>.
                </>
              ),
            },
          ].map((s) => (
            <div className="vl-cap" key={s.k} data-reveal>
              <div className="k">{s.k}</div>
              <p>{s.p}</p>
            </div>
          ))}
        </div>
        <p className="vl-ww-foot">
          Shopify’s list may mention names and emails. <To page="/security">Darpan never asks for them</To>.
        </p>
      </Band>

      <Band id="questions" kicker="Questions" title="What Shopify teams ask us.">
        <dl className="vl-faq" data-reveal>
          {FAQ.map((f) => (
            <div key={f.q}>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
      </Band>

      <NextPages
        pages={[
          ['/integrations/hotwax', 'What came in from Shopify, and what went out to NetSuite.'],
          ['/netsuite/returns', 'Where each refund, exchange and store credit should end up.'],
          ['/product/pulse', 'During a sale, hear about late orders the same day.'],
        ]}
      />
      <PageClose
        title="Let them close the tab. You’ll know it arrived."
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <Trademark />
      <JsonLd graph={[...pageGraph('/integrations/shopify', TITLE, DESCRIPTION), faqNode(FAQ)]} />
    </VlPage>
  )
}
