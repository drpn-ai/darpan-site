import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SubHero, To, Trademark } from '@/components/sub/Sections'
import { FourNumbers } from '@/components/sub/Pictures'
import { ThirtyDays } from '@/components/sub/Charts'
import { Table } from '@/components/sub/Table'
import { Trace } from '@/components/sub/Trace'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'After a NetSuite go-live: did every order arrive? — Darpan'
const DESCRIPTION =
  'Four numbers every morning after a NetSuite go-live: orders in Shopify, orders in NetSuite, what was left out and why, and what is still open.'

export const Route = createFileRoute('/netsuite/go-live')({
  component: GoLivePage,
  head: () => pageHead('/netsuite/go-live', TITLE, DESCRIPTION),
})

function GoLivePage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/netsuite/go-live"
        title="Every order arrived, and you can show it."
        lede="Go-live day gets everyone’s attention. Orders slip in the weeks after. Four numbers each morning show where things stand."
        facts={[
          { k: '4 numbers', p: 'every morning' },
          { k: '30 days', p: 'in one picture' },
          { k: '1 table', p: 'to sign off on' },
        ]}
      >
        <FourNumbers />
      </SubHero>

      <Band id="plan" kicker="From go-live to sign-off" title="What to check, and when.">
        <Trace
          stops={[
            {
              when: 'The week before',
              where: 'Try it in your sandbox',
              what: 'Send a day of test orders through, and see if each one reaches NetSuite.',
            },
            {
              when: 'Go-live day',
              where: 'Watch for late orders',
              what: (
                <>
                  <To page="/product/pulse">Pulse</To> looks every hour, and messages your team when orders are late.
                </>
              ),
            },
            {
              when: 'The next morning',
              where: 'Read your first list',
              what: (
                <>
                  The <To page="/product/audit">audit</To> compares go-live day in both systems, and lists what’s missing.
                </>
              ),
            },
            {
              when: 'The first two weeks',
              where: 'Fix what repeats',
              what: 'Read the list each morning. If several orders share a cause, fix the setting behind it.',
            },
            {
              when: 'After the first month-end',
              where: 'Sign off',
              what: 'Compare the whole month in both systems, close what’s still open, and sign off.',
              state: 'closed',
            },
          ]}
        />
      </Band>

      <Band
        id="thirty"
        kicker="The first thirty days"
        title="From nineteen breaks to a clear morning."
        lede={
          <>
            A break is one thing that didn’t line up. In this example, day three has the most. Each break gets a team and, once it’s known,{' '}
            <To page="/agents/investigator">a cause</To>, and the count comes down.
          </>
        }
      >
        <ThirtyDays />
      </Band>

      <Band
        id="signoff"
        kicker="The sign-off"
        title="The numbers you need to sign off."
        lede="Darpan counts both systems every morning, so the month’s numbers are ready when you are. Anything left out has its reason beside it."
      >
        <Table
          caption="The first month, every flow"
          head={['The first month', 'Shopify', 'NetSuite', 'Open', 'Left out, and why']}
          nums={[1, 2, 3]}
          rows={[
            ['Orders', '4,452', '4,449', '0', '3, canceled before they were paid'],
            ['Shipped, then billed', '4,187', '4,185', '0', '2, free replacements'],
            ['Refunds', '163', '163', '0', 'None'],
            ['Exchanges', '71', '70', '0', '1, canceled by the customer'],
          ]}
        />
      </Band>

      <NextPages
        pages={[
          ['/product/run', 'Compare the old system with the new one, for the dates you pick.'],
          ['/netsuite/connectors', 'How a new connector skips an order, and which changes are coming.'],
          ['/product/pulse', 'On go-live day, Darpan looks for late orders every hour.'],
        ]}
      />
      <PageClose
        title="Finish the project on a clear morning."
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <Trademark />
      <JsonLd graph={pageGraph('/netsuite/go-live', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
