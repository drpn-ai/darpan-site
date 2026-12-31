import { Fragment } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SectionDoors, SplitBand, SubHero, To, Trademark } from '@/components/sub/Sections'
import { Questions } from '@/components/sub/TwoStories'
import { Table } from '@/components/sub/Table'
import { INTEGRATIONS, nameOf, pagesOf } from '@/data/nav'
import { SYSTEM_GROUPS } from '@/data/works-with'
import { pageGraph, pageHead, SITE_URL } from '@/data/site'

const TITLE = 'Integrations: Darpan works with the systems you have — Darpan'
const DESCRIPTION =
  'Keep Shopify, NetSuite, HotWax, your databases and your files. Darpan connects in about a day, and tells you the next morning what didn’t line up.'

export const Route = createFileRoute('/integrations/')({
  component: IntegrationsPage,
  head: () => pageHead('/integrations', TITLE, DESCRIPTION),
})

const CONNECTED = [
  { k: 'Shopify', p: 'orders and refunds', at: 'read-only' },
  { k: 'HotWax', p: 'orders and shipments', at: 'read-only' },
  { k: 'NetSuite', p: 'invoices and credits', at: 'read-only' },
  { k: 'The workshop’s file', p: 'engravings, every night', at: 'over SFTP' },
] as const

const PAGES = {
  Shopify: ['Follow it past checkout.', 'Orders, refunds and exchanges, online and in your stores.'],
  HotWax: ['Check both sides of it.', 'Orders from Shopify coming in, invoices in NetSuite going out.'],
  Databases: ['No connector for it?', 'MySQL, PostgreSQL or IBM Db2, through a read-only account.'],
  Files: ['Let them send the file.', 'CSV or JSON, from a warehouse, a carrier or a marketplace.'],
  Slack: ['Read it where you talk.', 'A room for each team, in Slack or in Google Chat.'],
  Claude: ['Ask it where you work.', 'Claude Code, Codex, Gemini CLI, Cursor and others like them.'],
} as const

const NEEDS = [
  {
    k: 'A role in NetSuite',
    p: (
      <>
        Your administrator makes this role, and it never changes a record. <To page="/netsuite/access">Each permission</To> comes with
        its reason.
      </>
    ),
  },
  {
    k: 'Your Shopify store',
    p: (
      <>
        Install the Darpan app, and approve what it reads. It never asks for{' '}
        <To page="/integrations/shopify">customers’ names</To>.
      </>
    ),
  },
  {
    k: 'A sign-in for your order system',
    p: (
      <>
        <To page="/integrations/hotwax">For HotWax</To>, give Darpan its address and a username or a token. Others connect in much
        the same way.
      </>
    ),
  },
] as const

// The systems that have a page of their own.
const OWN_PAGE: Readonly<Record<string, string>> = {
  Shopify: '/integrations/shopify',
  'HotWax Commerce': '/integrations/hotwax',
  NetSuite: '/netsuite',
  MySQL: '/integrations/databases',
  'CSV and JSON over SFTP': '/integrations/files',
}

const QUESTIONS = [
  {
    q: 'Do we have to connect everything at once?',
    a: 'No. Two systems are enough to compare. Start with your store and your books, and add the others when you’re ready.',
  },
  {
    q: 'Do we keep the connector we have?',
    a: 'Yes. Your connector still moves the orders. Darpan checks that they got there.',
    links: [['Your connector', '/netsuite/connectors']],
  },
  {
    q: 'What if a partner only sends us a spreadsheet?',
    a: 'Ask them to save it as a CSV and send it over SFTP. Darpan picks up each new file and checks it with the rest.',
    links: [['picks up each new file', '/integrations/files']],
  },
] as const

function IntegrationsPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/integrations"
        title="Keep the systems you have. Darpan checks between them."
        lede="You don’t have to replace anything. Connect what you already use, and the next morning you see which orders didn’t make it from one to the next."
        link={{ href: '#stack', label: 'Look for your systems' }}
        factsLabel="How Darpan connects"
        facts={[
          { k: 'Read-only', p: 'changes no record' },
          { k: 'About a day', p: 'to connect it all' },
          { k: 'Next day', p: 'you get a list' },
        ]}
      >
        <div
          className="vl-steps"
          role="img"
          aria-label="Four systems connected on a Monday afternoon: Shopify, HotWax and NetSuite, each read-only, and the workshop’s nightly file over SFTP. The first list comes tomorrow at 6:00 am."
        >
          <div className="vl-steps-head">
            <span>Connected</span>
            <span>Monday, 3:20 pm</span>
          </div>
          {CONNECTED.map((s) => (
            <div className="vl-steps-row" key={s.k}>
              <span className="t">✓</span>
              <span>
                <span className="k">{s.k}</span>
                <span className="p">{s.p}</span>
              </span>
              <span className="at">{s.at}</span>
            </div>
          ))}
          <div className="vl-steps-foot">
            <span>Your first list</span>
            <span className="vl-verdict ok">tomorrow, 6:00 am</span>
          </div>
        </div>
      </SubHero>

      <SplitBand
        id="part"
        title="Each system knows only its own part."
        lede={[
          'Take one order at Eighth House. Shopify knows it was paid, and HotWax knows it shipped on Sunday. In both of them, it looks finished.',
          'In NetSuite, it’s still waiting for its invoice. You only see the problem when you put the three side by side, and Darpan does that for every order.',
        ]}
        flip
        visual={
          <div className="vl-names" role="img" aria-label="Order 8H-24431. Shopify says paid. HotWax says shipped. NetSuite says Pending Billing. It shipped, and nobody has billed it.">
            <span className="vl-names-row">
              <span className="k">Shopify</span>
              <span className="v">Paid</span>
            </span>
            <span className="vl-names-row">
              <span className="k">HotWax</span>
              <span className="v">Shipped</span>
            </span>
            <span className="vl-names-row">
              <span className="k">NetSuite</span>
              <span className="v">Pending Billing</span>
            </span>
            <span className="vl-names-one is-open">It shipped, and it isn’t billed</span>
          </div>
        }
      />

      <Band
        id="stack"
        title="Is yours on the list?"
        lede={
          <>
            Missing one? Darpan can easily connect with anything that has an API, a{' '}
            <To page="/integrations/databases">database</To> or a <To page="/integrations/files">file export</To>.
          </>
        }
      >
        <Table
          caption="Systems Darpan can work with, by what they do"
          head={['What it does', 'Systems']}
          bare
          rows={SYSTEM_GROUPS.map((group) => [
            group.kind,
            group.systems.map((name, i) => (
              <Fragment key={name}>
                {i ? ', ' : null}
                {OWN_PAGE[name] ? <To page={OWN_PAGE[name]}>{name}</To> : name}
              </Fragment>
            )),
          ])}
        />
      </Band>

      <Band
        id="needs"
        title="What does it take to start?"
        lede={
          <>
            Setting it up takes about a day, and your first list arrives the next morning. Here’s{' '}
            <To page="/tour/sample">what one looks like</To>.
          </>
        }
      >
        <div className="vl-caps">
          {NEEDS.map((x) => (
            <div className="vl-cap" key={x.k} data-reveal>
              <div className="k">{x.k}</div>
              <p>{x.p}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band id="pages" title="See how each one connects.">
        <SectionDoors
          section={INTEGRATIONS}
          say={PAGES}
          lead={{
            page: '/netsuite',
            title: 'Where every order should end up.',
            text: 'NetSuite is where the money is counted, so Darpan goes deepest there. Every order, return and exchange is followed to your books.',
          }}
        />
      </Band>

      <Band id="questions" title="What people ask before they connect.">
        <Questions items={QUESTIONS} />
      </Band>

      <NextPages
        pages={[
          ['/security', 'What happens to your data once these systems are connected.'],
          ['/product', 'Four questions these systems can answer together.'],
          ['/tour/sample', 'One morning’s list, with thirteen breaks ready to open.'],
        ]}
      />
      <PageClose
        title="Every system you run, read every morning."
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <Trademark />
      <JsonLd
        graph={[
          ...pageGraph('/integrations', TITLE, DESCRIPTION, 'CollectionPage'),
          {
            '@type': 'ItemList',
            itemListElement: ['/netsuite', ...pagesOf(INTEGRATIONS).map((page) => page.href)].map((href, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: nameOf(href),
              url: `${SITE_URL}${href}`,
            })),
          },
        ]}
      />
    </VlPage>
  )
}
