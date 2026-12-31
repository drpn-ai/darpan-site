import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SplitBand, SubHero, To } from '@/components/sub/Sections'
import { ChatCard } from '@/components/sub/Pictures'
import { MORNING_MESSAGE } from '@/data/morning-message'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'Reporter: the whole morning in two sentences — Darpan'
const DESCRIPTION =
  'When the checks are done, Darpan’s Reporter writes to your team: two sentences in your chat, and an email with every cause and what to do about it.'

export const Route = createFileRoute('/agents/reporter')({
  component: ReporterPage,
  head: () => pageHead('/agents/reporter', TITLE, DESCRIPTION),
})

function ReporterPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/agents/reporter"
        title="The whole morning in two sentences."
        lede={
          <>
            Every morning, <To page="/product/audit">an audit</To> lists what didn’t line up. Reporter reads the list and
            writes to your team, starting with what’s new today.
          </>
        }
        facts={[
          { k: 'Reads the list', p: 'every morning' },
          { k: 'Writes a note', p: 'about what broke' },
          { k: 'Sends it', p: 'to your team' },
        ]}
      >
        <ChatCard
          room={MORNING_MESSAGE.room}
          messages={[
            {
              at: 'Monday, 6:02 am',
              above: MORNING_MESSAGE.above,
              head: MORNING_MESSAGE.text,
              open: MORNING_MESSAGE.open,
            },
          ]}
        />
      </SubHero>

      <SplitBand
        id="email"
        kicker="In your inbox"
        title="The email has the rest."
        lede={[
          'It opens with the same two sentences. Then each cause gets a line of its own: what broke, what to do about it and which team it’s for.',
          'If a check couldn’t run, the email says which one, so you know what the list doesn’t cover.',
        ]}
        visual={
          <div className="vl-mailcard">
            <span className="vl-mailcard-row"><span>From</span><span>Darpan</span></span>
            <span className="vl-mailcard-row"><span>To</span><span>your team</span></span>
            <span className="vl-mailcard-row"><span>When</span><span>Monday, 6:02 am</span></span>
            <span className="vl-mailcard-title">Monthly close: 13 open</span>
            <ul className="vl-mailcard-list">
              {[
                { n: 4, s: 'Billing run stopped early', d: 'Bill these orders in NetSuite. For finance.' },
                { n: 2, s: MORNING_MESSAGE.cause, d: 'Mark the original orders shipped, then add the exchanges. For ops.' },
                { n: 2, s: 'Discount missing in HotWax', d: 'Send both again, with the discount. For ops.' },
                { n: 5, s: 'And five more', d: 'Each has a line of its own.' },
              ].map((x) => (
                <li key={x.s}>
                  <span className="n">{x.n}</span>
                  <span>
                    {x.s}
                    <span className="d">{x.d}</span>
                  </span>
                </li>
              ))}
            </ul>
            <span className="vl-mailcard-text">Attached: a file for each broken rule.</span>
          </div>
        }
      />

      <SplitBand
        id="numbers"
        kicker="Before it’s sent"
        title="Every number is checked against the list."
        lede={[
          'Reporter writes the words, and the numbers come from the list. Before a message goes out, Darpan looks up each number there.',
          'If a number isn’t in the list, its sentence is left out, so you never act on a number with nothing behind it.',
        ]}
        flip
        visual={
          <div
            className="vl-proof"
            role="img"
            aria-label={`Three drafted sentences checked against the list. ${MORNING_MESSAGE.sentences[0]} The list says 2 and 13, kept. ${MORNING_MESSAGE.sentences[1]} The list says 2, kept. That’s down from twenty on Saturday. The list has no 20, left out.`}
          >
            <span className="vl-proof-head">Before it’s sent</span>
            {[
              { s: MORNING_MESSAGE.sentences[0], m: 'The list says 2 and 13', ok: true },
              { s: MORNING_MESSAGE.sentences[1], m: 'The list says 2', ok: true },
              { s: 'That’s down from twenty on Saturday.', m: 'The list has no 20. Left out.', ok: false },
            ].map((x) => (
              <span className={`vl-proof-row${x.ok ? '' : ' is-out'}`} key={x.s}>
                <span className="t">{x.ok ? '✓' : '✕'}</span>
                <span>
                  <span className="s">{x.s}</span>
                  <span className="m">{x.m}</span>
                </span>
              </span>
            ))}
          </div>
        }
      />

      <Band
        id="who"
        kicker="Who gets it"
        title="Your team hears first."
        lede="Reporter doesn’t wait for a yes, because all it does is write a message. These are the people who get it."
      >
        <div className="vl-caps">
          {[
            { k: 'Your team', p: 'Everyone who can open the list gets the email, each morning the audit runs.' },
            {
              k: 'Anyone you add',
              p: (
                <>
                  You can add your accountant, or the consultant who looks after your NetSuite. They don’t have to sign in to read the email.
                </>
              ),
            },
            {
              k: 'One chat room',
              p: (
                <>
                  Pick a room in <To page="/integrations/slack">Slack or Google Chat</To>. It gets the two sentences and a
                  link to the list.
                </>
              ),
            },
          ].map((s) => (
            <div className="vl-cap" key={s.k} data-reveal>
              <div className="k">{s.k}</div>
              <p>{s.p}</p>
            </div>
          ))}
        </div>
      </Band>

      <NextPages
        pages={[
          ['/integrations/slack', 'Connect a room, and choose which one hears what.'],
          ['/agents/analyst', 'Ask a follow-up question about anything in the message.'],
          ['/product/audit', 'The list the message is written from, with every order.'],
        ]}
      />
      <PageClose
        title="Two sentences, before anyone’s at work."
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <JsonLd graph={pageGraph('/agents/reporter', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
