import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SplitBand, SubHero, To } from '@/components/sub/Sections'
import { Table } from '@/components/sub/Table'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'Scout: your checks know when the sale ends — Darpan'
const DESCRIPTION =
  'Scout hears about a sale in the meetings you connect and the emails you forward, finds it in NetSuite, and asks before any check changes.'

export const Route = createFileRoute('/agents/scout')({
  component: ScoutPage,
  head: () => pageHead('/agents/scout', TITLE, DESCRIPTION),
})

function ScoutPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/agents/scout"
        title="The sale ends Sunday. Your checks already know."
        lede="Somebody plans free shipping in a meeting. Scout picks up the news, finds it in your orders, and asks for your yes before any check changes."
        facts={[
          { k: 'Reads only', p: 'what you share' },
          { k: 'Drafts a change', p: 'with its dates' },
          { k: 'You approve it', p: 'before it’s used' },
        ]}
      >
        <div
          className="vl-change"
          role="img"
          aria-label="In a planning meeting on Tuesday somebody says: let’s do free shipping, Friday to Sunday. Scout drafts a change: shipping of $0.00 is expected from Friday to Sunday. It waits for your yes, and ends once shipping is charged again."
        >
          <span className="vl-change-mail">
            <span className="k">Planning meeting, Tuesday</span>
            “Let’s do free shipping, Friday to Sunday.”
          </span>
          <span className="vl-once-arrow" />
          <span className="vl-change-draft">
            <span className="k">Scout’s draft, waiting for your yes</span>
            Expect $0.00 shipping on new orders
            <span className="vl-change-days">
              <i>Thu</i>
              <i className="is-on">Fri</i>
              <i className="is-on">Sat</i>
              <i className="is-on">Sun</i>
              <i>Mon</i>
            </span>
            <span className="m">Ends once shipping is charged again</span>
          </span>
        </div>
      </SubHero>

      <Band id="steps" kicker="How it goes" title="From a meeting to your checks, in four steps.">
        <div className="vl-caps is-four">
          {[
            { k: 'It hears', p: 'Somebody mentions free shipping for the weekend, in a meeting, an email or a plan.' },
            { k: 'It looks', p: 'From Friday on, Scout counts the orders in NetSuite that went out with free shipping.' },
            { k: 'It asks you', p: 'Say yes, and those orders are no longer listed as problems. Until you do, they stay on the list.' },
            { k: 'It tidies up', p: 'If the sale is extended to Monday, Scout waits. Your checks go back to normal once orders are charged for shipping again.' },
          ].map((s) => (
            <div className="vl-cap" key={s.k} data-reveal>
              <div className="k">{s.k}</div>
              <p>{s.p}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band id="listens" kicker="What it listens for" title="The news that doesn’t always reach your checks.">
        <Table
          caption="What people say, what Scout looks for, and what changes until it’s over"
          head={['Somebody says', 'Scout looks for', 'While it lasts', 'Afterwards']}
          rows={[
            [
              '“Free shipping, Friday to Sunday.”',
              'Orders with $0.00 shipping',
              '$0.00 is expected',
              'Shipping is checked again',
            ],
            [
              '“Gift cards get a new item number.”',
              'Invoices with the new number',
              'Both numbers are expected',
              'Only the new number is expected',
            ],
            [
              '“The sale starts on the 23rd.”',
              'The dates, before the sale starts',
              <>
                Darpan reads less, and <To page="/product/pulse" /> watches for late orders
              </>,
              'Darpan reads as usual again',
            ],
          ]}
        />
      </Band>

      <SplitBand
        id="hears"
        kicker="What it may read"
        title="It reads only what you share."
        lede={[
          'The notes of the meetings you connect, the emails you forward and the pages you pick. It never joins a call.',
          'Scout looks for a change to a price, an item or a date, and ignores the rest.',
        ]}
        visual={
          <ul className="vl-limits">
            <li>
              <h3>Your own sign-in</h3>
              <p>
                Each person connects their own account. One click disconnects it, and Darpan can’t read it anymore.
              </p>
            </li>
            <li>
              <h3>It doesn’t keep the meeting</h3>
              <p>
                Your team sees the change and its dates. Only you see the sentence it came from, and the link to where
                it was said.
              </p>
            </li>
            <li>
              <h3>An email can’t tell it what to do</h3>
              <p>
                Scout treats a message as a tip. Your records have to show the change, and someone on your team has to say yes.
              </p>
            </li>
          </ul>
        }
      >
      </SplitBand>

      <NextPages
        pages={[
          ['/product/pulse', 'On the day of the sale, hear when an order runs late.'],
          ['/agents/builder', 'For a rule you want to keep after the sale is over.'],
          ['/security', 'What Darpan reads, where it’s kept, and who can see it.'],
        ]}
      />
      <PageClose
        title="Go ahead and plan the next sale."
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <JsonLd graph={pageGraph('/agents/scout', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
