import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SplitBand, SubHero, To } from '@/components/sub/Sections'
import { ChatCard, LimitDemo, Recording } from '@/components/sub/Pictures'
import { Questions, TwoStories } from '@/components/sub/TwoStories'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'Pulse: find late orders the same day — Darpan'
const DESCRIPTION =
  'On a busy day, orders can stop moving between systems with no error. Pulse looks as often as every hour, and messages your team in time to fix it.'

export const Route = createFileRoute('/product/pulse')({
  component: PulsePage,
  head: () => pageHead('/product/pulse', TITLE, DESCRIPTION),
})

const JOB = [
  ['4 am', '31 orders'],
  ['5 am', '28 orders'],
  ['6 am', '35 orders'],
  ['7 am', 'nothing'],
  ['8 am', 'nothing'],
  ['9 am', 'nothing'],
  ['10 am', 'nothing'],
] as const

/** The same sale day, without Pulse and with it. The times and counts are the ones in SALE_DAY. */
const SAME_DAY = [
  {
    k: 'Without Pulse',
    rows: [
      ['10:15 am', 'Orders stop reaching NetSuite, and no error appears.'],
      ['11:00 am', 'New orders keep coming in, and each one waits.'],
      ['5:00 pm', 'Every system still looks fine.'],
      ['6:00 am', 'The next morning, the audit lists them all.'],
    ],
    end: 'A full day of orders to catch up on.',
  },
  {
    k: 'With Pulse',
    good: true,
    rows: [
      ['10:15 am', 'Orders stop reaching NetSuite, and no error appears.'],
      ['11:00 am', 'Pulse tells the team that 6 orders are late.'],
      ['12:10 pm', 'The team restarts the connector.'],
      ['1:00 pm', 'All 26 late orders are in NetSuite.'],
    ],
    end: 'Fixed the same day, with the sale still on.',
  },
] as const

const QUESTIONS = [
  {
    q: 'Do I still need the daily audit?',
    a: 'Yes. Pulse checks only that orders arrive on time. The audit checks everything else, such as amounts, refunds and returns.',
    links: [['The audit', '/product/audit']],
  },
  {
    q: 'Can I use it only during a sale?',
    a: 'Yes. Leave Pulse off on normal days, and turn it on for the dates of your sale.',
  },
  {
    q: 'Where do the messages go?',
    a: 'They go to a Slack or Google Chat room you pick.',
    links: [['Slack or Google Chat', '/integrations/slack']],
  },
  {
    q: 'What do I need to start?',
    a: 'You need a daily check of your orders that starts from Shopify or HotWax. Pulse watches the same orders during the day.',
  },
] as const

