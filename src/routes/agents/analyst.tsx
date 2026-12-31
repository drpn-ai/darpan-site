import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SplitBand, SubHero, To } from '@/components/sub/Sections'
import { QuestionCard } from '@/components/sub/Pictures'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'Analyst: ask your orders a question — Darpan'
const DESCRIPTION =
  'Ask about your orders in plain words, and get the rows Darpan read this morning. If a question could mean two things, Darpan’s Analyst asks which one.'

export const Route = createFileRoute('/agents/analyst')({
  component: AnalystPage,
  head: () => pageHead('/agents/analyst', TITLE, DESCRIPTION),
})

const QUESTIONS = [
  { k: 'Finance', q: 'How much did we refund this week that isn’t in NetSuite?' },
  { k: 'Ops', q: 'Which breaks have been open longest, and who has them?' },
  { k: 'Warehouse', q: 'What shipped yesterday that NetSuite still calls backordered?' },
  { k: 'Stores', q: 'Which store has the most sales missing from NetSuite?' },
  { k: 'Leadership', q: 'Are we closing breaks faster than last month?' },
  { k: 'Customer care', q: 'Which exchanges are waiting for the customer’s package?' },
] as const

function AnalystPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/agents/analyst"
        title="Ask your orders a question."
        lede="Type it in plain words. The answer comes back as rows, from the orders Darpan read this morning."
        facts={[
          { k: 'Reads only', p: 'your field names' },
          { k: 'Writes a search', p: 'from your question' },
          { k: 'Brings rows', p: 'back to you' },
        ]}
      >
        <QuestionCard />
      </SubHero>

      <Band id="questions" kicker="Who asks what" title="Questions you can ask it.">
        <ul className="vl-sentences">
          {QUESTIONS.map((x) => (
            <li key={x.k} data-reveal>
              <span>
                <span className="vl-sentences-k">{x.k}</span>
                <span className="vl-sentences-s">{x.q}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="vl-ww-foot" data-reveal>
          Do you ask the same question every Friday? Save it as an <To page="/product/insight">insight</To>, and Darpan sends you the answer.
        </p>
      </Band>

      <SplitBand
        id="asks"
        kicker="When it isn’t sure"
        title="It asks before it answers."
        lede={[
          'A question can mean two things. Analyst finds out which one you meant, so nobody takes the wrong number into a meeting.',
          'If none of your checks read what you’re asking about, Analyst says so, and suggests one that would.',
        ]}
        flip
        visual={
          <div
            className="vl-scene"
            role="img"
            aria-label="You ask how many returns came in last week. Analyst asks whether you mean returns customers asked for or packages that came back. You say the packages. The answer: 11 packages, $968.00, and a file with every row."
          >
            <div className="vl-chat-you">How many returns last week?</div>
            <div className="vl-chat-agent">Returns customers asked for, or packages that came back?</div>
            <div className="vl-chat-you">The packages.</div>
            <span className="vl-once-box is-keep">
              <span className="k">11 packages, $968.00</span>
              <span className="v">and a file with every row</span>
            </span>
          </div>
        }
      />

      <SplitBand
        id="sees"
        kicker="What it sees"
        title="It turns your question into a search."
        link={{ href: '/security', label: 'What Darpan reads, and where it stays' }}
        lede={[
          'Analyst knows the names of the fields Darpan has read, such as ship date and total, and writes a search on them.',
          'Darpan runs it on the records your audits have kept, and the rows come straight to you. Analyst learns only how many rows there were. It never sees your orders.',
        ]}
        visual={
          <div
            className="vl-once"
            role="img"
            aria-label="You ask in plain words. Analyst sees only the field names. Darpan searches the records it kept. You get two rows and a file."
          >
            <span className="vl-once-box">
              <span className="k">You</span>
              <span className="v">ask in plain words</span>
            </span>
            <span className="vl-once-arrow" />
            <span className="vl-once-box">
              <span className="k">Analyst</span>
              <span className="v">sees only the field names</span>
            </span>
            <span className="vl-once-arrow" />
            <span className="vl-once-box is-keep">
              <span className="k">Darpan</span>
              <span className="v">searches the records it kept</span>
            </span>
            <span className="vl-once-arrow" />
            <span className="vl-once-box">
              <span className="k">You</span>
              <span className="v">2 rows, and a file</span>
            </span>
          </div>
        }
      />

      <NextPages
        pages={[
          ['/product/insight', 'Save a question, and the answer sends itself.'],
          ['/integrations/claude', 'Ask from Claude Code, Codex, Gemini CLI or Cursor.'],
          ['/product/audit', 'The morning list these answers come from.'],
        ]}
      />
      <PageClose
        title="What would you ask first?"
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <JsonLd graph={pageGraph('/agents/analyst', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
