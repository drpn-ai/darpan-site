import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SplitBand, SubHero, To } from '@/components/sub/Sections'
import { DraftCard, Recording } from '@/components/sub/Pictures'
import { Table } from '@/components/sub/Table'
import { AgentChat } from '@/components/agent/AgentScenes'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'Builder: say the rule, and it writes the check — Darpan'
const DESCRIPTION =
  'Describe a rule. Darpan’s Builder drafts the check, shows you what will change, and waits for your yes. Watch it work.'

export const Route = createFileRoute('/agents/builder')({
  component: BuilderPage,
  head: () => pageHead('/agents/builder', TITLE, DESCRIPTION),
})

function BuilderPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/agents/builder"
        title="Tell it a rule. It writes the check."
        lede="Say how the work should go. Builder writes the check, shows you what will change, and waits for your yes."
        link={{ href: '#recorded', label: 'Watch it build an audit' }}
        facts={[
          { k: 'Reads your rule', p: 'in your own words' },
          { k: 'Writes a check', p: 'as a draft' },
          { k: 'You approve it', p: 'before it’s used' },
        ]}
      >
        <DraftCard />
        <p className="vl-demo-fine">Try it: press Approve or Reject.</p>
      </SubHero>

      <Band id="steps" kicker="How it goes" title="What happens after you tell it a rule.">
        <div className="vl-caps is-four">
          {[
            { k: 'Say it', p: 'Tell Darpan what to check, in your own words.' },
            { k: 'Read the draft', p: 'See what will change, and which team gets it.' },
            { k: 'Say yes', p: 'Nothing changes until you approve it. If the draft isn’t right, ask for another one. You can also undo a change later.' },
            {
              k: 'See it work',
              p: (
                <>
                  Tomorrow’s <To page="/product/audit">audit</To> uses the new rule, and shows how many problems it found.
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
        <p className="vl-ww-foot" data-reveal>
          Some rules last only a few days, like free shipping during a sale. <To page="/agents/scout">Scout</To> listens for those, and drafts the change for you.
        </p>
      </Band>

      <Band
        id="sentences"
        kicker="What Builder needs to know"
        title="Start with what’s on your mind."
        lede="To write a rule, Builder needs three things: which record to check, what happened to it, and where it should be. If it needs more from you, it asks before it writes."
      >
        <Table
          caption="Three requests, and the rule each one becomes"
          head={['What you start with', 'The rule, once Builder has the details']}
          rows={[
            ['Make sure returns are okay.', 'Every return refunded in Shopify has a credit memo in NetSuite.'],
            ['Exchanges should work.', 'Every exchange in Shopify is in NetSuite the next morning.'],
            ['Watch the big orders.', 'Every order over $500 ships from HotWax within two days.'],
          ]}
        />
        <p className="vl-ww-foot" data-reveal>
          Not sure where to start? Copy the wording of one of these{' '}
          <To page="/netsuite/rules">twelve rules between Shopify and NetSuite</To>, and Builder drafts it for you.
        </p>
      </Band>

      <SplitBand
        id="splits"
        kicker="Two rules in one sentence"
        title="Tell it two rules at once, and it writes two checks."
        lede={[
          'One can go wrong while the other is fine. With a check for each, you always know which one it was.',
          'Builder also suggests a related rule that’s easy to miss. You decide if you want it.',
        ]}
        flip
        visual={<AgentChat />}
      />

      <Band
        id="recorded"
        kicker="A recording"
        title="Watch it build an audit from a conversation."
        lede="An empty audit, a few sentences, and a yes to each draft."
      >
        <div className="vl-reels is-one">
          <Recording
            name="agent-writes-checks"
            seconds={101}
            label="A recording of Builder drafting an audit’s rules from a conversation, with each one approved by a person"
            caption="1 minute 41 seconds. In the app, a rule is called a statement, and a problem it finds is called a finding."
          />
        </div>
      </Band>

      <NextPages
        pages={[
          ['/netsuite/rules', 'Twelve rules you can copy, between Shopify and NetSuite.'],
          ['/agents/investigator', 'When nobody knows why something broke, it suggests a cause.'],
          ['/product/audit', 'The morning list that your approved rules produce.'],
        ]}
      />
      <PageClose title="Which rule would you start with?" link={{ href: '/tour/sample', label: 'Open a sample morning' }} />
      <JsonLd graph={pageGraph('/agents/builder', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