function PulsePage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/product/pulse"
        title="Find out today, while the order can still ship on time."
        lede="On a busy day, orders can stop moving from one system to the next, with no error to warn you. Pulse looks as often as every hour and messages your team, so you can fix it before your customers notice."
        link={{ href: '#recorded', label: 'Watch a sale day' }}
        facts={[
          { k: 'Same day', p: 'not the next morning' },
          { k: 'Up to hourly', p: 'Darpan looks again' },
          { k: 'Your limit', p: '15 min to 48 hours' },
        ]}
      >
        <ChatCard
          room="Sale day"
          messages={[
            { at: '11:00 am', head: '6 orders have waited more than 30 minutes to reach NetSuite.', lines: ['Longest: 46 minutes, order 8H-24903.'] },
          ]}
        />
      </SubHero>

      <Band id="day" title="What difference does a day make?" lede="Here’s one sale day, told twice.">
        <TwoStories stories={SAME_DAY} />
      </Band>

      <Band id="when" title="When would you turn it on?">
        <div className="vl-caps is-four">
          <div className="vl-cap" data-reveal>
            <div className="k">A big sale or launch</div>
            <p>Orders come in faster than usual, so even a short stop leaves a lot of them waiting.</p>
          </div>
          <div className="vl-cap" data-reveal>
            <div className="k">A new NetSuite</div>
            <p>
              In the first weeks after <To page="/netsuite/go-live">a go-live</To>, you’re still learning how fast orders
              should arrive.
            </p>
          </div>
          <div className="vl-cap" data-reveal>
            <div className="k">Same-day promises</div>
            <p>If you offer same-day shipping or store pickup, an order can’t wait for tomorrow’s list.</p>
          </div>
          <div className="vl-cap" data-reveal>
            <div className="k">It’s stopped before</div>
            <p>If a connection has stopped once, Pulse can tell you the day it happens again.</p>
          </div>
        </div>
      </Band>

      <SplitBand
        id="limit"
        title="You decide what late means."
        lede="Start with how long an order usually takes to arrive, and add a little extra. Try three limits on this sale day."
        visual={<LimitDemo />}
      />

      <SplitBand
        id="messages"
        title="You won’t get a message every hour."
        lede={[
          'You hear once when orders go late. You hear again only if more of them do, and once more when they’re all through.',
          'Want a summary every hour? You can turn one on.',
        ]}
        flip
        visual={
          <ChatCard
            room="Sale day, an hour later"
            messages={[
              { at: '12:00 pm', head: '20 more are late, 26 in all.', lines: ['Longest: 1 hour 46 minutes, order 8H-24903.'] },
              { at: '1:00 pm', head: 'Caught up. All 26 are in NetSuite.', good: true },
            ]}
          />
        }
      />

      <Band id="recorded" title="See a sale day in the app." lede="Orders pile up in the late morning and clear by the afternoon.">
        <div className="vl-reels is-one">
          <Recording
            name="pulse"
            seconds={44}
            label="A recording of the Pulse page on a sale day: orders waiting, the longest wait, and the line crossing the limit"
            caption="Pulse, 44 seconds. The app calls your limit an allowance."
          />
        </div>
      </Band>

      <Band
        id="busy"
        title="It asks your systems for less on a busy day."
        lede={
          <>
            Give Darpan the dates of your sale, or let its <To page="/agents/scout" /> agent pick them up. Pulse keeps
            watching, and you choose how lightly Darpan reads until the sale is over.
          </>
        }
      >
        <div className="vl-caps" data-reveal>
          <div className="vl-cap">
            <div className="k">NetSuite</div>
            <p>Darpan can ask NetSuite for one thing at a time, so your connector has the room it needs.</p>
          </div>
          <div className="vl-cap">
            <div className="k">HotWax</div>
            <p>Darpan can keep its HotWax reads to 10, 25, 50 or 75 percent of the usual limit.</p>
          </div>
          <div className="vl-cap">
            <div className="k">Your busiest hours</div>
            <p>Mark your busiest hours, and scheduled runs wait until they’ve passed.</p>
          </div>
        </div>
      </Band>

      <SplitBand
        id="job"
        title="What if the job runs, but brings nothing in?"
        lede={[
          'A job marked Success looks healthy, so an empty hour is easy to miss. A few in a row can mean your orders are stuck.',
          'Job pulse watches the jobs that bring orders into HotWax. After four empty runs in a row, or the number you choose, it tells your team.',
        ]}
        visual={
          <div className="vl-jobs" role="img" aria-label="An order import job, hour by hour, with every run marked Success: 31, 28 and 35 orders, then four runs that found nothing, then an alert at 10 am.">
            <span className="vl-jobs-head">Import orders, every hour</span>
            {JOB.map(([h, n]) => (
              <span className={`vl-jobs-row${n === 'nothing' ? ' is-empty' : ''}`} key={h}>
                <span>{h}</span>
                <span>{n}</span>
                <span className="vl-verdict ok">Success</span>
              </span>
            ))}
            <span className="vl-jobs-say">10:00 am: this job has found nothing four times in a row.</span>
          </div>
        }
      />

      <Band id="questions" title="What teams ask first.">
        <Questions items={QUESTIONS} />
      </Band>

      <NextPages
        pages={[
          ['/agents/scout', 'It hears about the sale, and asks before a check changes.'],
          ['/product/audit', 'The next morning’s list, for whatever still hasn’t arrived.'],
          ['/netsuite/go-live', 'Watch the day you switch over, then count every morning.'],
        ]}
      />
      <PageClose
        title="Enjoy the sale. You’ll hear if something’s late."
        link={{ href: '/tour', label: 'Watch the four-minute tour' }}
      />
      <JsonLd graph={pageGraph('/product/pulse', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
