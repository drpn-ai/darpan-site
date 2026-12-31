import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, Linked, NextPages, SectionDoors, SubHero, To } from '@/components/sub/Sections'
import { Trace } from '@/components/sub/Trace'
import { AgentFaces } from '@/components/agent/AgentFaces'
import { AGENTS } from '@/data/nav'
import { pageGraph, pageHead } from '@/data/site'

// The six agents that help with an audit. The audit has the brain (see the Audit
// page); an agent is a helper with one job. The app calls all of them "the
// agent"; the names here are for this site.
const TITLE = 'Six agents that help with your audit — Darpan'
const DESCRIPTION =
  'The audit finds what broke. Six software agents help with the rest: they write its checks, find out why an order broke and say what to do.'

export const Route = createFileRoute('/agents/')({
  component: AgentsPage,
  head: () => pageHead('/agents', TITLE, DESCRIPTION),
})

const SIX = {
  Builder: ['Turns a rule into a check.', 'Say how the work should go. It writes the check and waits for your yes.'],
  Scout: ['Gets ready for a sale.', 'It hears about a sale in a meeting, and asks before a check changes.'],
  Investigator: ['Finds out why an order broke.', 'It reads what each system knows about the order, and proposes a cause.'],
  Advisor: ['Says what to do about it.', 'It writes the next step, based on how your team fixed the last few like it.'],
  Reporter: ['Writes the morning message.', 'Two sentences in your chat, with the biggest problem first.'],
  Analyst: ['Answers your questions.', 'Ask about your orders in plain words, and get the rows back.'],
} as const

const FAQ = [
  { q: 'Can an agent change an order?', a: 'No. Darpan never changes a record. Your team still makes the fix, the way they do today.' },
  { q: 'Can an agent switch off a rule?', a: 'Not by itself. It can suggest that. Someone on your team has to approve it, and can undo it later.' },
  { q: 'Can they be wrong?', a: 'Yes. That’s why a rule, a cause or a next step stays a draft until someone on your team says yes. When an agent can’t tell, it says so.' },
  { q: 'Can I see what they did?', a: 'Yes. Every draft keeps a record of what was there before, what changed, who approved it and when.' },
  {
    q: 'What can they see about our customers?',
    a: 'From Shopify, they see nothing. From HotWax and NetSuite, they usually see the name on each order.',
  },
  {
    q: 'Which AI do they use?',
    a: 'Claude, made by Anthropic. Our Security page says what it gets to see.',
    links: [['Security page', '/security']],
  },
] as const satisfies ReadonlyArray<{ q: string; a: string; links?: ReadonlyArray<readonly [string, string]> }>

function AgentsPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/agents"
        title="The audit finds what broke. Agents help with the rest."
        lede={
          <>
            Each of the six has one job around <To page="/product/audit">your audit</To>, from writing its checks to saying what to do about a break, which is one thing that didn’t line up. You approve every change.
          </>
        }
        link={{ href: '/tour', label: 'Watch the tour' }}
      >
        <AgentFaces />
      </SubHero>

      <Band id="six" kicker="Meet them" title="Here is what each one does.">
        <SectionDoors section={AGENTS} say={SIX} />
      </Band>

      <Band id="who" kicker="Who decides" title="Rules check. Agents explain. You decide.">
        <div className="vl-who">
          <div className="vl-who-cell" data-reveal>
            <span className="k">Rules check</span>
            <p>Every order is compared by fixed rules, so the same order gets the same answer every time.</p>
            <span className="vl-who-foot">every order, every morning</span>
          </div>
          <div className="vl-who-cell" data-reveal>
            <span className="k">Agents explain</span>
            <p>They read the evidence behind a break, propose a cause, and draft what to do about it.</p>
            <span className="vl-who-foot">up to 25 new breaks each morning</span>
          </div>
          <div className="vl-who-cell" data-reveal>
            <span className="k">You decide</span>
            <p>A new rule, a cause or a next step stays a draft until somebody you’ve chosen says yes.</p>
            <span className="vl-who-foot">one yes, and you can undo it</span>
          </div>
        </div>
      </Band>

      <Band
        id="weekend"
        kicker="All six at work"
        title="One sale weekend, six jobs."
        lede="Marketing gives away shipping for three days. Here’s what each agent does."
      >
        <Trace
          tall
          stops={[
            {
              when: 'Tuesday, 3:00 pm',
              where: <To page="/agents/scout" />,
              what: 'Hears “free shipping, Friday to Sunday” in a planning meeting. Once orders ship for free, it asks if your checks should expect that.',
            },
            {
              when: 'Friday, 10:00 am',
              where: <To page="/agents/builder" />,
              what: 'You say every engraving should reach NetSuite as written. It writes the check, and you approve it.',
            },
            {
              when: 'Monday, 6:02 am',
              where: <To page="/agents/reporter" />,
              what: 'Sends two sentences. Thirteen things broke on Sunday, and one billing run that stopped early is behind four of them.',
              state: 'open',
            },
            {
              when: '6:05 am',
              where: <To page="/agents/investigator" />,
              what: 'One order shipped, but NetSuite says it’s out of stock. It proposes a cause: the stock count is wrong.',
            },
            {
              when: '9:00 am',
              where: <To page="/agents/advisor" />,
              what: 'The warehouse says yes, that’s why. The next step is drafted: correct the stock, then mark it shipped and bill it.',
            },
            {
              when: '4:00 pm',
              where: <To page="/agents/analyst" />,
              what: 'Finance asks how much shipped on Sunday without an invoice. Five orders, $644.85.',
              state: 'closed',
            },
          ]}
        />
      </Band>

      <Band id="plain" kicker="Questions" title="Short answers.">
        <dl className="vl-faq" data-reveal>
          {FAQ.map((f) => (
            <div key={f.q}>
              <dt>{f.q}</dt>
              <dd>
                <Linked text={f.a} links={'links' in f ? f.links : undefined} />
              </dd>
            </div>
          ))}
        </dl>
      </Band>

      <NextPages
        pages={[
          ['/security', 'What Darpan reads, where it’s kept, and who can see it.'],
          ['/product/audit', 'The morning list the agents help with, and how it’s made.'],
          ['/integrations/claude', 'Ask Darpan from Claude Code, Codex, Gemini CLI or Cursor.'],
        ]}
      />
      <PageClose
        title="Your first audit comes with six helpers."
        link={{ href: '/tour', label: 'Watch the four-minute tour' }}
      />
      <JsonLd graph={pageGraph('/agents', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
