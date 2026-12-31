import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SplitBand, SubHero, To, Trademark } from '@/components/sub/Sections'
import { Table } from '@/components/sub/Table'
import { Caps, Questions } from '@/components/sub/TwoStories'
import { faqNode, pageGraph, pageHead } from '@/data/site'

const TITLE = 'No connector? Check your own database every day — Darpan'
const DESCRIPTION =
  'Darpan can check a system with no connector. It reads your MySQL, PostgreSQL or Db2 table every morning, and compares it with Shopify, HotWax or NetSuite.'

export const Route = createFileRoute('/integrations/databases')({
  component: DatabasesPage,
  head: () => pageHead('/integrations/databases', TITLE, DESCRIPTION),
})

const FAQ = [
  {
    q: 'What if it’s behind a firewall?',
    a: 'Darpan has to be able to reach it. It connects from one fixed address, so you can let in that one and no other. The connection is encrypted, unless your server can’t do it.',
  },
  {
    q: 'Can Darpan check Snowflake or BigQuery?',
    a: 'Yes, from a file. Have it send a CSV every night, and Darpan checks that. MySQL, PostgreSQL and IBM Db2 connect directly.',
    links: [['from a file', '/integrations/files']],
  },
  {
    q: 'Who decides what must line up?',
    a: 'You do. Say each rule in plain words. Builder, one of Darpan’s agents, writes the check, and you approve it. You can change it whenever you like.',
    links: [['Builder', '/agents/builder']],
  },
] as const

// An invented week at Eighth House's repair desk, which keeps its own database.
const REPAIRS = [
  ['Leo ring, resized', 'finished Nov 24', 'shipped', true],
  ['Aries chain, new clasp', 'finished Nov 25', 'shipped', true],
  ['Pisces ring, polished', 'finished Nov 25', 'no order', false],
] as const

function DatabasesPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/integrations/databases"
        title="No connector for it? Darpan can still check it."
        lede="Somebody built a database years ago, and now your orders depend on it. Darpan can read it every morning, and compare it with your other systems."
        link={{ href: '#query', label: 'See how it works' }}
        facts={[
          { k: '3 databases', p: 'MySQL, Postgres, Db2' },
          { k: 'Read-only', p: 'account and query' },
          { k: 'One query', p: 'that you write' },
        ]}
      >
        <div className="vl-runs" role="img" aria-label="The repair desk’s database and HotWax, compared. A Leo ring and an Aries chain are finished and shipped. A Pisces ring was finished on November 25 and has no order to send it back.">
          <div className="vl-steps-head">
            <span>Finished repairs</span>
            <span>Monday, Nov 30</span>
          </div>
          {REPAIRS.map(([piece, when, state, ok]) => (
            <span className="vl-runs-row" key={piece}>
              <span>{piece}</span>
              <span className="m">{when}</span>
              <span className={`vl-verdict ${ok ? 'ok' : 'drift'}`}>{state}</span>
            </span>
          ))}
        </div>
      </SubHero>

      <SplitBand
        id="built"
        title="The ring that was ready on Wednesday."
        lede={[
          'Eighth House’s repair desk keeps its own small database. When a ring is ready, someone marks it finished, and someone else makes an order in HotWax to send it back.',
          'Last Wednesday, one order didn’t get made. The desk thinks the ring has gone, and HotWax has never heard of it. Compare the two every morning, and the customer has it back this week.',
        ]}
        flip
        visual={
          <div className="vl-names" role="img" aria-label="The Pisces ring. The repair desk says finished on November 25. HotWax has no order for it. The ring is still on the shelf.">
            <span className="vl-names-row">
              <span className="k">Repair desk</span>
              <span className="v">Finished</span>
            </span>
            <span className="vl-names-row">
              <span className="k">HotWax</span>
              <span className="v">No order</span>
            </span>
            <span className="vl-names-one is-open">The Pisces ring is still on the shelf</span>
          </div>
        }
      />

      <Band id="others" title="What could you check with yours?">
        <Table
          caption="Rules you could check with a database on one side"
          head={['The rule', 'One side', 'The other side']}
          rows={[
            ['Every order in our warehouse table has an invoice.', 'Your warehouse database', <To page="/netsuite/orders">NetSuite</To>],
            ['Every row in our orders table is in the warehouse’s daily file.', 'Your orders database', <To page="/integrations/files">A file over SFTP</To>],
            ['Everything in the old system is in the new one.', 'The old database', 'The new one'],
          ]}
        />
      </Band>

      <SplitBand
        id="query"
        title="You write one query. Darpan does the rest."
        lede={[
          'Write a SELECT that returns the rows you want checked. Darpan runs it for the days it’s checking, and matches each row to its order in the other system.',
          'The query stays yours, and you can change it when the table changes.',
        ]}
        visual={
          <div
            className="vl-sql"
            role="img"
            aria-label="A SELECT that reads the ticket, the piece and the finish date from a table called repairs, for the days being checked. Underneath: 3 rows read, 1 has no order in HotWax."
          >
            <pre>
              <span className="w">SELECT</span> ticket, piece, finished_at{'\n'}
              <span className="w">FROM</span>   repairs{'\n'}
              <span className="w">WHERE</span>  finished_at &gt;= <span className="v">:windowStart</span>{'\n'}
              {'  '}
              <span className="w">AND</span>  finished_at &lt;  <span className="v">:windowEnd</span>
            </pre>
            <div className="vl-sql-out">
              <span>3 rows read</span>
              <span className="vl-verdict drift">1 has no order in HotWax</span>
            </div>
          </div>
        }
      />

      <SplitBand
        id="limits"
        title="Will it slow the database down?"
        lede="It runs one query and leaves. These limits keep it out of the way of everyone else who uses the database."
        flip
        visual={
          <ul className="vl-limits">
            <li>
              <h3>It reads only the days you need</h3>
              <p>
                Put :windowStart and :windowEnd in your query. Darpan fills in the dates, and leaves the rest of the
                table alone.
              </p>
            </li>
            <li>
              <h3>It stops after five minutes</h3>
              <p>
                Darpan also stops after 500,000 rows. You get a message and no list, because half an answer would show problems that aren’t real.
              </p>
            </li>
            <li>
              <h3>It can only read</h3>
              <p>
                Anything but a SELECT is refused. Give it a read-only account too, so no query can change your data.
              </p>
            </li>
          </ul>
        }
      />

      <Band id="connect" title="What does it take to set up?">
        <Caps
          items={[
            {
              k: 'Send the details',
              p: 'Send us the address, a read-only account and your query. Send the password the way your company sends secrets, never in a chat.',
            },
            {
              k: 'Look at ten rows',
              p: 'We show you up to ten rows first. Check the names and a few values, because a wrong column is easy to fix here.',
            },
            {
              k: 'Read it tomorrow',
              p: (
                <>
                  Darpan runs your query every morning, and what doesn’t line up is on{' '}
                  <To page="/product/audit">the same list</To> as everything else.
                </>
              ),
            },
          ]}
        />
      </Band>

      <Band id="questions" title="What database people ask us.">
        <Questions items={FAQ} />
      </Band>

      <NextPages
        pages={[
          ['/integrations/files', 'When all you get is a file, send or upload that instead.'],
          ['/product/run', 'How a row in your table finds its order in another system.'],
          ['/security', 'Where your rows are kept, and who is able to see them.'],
        ]}
      />
      <PageClose
        title="Start with the table everything depends on."
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <Trademark />
      <JsonLd graph={[...pageGraph('/integrations/databases', TITLE, DESCRIPTION), faqNode(FAQ)]} />
    </VlPage>
  )
}
