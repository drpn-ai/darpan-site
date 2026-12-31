import { createFileRoute } from '@tanstack/react-router'
import { BreakList } from '@/components/BreakList'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SplitBand, SubHero, To, Trademark } from '@/components/sub/Sections'
import { Caps, Questions } from '@/components/sub/TwoStories'
import { Table } from '@/components/sub/Table'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'Twelve rules between Shopify and NetSuite — Darpan'
const DESCRIPTION =
  'Which NetSuite checks should you start with? Twelve rules to copy, what each one would catch, and what only looks wrong.'

export const Route = createFileRoute('/netsuite/rules')({
  component: RulesPage,
  head: () => pageHead('/netsuite/rules', TITLE, DESCRIPTION),
})

const RULES = [
  ['Orders', 'Every Shopify order is in NetSuite.', 'Paid on Sunday, missing from NetSuite'],
  ['Totals', 'Every order has the same total in both.', '$71.60 too high, because the discount is missing'],
  ['Tax', 'Every order has the same tax in both.', '$12.90 more tax in NetSuite than in Shopify'],
  ['Shipments', 'Every order that shipped is billed.', 'Shipped on Thursday, still Pending Billing'],
  ['Store sales', 'Every store sale names its store.', 'A sale with no store on it'],
  ['Cancellations', 'An order canceled in Shopify is closed or canceled in NetSuite.', 'Canceled on Friday, still open on Monday'],
  ['Returns', 'Every return refunded in Shopify is marked Refunded in NetSuite.', 'Refunded, still Pending Receipt'],
  ['Refunds', 'Every refund is in NetSuite, to the cent.', '$88.00 refunded, nothing booked'],
  ['Exchanges', 'Every completed exchange is in NetSuite.', 'The new pendant has no Sales Order'],
  ['Canceled exchanges', 'A canceled exchange leaves nothing open in NetSuite.', 'The exchange is canceled, its order still open'],
  ['Store credit', 'Store credit is in NetSuite at the amount you gave.', 'The credit is $5.00 short'],
  ['Order numbers', 'Every invoice, cash sale and credit memo has its order number.', 'A credit memo with no order number on it'],
] as const

const FIRST = [
  { k: 'Did the order arrive?', p: 'Every Shopify order is in NetSuite. If one isn’t there, it can’t be billed, and a refund on it has nowhere to go.' },
  { k: 'Was it billed?', p: 'Every order that shipped is billed. The customer has the box, and your books don’t have the sale yet.' },
  { k: 'Was the refund booked?', p: 'Every refund is in NetSuite, to the cent. The customer has the money, and your books still count it as yours.' },
] as const

const LOOKS_WRONG = [
  { k: 'A free replacement', p: 'A clasp breaks, and you send a new chain under warranty. It looks like an order nobody paid for. It belongs to a return.' },
  { k: 'An order that’s still moving', p: 'NetSuite can take a while to bring in a late-night order. If it’s there tomorrow, nothing broke.' },
  { k: 'Something only you do', p: 'Maybe staff orders are never billed. Tell Darpan once, and the rule leaves them out from then on.' },
] as const

const QUESTIONS = [
  {
    q: 'Do we need all twelve?',
    a: 'No. Pick the ones that matter to you. You can switch a rule off later, and what it found stays on record.',
  },
  {
    q: 'What if we change how we work?',
    a: 'Tell Builder what’s different. It shows you the rule before and after, and nothing changes until someone on your team approves it.',
    links: [['Builder', '/agents/builder']],
  },
  {
    q: 'Who hears about a break?',
    a: 'The team that can fix it. Each rule has one, and its breaks are marked for that team on the morning list.',
    links: [['the morning list', '/product/audit']],
  },
] as const

function RulesPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/netsuite/rules"
        title="Twelve NetSuite checks worth starting with."
        lede="You don’t have to think of every way an order can go wrong. Copy the wording of a rule, and Builder drafts the check for you to approve."
        link={{ href: '#rules', label: 'Read all twelve' }}
        facts={[
          { k: '12 rules', p: 'to copy' },
          { k: 'To the cent', p: 'for tax and totals' },
          { k: 'Change any rule', p: 'in your own words' },
        ]}
      >
        <BreakList
          title="Sunday’s records · Monday 6:00 am"
          summary="6 of the 12"
          label="Six of the twelve rules and what Sunday’s records did to them. Every Shopify order is in NetSuite: 2 of 195 missing. Every order has the same total: 2 differ. Every order that shipped is billed: 5 of 134 waiting. Every refund is booked: 1 of 4 missing. Every exchange is in NetSuite: 2 of 3 missing. Every store sale names its store: all 42 do."
          items={[
            { text: 'Every Shopify order is in NetSuite.', meta: '195 orders read', state: 'open', badge: '2 missing' },
            { text: 'Every order has the same total in both.', meta: '193 orders read', state: 'open', badge: '2 differ' },
            { text: 'Every order that shipped is billed.', meta: '134 shipments read', state: 'open', badge: '5 waiting' },
            { text: 'Every refund is in NetSuite, to the cent.', meta: '4 refunds read', state: 'open', badge: '1 missing' },
            { text: 'Every completed exchange is in NetSuite.', meta: '3 exchanges read', state: 'open', badge: '2 missing' },
            { text: 'Every store sale names its store.', meta: '42 sales read', state: 'closed', badge: 'all of them' },
          ]}
        />
      </SubHero>

      <Band id="first" title="Only have time for three? Start here.">
        <Caps items={FIRST} />
      </Band>

      <Band
        id="rules"
        title="All twelve, from the sale to the refund."
        lede={
          <>
            Copy a rule’s wording, change what you like, and give it to <To page="/agents/builder">Builder</To>. Each has an example of what it
            would catch.
          </>
        }
      >
        <Table
          caption="Every rule between Shopify and NetSuite"
          head={['About', 'The rule', 'What it catches']}
          rows={RULES}
        />
        <p className="vl-ww-foot">
          Is HotWax in between? There are <To page="/integrations/hotwax">nine more rules for it</To>.
        </p>
      </Band>

      <SplitBand
        id="fine"
        title="A good rule knows when nothing is wrong."
        lede={[
          'A customer buys a ring at Eighth House, changes their mind at the counter and hands it back. Shopify has a return, and NetSuite has nothing at all.',
          'A simple comparison calls that a missing refund, and someone in finance goes looking for it. But a sale undone that quickly is treated as canceled, so it was never sent to NetSuite.',
        ]}
        visual={
          <div className="vl-names" role="img" aria-label="A ring bought and returned within ten minutes. Shopify says returned. NetSuite has no record. Nothing is missing, because the sale was canceled.">
            <span className="vl-names-row">
              <span className="k">Shopify</span>
              <span className="v">Returned</span>
            </span>
            <span className="vl-names-row">
              <span className="k">NetSuite</span>
              <span className="v">No record</span>
            </span>
            <span className="vl-names-one">Nothing is missing. The sale was canceled.</span>
          </div>
        }
      />

      <Band id="looks" title="What else only looks like a break?">
        <Caps items={LOOKS_WRONG} />
      </Band>

      <SplitBand
        id="yours"
        title="Your business has a thirteenth."
        lede={[
          'These twelve cover what most brands share. Then there’s the rule only your team knows, because it’s how you do things.',
          <>
            Tell <To page="/agents/builder">Builder</To>, and it writes the check. It runs with the others
            from the next morning.
          </>,
        ]}
        flip
        visual={
          <ul className="vl-sentences">
            {[
              { k: 'A jeweler', s: 'Every engraving reaches NetSuite exactly as written.' },
              { k: 'A furniture maker', s: 'A deposit is never billed as the whole order.' },
              { k: 'A wholesaler', s: 'Every order is billed on the day it leaves the building.' },
              { k: 'A shoe brand', s: 'No exchange ships before the first pair is on its way back.' },
            ].map((x) => (
              <li key={x.k}>
                <span className="vl-sentences-tick" aria-hidden>
                  ✓
                </span>
                <span>
                  <span className="vl-sentences-k">{x.k}</span>
                  <span className="vl-sentences-s">{x.s}</span>
                </span>
              </li>
            ))}
          </ul>
        }
      />

      <Band id="questions" title="Before you pick your rules.">
        <Questions items={QUESTIONS} />
      </Band>

      <NextPages
        pages={[
          ['/netsuite/orders', 'Follow each sales order, step by step, to its invoice.'],
          ['/netsuite/returns', 'What each refund should become, and what only looks wrong.'],
          ['/product/audit', 'Where the rules run each morning, and how a break closes.'],
        ]}
      />
      <PageClose
        title="The same total in both systems."
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <Trademark />
      <JsonLd graph={pageGraph('/netsuite/rules', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
