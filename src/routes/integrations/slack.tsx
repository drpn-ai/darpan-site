import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, SplitBand, SubHero, To, Trademark } from '@/components/sub/Sections'
import { Table } from '@/components/sub/Table'
import { keep } from '@/components/sub/keep'
import { MORNING_MESSAGE, NEXT_MORNING } from '@/data/morning-message'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'Your team works in Slack. So does Darpan — Darpan'
const DESCRIPTION =
  'When an order goes missing, the people who can fix it hear about it in the chat they already have open. If that’s Google Chat, it works there too.'

export const Route = createFileRoute('/integrations/slack')({
  component: ChatPage,
  head: () => pageHead('/integrations/slack', TITLE, DESCRIPTION),
})

const MESSAGES = [
  {
    face: 'D',
    who: 'Darpan · Monday, 6:02 am',
    above: MORNING_MESSAGE.above,
    text: MORNING_MESSAGE.text,
    open: MORNING_MESSAGE.open,
  },
  { face: 'M', good: true, who: 'Maya · 8:40 am', text: 'I’ve got these. Marking the originals shipped now.' },
  {
    face: 'D',
    good: true,
    who: 'Darpan · Tuesday, 6:02 am',
    above: NEXT_MORNING.above,
    text: NEXT_MORNING.text,
    open: NEXT_MORNING.open,
  },
]

function ChatPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/integrations/slack"
        title="Your team works in Slack. So does Darpan."
        lede="Nobody needs one more tab to remember. When an order goes missing, the people who can fix it hear about it in the chat they already have open. If that’s Google Chat, it works there too."
        link={{ href: '#connect', label: 'See how to connect it' }}
      >
        <div className="vl-room">
          <div className="vl-room-head">{MORNING_MESSAGE.room}</div>
          {MESSAGES.map((m) => (
            <div className="vl-room-msg" key={m.who}>
              <span className={`vl-room-face${m.good ? ' is-good' : ''}`} aria-hidden>
                {m.face}
              </span>
              <div>
                <span className="vl-room-who">{keep(m.who)}</span>
                {m.above ? <span className="vl-room-above">{keep(m.above)}</span> : null}
                <span className="vl-room-text">{m.text}</span>
                {m.open ? <span className="vl-room-link">{m.open}</span> : null}
              </div>
            </div>
          ))}
        </div>
      </SubHero>

      <Band
        id="who"
        title="Each team hears only what it can fix."
        lede="A warehouse doesn’t need to know about a refund. Give each team its own channel, or send everything to one."
      >
        <Table
          caption="What each team hears from Darpan, and when"
          head={['If you', 'You hear', 'When']}
          rows={[
            ['Look after orders', 'What’s new today, and how many are still open', 'Every morning'],
            ['Run the warehouse', 'Which orders are packed and haven’t left', 'Every morning'],
            [
              'Watch the sale weekend',
              'When orders have waited more than 30 minutes, and when they’re all through',
              'As often as every hour',
            ],
            [
              'Work in finance',
              'Which orders shipped this week and still have no invoice',
              'Fridays, or any day you pick',
            ],
          ]}
        />
      </Band>

      <SplitBand
        id="quiet"
        title="It won’t become a channel you mute."
        lede={[
          'The morning message is short. It comes once a day, even on a good day, so you know the check ran.',
          'For a comparison between two systems, you choose: every time, or only when there’s something to fix.',
          'If a system doesn’t answer and a check can’t finish, the morning email says which one. The error itself comes to us, and we get to work on it.',
        ]}
        visual={
          <div
            className="vl-scene is-pair"
            role="img"
            aria-label="What you get: HotWax to NetSuite did not finish. Darpan has been alerted and is working on a fix. What we get: NetSuite stopped answering at 2:14 pm, on page 14 of 20."
          >
            <div className="vl-chat-agent">
              <span className="vl-msg-meta">What you get</span>
              HotWax to NetSuite did not finish. Darpan has been alerted and is working on a fix.
            </div>
            <div className="vl-chat-you">
              <span className="vl-msg-meta">What we get</span>
              NetSuite stopped answering at 2:14 pm, on page 14 of 20.
            </div>
          </div>
        }
      />

      <Band
        id="elsewhere"
        title="And when you’re not in Slack?"
        lede="The same idea holds everywhere else you spend the day."
      >
        <div className="vl-caps">
          <div className="vl-cap" data-reveal>
            <div className="k">You’re in a meeting</div>
            <p>
              Somebody says shipping is free this weekend. Darpan reads it in your Read AI notes, and asks if your checks should expect that.
            </p>
          </div>
          <div className="vl-cap" data-reveal>
            <div className="k">You’re in your inbox</div>
            <p>
              The full list comes by email, with what to do about each problem. Your accountant can get it too, without
              signing in.
            </p>
          </div>
          <div className="vl-cap" data-reveal>
            <div className="k">You’re in Claude Code</div>
            <p>
              Ask which of yesterday’s refunds aren’t in NetSuite, and it asks Darpan.{' '}
              <To page="/integrations/claude">Codex, Gemini and Cursor</To> can do the same.
            </p>
          </div>
        </div>
      </Band>

      <Band id="connect" title="Connecting it takes one person, once.">
        <div className="vl-caps">
          {[
            {
              k: 'Slack',
              p: 'Press Connect Slack and pick a channel. For a private one, invite the Darpan app first. Your Slack admin may need to approve it.',
            },
            {
              k: 'Google Chat',
              p: 'In your space, open Apps & integrations and add a webhook. Paste its link into Darpan.',
            },
            {
              k: 'Then try it',
              p: 'Press Send test and look in the channel. Darpan sees your channels’ names, and reads messages only in a channel you ask it to read.',
            },
          ].map((s) => (
            <div className="vl-cap" key={s.k} data-reveal>
              <div className="k">{s.k}</div>
              <p>{s.p}</p>
            </div>
          ))}
        </div>
      </Band>

      <PageClose
        title="Stay where you are. We’ll come to you."
        link={{ href: '/tour/sample', label: 'See the list it links to' }}
      />
      <Trademark />
      <JsonLd graph={pageGraph('/integrations/slack', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
