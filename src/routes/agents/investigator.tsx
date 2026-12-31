import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SplitBand, SubHero, To } from '@/components/sub/Sections'
import { CauseCard } from '@/components/sub/Pictures'
import { TeachScene } from '@/components/agent/AgentScenes'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'Investigator: finds out why an order broke — Darpan'
const DESCRIPTION =
  'When a break has no known cause, Darpan’s Investigator reads the evidence and proposes one. Say yes once, and every break like it is explained.'

export const Route = createFileRoute('/agents/investigator')({
  component: InvestigatorPage,
  head: () => pageHead('/agents/investigator', TITLE, DESCRIPTION),
})

function InvestigatorPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/agents/investigator"
        title="It finds out why an order broke."
        lede="A break is one thing that didn’t line up, and your team has seen most kinds before. When a new one turns up, Investigator proposes a cause."
        facts={[
          { k: 'Reads records', p: 'in each system' },
          { k: 'Drafts a cause', p: 'for what went wrong' },
          { k: 'You approve it', p: 'before it’s used' },
        ]}
      >
        <CauseCard />
        <p className="vl-demo-fine">Try it: answer yes or no.</p>
      </SubHero>

      <Band
        id="kinds"
        kicker="When a break is new"
        title="Sometimes it says “I can’t tell.”"
        lede={
          <>
            Investigator starts when the morning’s <To page="/product/audit">list</To> is ready, and looks at up to 25
            breaks with no known cause. Any others stay on the list, marked unexplained.
          </>
        }
      >
        <div className="vl-caps is-four">
          {[
            { k: 'We know this one', p: 'The break looked new, but it fits a cause your team already gave. Investigator says which one.' },
            { k: 'This is new', p: 'Investigator proposes a cause, shows what it read, and counts the breaks that cause would explain.' },
            { k: 'I need one more fact', p: 'Investigator says what to look up and where. One short answer from your team settles it.' },
            { k: 'I can’t tell', p: 'The break stays unexplained until somebody who knows says why it happened.' },
          ].map((s) => (
            <div className="vl-cap" key={s.k} data-reveal>
              <div className="k">{s.k}</div>
              <p>{s.p}</p>
            </div>
          ))}
        </div>
      </Band>

      <SplitBand
        id="learn"
        kicker="Learns from your team"
        title="Explain a break once, and Darpan remembers."
        lede={[
          'When Investigator can’t tell, it asks. Somebody who knows answers, and that answer becomes a cause for every order like it.',
          'The answer is written beside the break, so the whole team has it, even in a week when that person is away.',
        ]}
        flip
        visual={<TeachScene />}
      />

      <SplitBand
        id="never"
        kicker="What it never does"
        title="A break stays until it’s fixed."
        lede={[
          'The cause stays next to the break until Darpan sees the order fixed.',
          <>
            Once you know why, <To page="/agents/advisor" /> drafts what to do about it.
          </>,
        ]}
        visual={
          <ul className="vl-limits">
            <li>
              <h3>It never changes a record</h3>
              <p>Your team still makes the fix, the way they do today.</p>
            </li>
            <li>
              <h3>It never closes a break</h3>
              <p>Only a check that finds the record fixed can do that.</p>
            </li>
            <li>
              <h3>It never teaches itself</h3>
              <p>A person approves each cause, and Darpan keeps their name and the time.</p>
            </li>
          </ul>
        }
      />

      <NextPages
        pages={[
          ['/agents/advisor', 'Once you know why an order broke, Advisor says what to do about it.'],
          ['/product/audit', 'The list where the causes show up, and who gets it.'],
          ['/tour/sample', 'Thirteen breaks with their eight causes, ready to open.'],
        ]}
      />
      <PageClose
        title="Answer it once, and it stays answered."
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <JsonLd graph={pageGraph('/agents/investigator', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
