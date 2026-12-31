import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SplitBand, SubHero, To } from '@/components/sub/Sections'
import { CauseList, Recording } from '@/components/sub/Pictures'
import { Caps, Questions, TwoStories } from '@/components/sub/TwoStories'
import { Finding } from '@/components/sub/Finding'
import { Table } from '@/components/sub/Table'
import { BrainNet } from '@/components/agent/BrainNet'
import { BREAKS, RULES, breakById } from '@/data/eighth-house'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'Audit: know what broke overnight, from one list — Darpan'
const DESCRIPTION =
  'You don’t have to open three systems to know if yesterday went well. Every morning, Darpan lists what broke, what to do and which team should do it.'

export const Route = createFileRoute('/product/audit')({
  component: AuditPage,
  head: () => pageHead('/product/audit', TITLE, DESCRIPTION),
})

/** Monday, November 30, told twice. The thirteen breaks are in eighth-house. */
const MONDAY = [
  {
    k: 'Without an audit',
    rows: [
      ['8:30 am', 'You open Shopify, HotWax and NetSuite. Nothing looks wrong.'],
      ['9:15 am', 'A customer asks why their exchange hasn’t arrived.'],
      ['11:00 am', 'You find out NetSuite never got it, and wonder what else it missed.'],
    ],
    end: 'You’ve found one. You don’t know if there are more.',
  },
  {
    k: 'With an audit',
    good: true,
    rows: [
      ['6:00 am', 'Darpan checks Sunday’s orders in all three systems.'],
      ['8:30 am', 'You open one list, and that exchange is on it with twelve others.'],
      ['8:40 am', 'Each team has its own part of the list, and starts fixing.'],
    ],
    end: 'You know about all thirteen before a customer asks.',
  },
] as const

const SAVES = [
  { k: 'The morning search', p: 'Nobody has to open every system to find out if yesterday went well.' },
  { k: 'Finding who fixes it', p: 'Each break already names the team, so it doesn’t have to go around the office first.' },
  { k: 'The month-end pile', p: 'You fix one order while everyone still remembers it, not a hundred of them on the last day.' },
] as const

const QUESTIONS = [
  {
    q: 'Do we have to write the rules?',
    a: 'You say what should happen, and Darpan’s Builder agent drafts the check for you to approve. If you’re not sure where to start, copy one of our twelve examples.',
    links: [['our twelve examples', '/netsuite/rules']],
  },
  {
    q: 'Will it slow our systems down?',
    a: 'It’s built not to. Darpan asks each question once, keeps the answer, and uses it for every rule. At one brand, that saved about 1,500 repeat questions in a morning.',
  },
  {
    q: 'How does everyone get the list?',
    a: 'Everyone who can open the list gets it by email, and you can add others. It can go to a Slack or Google Chat room too.',
    links: [['Slack or Google Chat', '/integrations/slack']],
  },
] as const

function AuditPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/product/audit"
        title="Know what broke overnight without opening three systems."
        lede="Darpan reads yesterday’s orders and refunds before you’re in. You open one list of what broke, and see who should fix each one."
        link={{ href: '/tour/sample', label: 'Open these thirteen' }}
        facts={[
          { k: 'One list', p: 'for all your systems' },
          { k: 'Every break', p: 'has a team' },
          { k: 'Your rules', p: 'in your own words' },
        ]}
      >
        <CauseList />
      </SubHero>

      <Band id="monday" title="What does a Monday look like?" lede="This is the morning after a sale weekend at Eighth House.">
        <TwoStories stories={MONDAY} />
      </Band>

      <Band id="saves" title="What you won’t have to do anymore.">
        <Caps items={SAVES} />
      </Band>

      <SplitBand
        id="open"
        title="Each one tells you what to do next."
        lede={[
          'A customer used a 20 percent code, and Shopify took off $71.60. The code never reached HotWax, the order system, so it still has the full price.',
          'The break names the team that should act, and what Darpan will look for before it counts as fixed.',
          <>
            When nobody knows why something broke, two of Darpan’s agents take over:{' '}
            <To page="/agents/investigator" /> suggests a cause, and <To page="/agents/advisor" /> suggests the next step.
          </>,
        ]}
        flip
        visual={<Finding item={breakById('8H-24656')} />}
      />

      <Band
        id="rules"
        title="You decide what counts as broken."
        lede={
          <>
            Say each rule your way, and Darpan’s <To page="/agents/builder" /> agent turns it into a check. You decide how soon
            its breaks should be fixed.
          </>
        }
      >
        <Table
          caption="Seven rules and what each found this morning"
          head={['The rule', 'Read', 'Fix it', 'Breaks']}
          nums={[3]}
          tight
          rows={RULES.map((r) => {
            const n = BREAKS.filter((b) => b.rule === r.id).length
            return [r.text, r.read, r.due, <span className={n ? 'vl-n is-open' : 'vl-n'}>{n || 'None'}</span>]
          })}
        />
      </Band>

      <SplitBand
        id="brain"
        title="One brain checks them all."
        lede={[
          'It puts everything your systems know about an order in one place, and checks all your rules against that.',
          'When it works out why an order broke, every rule that reads the order knows, so you never get two reasons for one problem.',
        ]}
        visual={<BrainNet />}
      />

      <Band id="shrinks" title="It stays on the list until it’s fixed.">
        <div className="vl-caps" data-reveal>
          <div className="vl-cap">
            <div className="k">Fixed</div>
            <p>Someone corrects the record in NetSuite. The next audit sees it there and closes the break.</p>
          </div>
          <div className="vl-cap">
            <div className="k">Waiting on someone</div>
            <p>Leave a note, and the break is counted separately. If it’s still broken in five days, it’s back on the list.</p>
          </div>
          <div className="vl-cap">
            <div className="k">Can’t wait until tomorrow</div>
            <p>Ask Darpan to look again now. It reads that one record and tells you what it found.</p>
          </div>
        </div>
      </Band>

      <SplitBand
        id="honest"
        title="Can you trust an empty list?"
        lede="If NetSuite was down at six in the morning, an empty list could look like good news. So each rule says how its check went."
        visual={
          <ul className="vl-limits">
            <li>
              <h3>Ran</h3>
              <p>It read everything it needed. If something isn’t on the list, it followed this rule.</p>
            </li>
            <li>
              <h3>Partial</h3>
              <p>It couldn’t read some records. Those stay as they were, and nothing closes on a guess.</p>
            </li>
            <li>
              <h3>Not checked this morning</h3>
              <p>It didn’t run. The list says so, in the place where that rule’s breaks would be.</p>
            </li>
          </ul>
        }
      />

      <Band id="recorded" title="The same thirteen, in the app.">
        <div className="vl-reels is-one">
          <Recording
            name="audit-list"
            seconds={49}
            label="A recording of the audit page: seven rules, thirteen breaks, and each break listed under its cause"
            caption="The list, 49 seconds. The app calls a break a finding, and a rule a statement."
          />
        </div>
      </Band>

      <Band id="questions" title="What you might ask first.">
        <Questions items={QUESTIONS} />
      </Band>

      <NextPages
        pages={[
          ['/product/run', 'One question about two systems, whenever you want to ask it.'],
          ['/agents/reporter', 'The message that tells you the list is ready.'],
          ['/netsuite', 'What an audit looks for between Shopify and your books.'],
        ]}
      />
      <PageClose
        title="By Tuesday, the list is down to four."
        link={{ href: '/tour/sample', label: 'Open both mornings' }}
      />
      <JsonLd graph={pageGraph('/product/audit', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
