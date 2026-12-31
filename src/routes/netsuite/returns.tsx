import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SplitBand, SubHero, To, Trademark } from '@/components/sub/Sections'
import { Finding } from '@/components/sub/Finding'
import { Ledger } from '@/components/sub/Ledger'
import { Table } from '@/components/sub/Table'
import { breakById } from '@/data/eighth-house'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'Find the refund NetSuite never booked — Darpan'
const DESCRIPTION =
  'Every Shopify refund, exchange and store credit is looked up in NetSuite each morning, to the cent. See what each one should become.'

export const Route = createFileRoute('/netsuite/returns')({
  component: ReturnsPage,
  head: () => pageHead('/netsuite/returns', TITLE, DESCRIPTION),
})

function ReturnsPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/netsuite/returns"
        title="Find the refund NetSuite never booked."
        lede="A refund takes a minute in Shopify. NetSuite should have a credit memo and a customer refund, or one cash refund. Each morning, Darpan looks for them."
        facts={[
          { k: 'Every refund', p: 'checked to the cent' },
          { k: 'Both halves', p: 'of every exchange' },
          { k: 'Six ways', p: 'a return can end' },
        ]}
      >
        <Finding item={breakById('RF-5034')} as="h2" />
      </SubHero>

      <Band
        id="becomes"
        kicker="What should be there"
        title="Six ways a return can end."
        lede="What happens in Shopify, and the trail it should leave in NetSuite."
      >
        <Table
          caption="Each kind of refund and its records in NetSuite"
          head={['In Shopify', 'In NetSuite', 'How much']}
          rows={[
            ['They send it back for a refund', 'Return Authorization, Item Receipt, Credit Memo, Customer Refund', 'What Shopify paid out'],
            ['You refund it and let them keep it', 'Credit Memo for the amount, not the item, and a Customer Refund', 'What Shopify paid out'],
            ['They swap it at the same price', 'Return Authorization, Item Receipt, Credit Memo, a new Sales Order and its Invoice', 'The credit pays for it'],
            ['They swap it at another price', 'The same, plus a Customer Payment or a Customer Refund for the difference', 'The difference'],
            ['They take store credit', 'Return Authorization, Item Receipt, and a Credit Memo left open for them to use', 'What you gave them'],
            ['They cancel before it ships', 'The Sales Order closed or canceled, and any Customer Deposit refunded', 'What they had paid'],
          ]}
        />
        <p className="vl-ww-foot" data-reveal>
          Cash sales end in a cash refund, plus a new cash sale for a swap. Some connectors book only the credit memo.
          If your records work differently, <To page="/agents/builder">tell Darpan once</To>.
        </p>
      </Band>

      <SplitBand
        id="exchange"
        kicker="Exchanges"
        title="An exchange is a return and a new order."
        lede={[
          'One pendant has come back, and another should be on its way out. Shopify shows them as a single exchange, and NetSuite needs both.',
          'Darpan follows each half on its own, and tells you which one is missing.',
        ]}
        flip
        visual={
          <Ledger
            left="Shopify"
            right="NetSuite"
            label="One exchange. The Leo pendant has come back, and NetSuite has its return authorization. The Pisces pendant should be going out, and NetSuite has no order for it."
            rows={[
              { left: { k: 'Came back', v: 'Leo pendant' }, right: { k: 'Return Authorization', v: 'Item received' } },
              { left: { k: 'Going out', v: 'Pisces pendant' }, hole: { k: 'No order yet', v: 'for ops' } },
            ]}
            foot="One exchange, both halves"
          />
        }
      />

      <Band
        id="left-out"
        kicker="What stays off the list"
        title="These only look wrong."
        lede={
          <>
            Each one is counted, and set aside with its reason. <To page="/product/audit">The list</To> holds only what
            needs a person.
          </>
        }
      >
        <dl className="vl-faq" data-reveal>
          <div>
            <dt>A refund made just before midnight</dt>
            <dd>The refund may still be on its way to NetSuite. Tomorrow’s check looks again.</dd>
          </div>
          <div>
            <dt>An order canceled before it shipped</dt>
            <dd>There’s no credit memo to look for. Darpan checks that the sales order is closed instead.</dd>
          </div>
          <div>
            <dt>A return that was started twice</dt>
            <dd>The customer opened a second one. Darpan checks the one that counted.</dd>
          </div>
          <div>
            <dt>An exchange still in the mail</dt>
            <dd>The first item isn’t back yet. Its receipt is checked when the package arrives.</dd>
          </div>
          <div>
            <dt>Store credit paid as a gift card</dt>
            <dd>Darpan checks it as a gift card, at the same amount.</dd>
          </div>
        </dl>
      </Band>

      <NextPages
        pages={[
          ['/netsuite/orders', 'The same path on the way out, from the order to its invoice.'],
          ['/netsuite/rules', 'All twelve rules, with what a break in each one looks like.'],
          ['/tour/sample', 'One refund and two exchanges that aren’t in NetSuite yet.'],
        ]}
      />
      <PageClose
        title="No refund left out of the books."
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <Trademark />
      <JsonLd graph={pageGraph('/netsuite/returns', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
