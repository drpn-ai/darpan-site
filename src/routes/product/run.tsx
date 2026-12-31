import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SplitBand, SubHero, To } from '@/components/sub/Sections'
import { PickTwo } from '@/components/sub/Pictures'
import { Caps, Questions, TwoStories } from '@/components/sub/TwoStories'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'Run: compare two systems without a spreadsheet — Darpan'
const DESCRIPTION =
  'When two systems don’t show the same orders, pick both and the dates. Darpan matches them and lists what’s missing, with no spreadsheet to build.'

export const Route = createFileRoute('/product/run')({
  component: RunPage,
  head: () => pageHead('/product/run', TITLE, DESCRIPTION),
})

const STOPS = [
  ['Pending Fulfillment', 'for the warehouse', '1'],
  ['Pending Billing', 'for finance', '4'],
  ['Billed', 'all done', '129'],
] as const

/** The same question, answered by hand and with a run. The counts are Sunday's, in eighth-house. */
const TWO_WAYS = [
  {
    k: 'With a spreadsheet',
    rows: [
      ['First', 'Export Sunday’s orders from Shopify, then from NetSuite.'],
      ['Next', 'Line up two lists that number the same order differently.'],
      ['Then', 'Open NetSuite again, in case an order came in late.'],
    ],
    end: 'And you start over the next time someone asks.',
  },
  {
    k: 'With a run',
    good: true,
    rows: [
      ['First', 'Pick Shopify, NetSuite and Sunday.'],
      ['Next', 'Darpan matches the orders, whatever each system calls them.'],
      ['Then', 'It looks once more for each order it couldn’t find.'],
    ],
    end: 'You get the two order numbers, and the run is saved for next time.',
  },
] as const

const MOMENTS = [
  { k: 'Before you close', p: 'Check that all of November is in NetSuite, while there’s still time to add what isn’t.' },
  {
    k: 'After you move',
    p: (
      <>
        Compare the old system with the new one, and see <To page="/netsuite/go-live">what didn’t come over</To>.
      </>
    ),
  },
  { k: 'After an outage', p: 'If a connection was down on Tuesday, check Tuesday’s orders and send only the ones that are missing.' },
  { k: 'When a store calls', p: 'If a store can’t find Saturday’s sales in NetSuite, run that one day and tell them which sales are missing.' },
] as const

const QUESTIONS = [
  {
    q: 'Does it fix what’s missing?',
    a: 'No. A run compares and lists. It moves nothing and changes no record, so your team decides what to do with each one.',
  },
  {
    q: 'What if one side is only a file?',
    a: 'Upload it when you start the run. Either side can be a CSV or JSON file.',
    links: [['CSV or JSON file', '/integrations/files']],
  },
  {
    q: 'How is it different from the audit?',
    a: 'The audit checks all your rules every morning, and keeps each break open until it’s fixed. A run answers one question, when you ask it.',
    links: [['The audit', '/product/audit']],
  },
] as const

function RunPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/product/run"
        title="Two systems don’t match? Find out which orders."
        lede="You don’t have to export both and compare them by hand. Pick the two systems and the dates, and a run lists what’s in one and missing from the other."
        link={{ href: '#difference', label: 'See the difference' }}
        facts={[
          { k: 'Any dates', p: 'a day or a month' },
          { k: 'Both ways', p: 'missing from either' },
          { k: 'No export', p: 'and no formulas' },
        ]}
      >
        <PickTwo />
      </SubHero>

      <Band
        id="difference"
        title="Shopify has 195 orders. NetSuite has 193."
        lede="It’s Monday at Eighth House, and finance would like to know which two are missing."
      >
        <TwoStories stories={TWO_WAYS} />
      </Band>

      <Band id="when" title="When would you run one?">
        <Caps four items={MOMENTS} />
      </Band>

      <SplitBand
        id="names"
        title="How does it know it’s the same order?"
        lede={[
          'Shopify gives an order one number. HotWax has another, and NetSuite has a third.',
          'You tell Darpan once which fields go together. After that, it treats all three as one order.',
        ]}
        visual={
          <div className="vl-names" role="img" aria-label="Shopify calls it 8H-24431, HotWax calls it M104431 and NetSuite calls it SO88213. Darpan sees one order for $152.95.">
            {[
              ['Shopify', '8H-24431'],
              ['HotWax', 'M104431'],
              ['NetSuite', 'SO88213'],
            ].map(([s, n]) => (
              <span className="vl-names-row" key={s}>
                <span className="k">{s}</span>
                <span className="v">{n}</span>
              </span>
            ))}
            <span className="vl-names-one">One order, $152.95</span>
          </div>
        }
      />

      <SplitBand
        id="stopped"
        title="Nothing missing, but something’s stuck?"
        lede={[
          'An order can be in NetSuite and still not be billed. For that, you can follow NetSuite’s own orders instead, and see the step each one stopped on.',
          <>
            Here, 134 orders should have been billed by now, and five weren’t. In Darpan it’s called a Lifecycle run, and{' '}
            <To page="/netsuite/orders">this page follows one</To>.
          </>,
        ]}
        flip
        visual={
          <div className="vl-runs" role="img" aria-label="134 orders in NetSuite. 1 is at Pending Fulfillment, 4 are at Pending Billing and 129 are billed.">
            {STOPS.map(([step, who, n]) => (
              <span className="vl-runs-row" key={step}>
                <span>{step}</span>
                <span className="m">{who}</span>
                <span className={`vl-n${step === 'Billed' ? '' : ' is-open'}`}>{n}</span>
              </span>
            ))}
          </div>
        }
      />

      <SplitBand
        id="routine"
        title="Asking every week? Let it run by itself."
        lede={[
          'Give a run a schedule: every hour, day, week or month. Darpan calls that a routine.',
          <>
            It posts the result to a <To page="/integrations/slack">Slack or Google Chat</To> room you pick. You write the
            first line, and Darpan fills in the numbers.
          </>,
        ]}
        visual={
          <div
            className="vl-proof"
            role="img"
            aria-label="You write the line once: 2 of 195 orders didn’t make it to HotWax. Darpan fills in the 2 and the 195."
          >
            <span className="vl-proof-head">You write it once</span>
            <span className="vl-proof-row">
              <span className="t">→</span>
              <span>
                <span className="s">
                  <i className="vl-slot">2</i> of <i className="vl-slot">195</i> orders didn’t make it to HotWax.
                </span>
                <span className="m">Darpan fills in the 2 and the 195</span>
              </span>
            </span>
          </div>
        }
      />

      <Band id="questions" title="Before you run your first one.">
        <Questions items={QUESTIONS} />
      </Band>

      <NextPages
        pages={[
          ['/product/audit', 'Every rule you have, checked every morning, on one list.'],
          ['/netsuite/orders', 'A Lifecycle run, followed step by step to the invoice.'],
          ['/integrations/databases', 'Your own table can be one of the two systems.'],
        ]}
      />
      <PageClose
        title="Start with the two systems you check by hand."
        link={{ href: '/integrations', label: 'See what it reads' }}
      />
      <JsonLd graph={pageGraph('/product/run', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
