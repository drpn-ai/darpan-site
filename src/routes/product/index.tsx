import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SubHero, To } from '@/components/sub/Sections'
import { Table } from '@/components/sub/Table'
import { Trace } from '@/components/sub/Trace'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'Audit, Run, Pulse, Insight: what each one answers — Darpan'
const DESCRIPTION =
  'Darpan has four parts. Audit finds what broke yesterday, Run compares two systems, Pulse says when orders are late, and Insight emails you the numbers.'

export const Route = createFileRoute('/product/')({
  component: ProductPage,
  head: () => pageHead('/product', TITLE, DESCRIPTION),
})

const PARTS = [
  { href: '/product/audit', name: 'Audit', q: 'What broke yesterday?' },
  { href: '/product/run', name: 'Run', q: 'What’s in one system and not in the other?' },
  { href: '/product/pulse', name: 'Pulse', q: 'Is anything late right now?' },
  { href: '/product/insight', name: 'Insight', q: 'Can somebody send me the numbers?' },
] as const

const PAIRS = [
  {
    k: 'Run',
    title: 'One question, answered now.',
    p: 'What’s in Shopify and not in NetSuite? Pick the two systems and the dates, and you get the answer to that one question.',
  },
  {
    k: 'Audit',
    title: 'All your rules, every morning.',
    p: 'It reads every system, checks each rule you’ve written, and keeps every break, meaning one thing that didn’t line up, on one list until it’s fixed.',
  },
  {
    k: 'Routine',
    title: 'The same run, again tomorrow.',
    p: 'It compares your systems on the days you choose, and tells a chat room what’s missing.',
  },
  {
    k: 'Insight',
    title: 'A question about what’s been read.',
    p: 'It counts what your audits and runs have already found, and emails the answer to the people who need it.',
  },
] as const

function ProductPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/product"
        title="Start with the question you have."
        lede={
          <>
            Darpan checks your orders, refunds and exchanges across Shopify, NetSuite and{' '}
            <To page="/integrations">the systems between</To>. Each of its four parts answers one question.
          </>
        }
      >
        <ul className="vl-four">
          {PARTS.map((x) => (
            <li key={x.href}>
              <a href={x.href}>
                <span className="q">{x.q}</span>
                <span className="n">
                  {x.name} <span aria-hidden>&rarr;</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </SubHero>

      <Band
        id="differ"
        kicker="How they differ"
        title="When each one looks, and what you get."
        lede="Start with an audit. Add the others when you need them."
      >
        <Table
          caption="When each part looks, what it reads and what you get"
          head={['Part', 'When it looks', 'What it reads', 'What you get']}
          rows={[
            [<To page="/product/audit" />, 'Once, every morning', 'All your systems, against every rule', 'One list, with a team and often a cause'],
            [<To page="/product/run" />, 'When you ask, or on set days', 'Two systems, or just one', 'What’s missing, or where each order stopped'],
            [<To page="/product/pulse" />, 'All day, as often as every hour', 'Orders still on their way', 'A message when one waits too long'],
            [<To page="/product/insight" />, 'On the days you pick', 'What your audits have already read', 'An email with the answer, and a file'],
          ]}
        />
      </Band>

      <Band id="which" kicker="Often mixed up" title="Run or audit? Routine or insight?">
        <div className="vl-mv is-even" data-reveal>
          {PAIRS.map((x) => (
            <div className="vl-mv-cell" key={x.k}>
              <span className="k">{x.k}</span>
              <h3>{x.title}</h3>
              <p>{x.p}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band id="week" kicker="A week with all four" title="Where each one fits.">
        <Trace
          tall
          stops={[
            {
              when: 'Monday, 6:00 am',
              where: <To page="/product/audit" />,
              what: 'Thirteen of Sunday’s orders, refunds and exchanges didn’t line up. The list is ready before anyone’s at work.',
            },
            {
              when: 'Monday, 11:00 am',
              where: <To page="/product/pulse" />,
              what: 'It’s Cyber Monday. Six orders have waited more than half an hour to reach NetSuite, and ops hears about it.',
            },
            {
              when: 'Wednesday, 2:00 pm',
              where: <To page="/product/run" />,
              what: 'Finance asks if November is complete. Ops runs Shopify against NetSuite for the whole month, and sends back what’s missing.',
            },
            {
              when: 'Friday, 8:00 am',
              where: <To page="/product/insight" />,
              what: 'An email goes to finance. Two orders shipped in the past week and still have no invoice, one fewer than the Friday before.',
            },
          ]}
        />
      </Band>

      <NextPages
        pages={[
          ['/tour/sample', 'Monday’s thirteen breaks, ready for you to open.'],
          ['/agents', 'Who writes the checks, suggests the causes and sends the message.'],
          ['/integrations', 'Shopify, NetSuite, HotWax, your databases and your files.'],
        ]}
      />
      <PageClose
        title="See what broke at your brand yesterday."
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <JsonLd graph={pageGraph('/product', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
