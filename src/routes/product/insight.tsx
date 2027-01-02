import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SplitBand, SubHero, To } from '@/components/sub/Sections'
import { Questions } from '@/components/sub/TwoStories'
import { BREAKS, amountOf } from '@/data/eighth-house'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'Insight: stop building the same report every week — Darpan'
const DESCRIPTION =
  'Ask the question once. Darpan answers it on the days you pick, and sends the answer to your team or to the system that will act on it.'

export const Route = createFileRoute('/product/insight')({
  component: InsightPage,
  head: () => pageHead('/product/insight', TITLE, DESCRIPTION),
})

const WORKFLOW = [
  {
    k: 'Pick what it sends',
    p: 'It could be the paid orders missing from NetSuite, with each order’s number, store and total. You choose the rows and the details.',
  },
  {
    k: 'Pick where it goes',
    p: 'The answer can go to any API endpoint you choose, or to a folder in NetSuite’s File Cabinet.',
  },
  {
    k: 'Your workflow does the rest',
    p: 'Your workflow reads the answer and makes the change. What happens there is up to you, and Darpan never changes a record itself.',
  },
] as const

// The same question on three Fridays. This week's two are the ones in the email above.
const FRIDAYS = [
  ['Friday, Nov 20', '5 orders'],
  ['Friday, Nov 27', '3 orders'],
  ['Friday, Dec 4', '2 orders'],
] as const

const QUESTIONS = [
  {
    q: 'Do I have to write a query?',
    a: 'No. Ask in plain words. Analyst, one of Darpan’s agents, builds it and shows you the answer. You save it when it looks right.',
    links: [['Analyst', '/agents/analyst']],
  },
  {
    q: 'What can I ask about?',
    a: 'You can ask about anything your audits and runs read, and anything they found. If they don’t read it yet, Darpan says so.',
    links: [['audits', '/product/audit']],
  },
  {
    q: 'Who can set one up?',
    a: 'An admin puts it on a schedule, because it sends your data to other people. You can add up to 50 addresses, inside your company or outside.',
  },
] as const

function InsightPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/product/insight"
        title="Stop building the same report every week."
        lede="Ask the question once. Darpan answers it on the days you pick, and sends the answer to your team, or straight to the system that will act on it."
        link={{ href: '#workflow', label: 'Start a workflow with it' }}
        facts={[
          { k: 'Ask once', p: 'and get it every week' },
          { k: 'No sign-in', p: 'to read the email' },
          { k: 'Any endpoint', p: 'can get it, too' },
        ]}
      >
        <div className="vl-mailcard" role="img" aria-label="An email sent on Friday at 8:00 am to finance. Shipped, no invoice yet: two orders, $280.95. One fewer than last Friday. Both shipped on November 29. A file is attached.">
          <span className="vl-mailcard-row"><span>From</span><span>Darpan</span></span>
          <span className="vl-mailcard-row"><span>To</span><span>finance</span></span>
          <span className="vl-mailcard-row"><span>When</span><span>Friday, 8:00 am</span></span>
          <span className="vl-mailcard-title">Shipped, no invoice yet: 2 orders, $280.95</span>
          <span className="vl-mailcard-text">One fewer than last Friday. Both shipped on November 29.</span>
          <span className="vl-mailcard-file">no-invoice-yet.csv</span>
        </div>
      </SubHero>

      <SplitBand
        id="friday"
        title="Finance asks the same thing every Friday."
        lede={[
          'Which orders shipped, and still have no invoice? At Eighth House, someone used to export the shipments, export the invoices and compare the two.',
          'Now the question is saved. The answer is in finance’s inbox at 8:00 am, and they can see it getting smaller.',
        ]}
        flip
        visual={
          <div className="vl-names" role="img" aria-label="Shipped, no invoice yet. Friday, November 20: 5 orders. Friday, November 27: 3 orders. Friday, December 4: 2 orders. Nobody had to build any of them.">
            {FRIDAYS.map(([day, n]) => (
              <span className="vl-names-row" key={day}>
                <span className="k">{day}</span>
                <span className="v">{n}</span>
              </span>
            ))}
            <span className="vl-names-one">Three reports, and nobody built them</span>
          </div>
        }
      />

      <Band
        id="workflow"
        title="It can start the work, not only report it."
        lede="Someone reads the report, then types the same orders into another system. An insight can hand them over instead."
      >
        <div className="vl-caps">
          {WORKFLOW.map((x) => (
            <div className="vl-cap" key={x.k} data-reveal>
              <div className="k">{x.k}</div>
              <p>{x.p}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band
        id="when"
        title="Which question would you save first?"
        lede={
          <>
            Only need the answer once? Ask Darpan’s <To page="/agents/analyst" /> agent instead.
          </>
        }
      >
        <div className="vl-caps">
          {[
            {
              k: 'At a time',
              q: 'How much did we refund this week that isn’t in NetSuite?',
              p: 'Fridays at 8:00 am, for finance. Pick any day and any hour.',
            },
            {
              k: 'After an audit',
              q: 'Which breaks have been open longest, and who has them?',
              p: 'As soon as the morning’s list is ready, for ops. It uses that list.',
            },
            {
              k: 'After a routine',
              q: 'Which store sales are missing from NetSuite this week?',
              p: 'As soon as the scheduled run is done, for the stores. It uses that run.',
            },
          ].map((s) => (
            <div className="vl-cap" key={s.k} data-reveal>
              <div className="k">{s.k}</div>
              <h3>{s.q}</h3>
              <p>{s.p}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band
        id="looks"
        title="Send it the way people will read it."
        lede="Pick a sentence, a chart or a table for the email. The file with it has every row, whichever you choose."
      >
        <div className="vl-looks">
          <figure data-reveal>
            <div className="vl-looks-card" role="img" aria-label="Thirteen breaks are open. Ops has six of them and finance has five.">
              <p>Thirteen breaks are open. Ops has six of them and finance has five.</p>
            </div>
            <figcaption>
              <span className="k">Summary</span>
              <span className="p">A sentence or two, for people who want the short answer.</span>
            </figcaption>
          </figure>
          <figure data-reveal>
            <div className="vl-looks-card is-bars" role="img" aria-label="Open breaks by team: ops 6, finance 5, stores 1, warehouse 1.">
              {[
                ['ops', 6],
                ['finance', 5],
                ['stores', 1],
                ['warehouse', 1],
              ].map(([team, n]) => (
                <span className="b" key={team}>
                  <span>{team}</span>
                  <span className="w">
                    <i style={{ width: `${(Number(n) / 6) * 100}%` }} />
                  </span>
                  <span>{n}</span>
                </span>
              ))}
            </div>
            <figcaption>
              <span className="k">Breakdown</span>
              <span className="p">Counts by team, store or cause, for the people who plan the week.</span>
            </figcaption>
          </figure>
          <figure data-reveal>
            <div className="vl-looks-card is-rows" role="img" aria-label="The first five of thirteen rows, each with its team and its amount.">
              {BREAKS.slice(0, 5).map((b) => (
                <span className="r" key={b.id}>
                  <span>{b.id}</span>
                  <span>{b.owner}</span>
                  <span>{amountOf(b)}</span>
                </span>
              ))}
            </div>
            <figcaption>
              <span className="k">Table</span>
              <span className="p">The first five rows, for the people who will work through them.</span>
            </figcaption>
          </figure>
        </div>
      </Band>

      <SplitBand
        id="once"
        title="Save forty insights. NetSuite won’t notice."
        lede={[
          'Your audits have already read this morning’s orders, and Darpan keeps what they read. An insight looks there.',
          'So it never asks NetSuite anything, however many you save.',
        ]}
        visual={
          <div className="vl-once" role="img" aria-label="NetSuite is read by the audit at 6:00 am. Darpan keeps what the audits read. Forty insights are answered from Darpan.">
            <span className="vl-once-box">
              <span className="k">NetSuite</span>
              <span className="v">read by the audit, 6:00 am</span>
            </span>
            <span className="vl-once-arrow" />
            <span className="vl-once-box is-keep">
              <span className="k">Darpan</span>
              <span className="v">keeps what the audits read</span>
            </span>
            <span className="vl-once-arrow" />
            <span className="vl-once-box">
              <span className="k">Your team</span>
              <span className="v">40 insights</span>
            </span>
          </div>
        }
      />

      <Band id="questions" title="Before you save one.">
        <Questions items={QUESTIONS} />
      </Band>

      <NextPages
        pages={[
          ['/agents/analyst', 'Ask a question once, and get the rows back.'],
          ['/product/audit', 'The morning list these numbers come from.'],
          ['/integrations/slack', 'Send the summary to a chat room as well.'],
        ]}
      />
      <PageClose
        title="Give the Friday spreadsheet the day off."
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <JsonLd graph={pageGraph('/product/insight', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
