import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SplitBand, SubHero, To } from '@/components/sub/Sections'
import { keep } from '@/components/sub/keep'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'Advisor: the next step, based on your team’s last fixes — Darpan'
const DESCRIPTION =
  'When an order breaks, Darpan’s Advisor writes what to do next, based on how your team fixed the last few like it. A person approves each step.'

export const Route = createFileRoute('/agents/advisor')({
  component: AdvisorPage,
  head: () => pageHead('/agents/advisor', TITLE, DESCRIPTION),
})

function AdvisorPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/agents/advisor"
        title="The next step, based on how your team fixed it before."
        lede={
          <>
            <To page="/agents/investigator" /> tells you why an order broke. Advisor looks at your last few fixes, and
            writes the next step. Your team still makes the fix.
          </>
        }
        facts={[
          { k: 'Reads fixes', p: 'your last few' },
          { k: 'Drafts a step', p: 'to fix the order' },
          { k: 'You say yes', p: 'or turn it down' },
        ]}
      >
        <div
          className="vl-find is-short"
          role="img"
          aria-label="Original order not marked shipped. Do this: mark order 8H-23237 as shipped in NetSuite, then add the return and the new order. For ops. Based on how the last three like it were fixed."
        >
          <div className="vl-find-top">
            <span className="vl-find-cause">Original order not marked shipped</span>
            <span className="vl-verdict drift">new today</span>
          </div>
          <dl className="vl-find-next">
            <div className="is-do">
              <dt>Do this</dt>
              <dd>{keep('Mark order 8H-23237 as shipped in NetSuite, then add the return and the new order.')}</dd>
            </div>
            <div>
              <dt>For</dt>
              <dd>ops</dd>
            </div>
            <div>
              <dt>Based on</dt>
              <dd>how the last 3 like it were fixed</dd>
            </div>
          </dl>
        </div>
      </SubHero>

      <Band
        id="yours"
        kicker="One break, two answers"
        title="Good advice depends on how you work."
        lede="A customer cancels half an order after the other half has shipped."
      >
        <div className="vl-mv" data-reveal>
          <div className="vl-mv-cell move">
            <span className="k">A quick answer</span>
            <h3>“Cancel the order in NetSuite.”</h3>
            <p>Half of it is already on its way. Canceling the whole order would lose a sale that did happen.</p>
          </div>
          <div className="vl-mv-cell verify">
            <span className="k">What Advisor says</span>
            <h3>“Close the line that never shipped.”</h3>
            <p>That’s how your team fixed the last three. The half that shipped still gets billed.</p>
          </div>
        </div>
      </Band>

      <SplitBand
        id="facts"
        kicker="On the same card"
        title="The facts you need are already there."
        lede={[
          'Each kind of problem depends on different facts. When an order was both shipped and canceled, what matters is which came first.',
          'Advisor puts up to four facts from your records on the card, so you don’t have to open two systems to read one date.',
        ]}
        flip
        visual={
          <div
            className="vl-find is-short"
            role="img"
            aria-label="Canceled after it shipped. Shipped Tuesday 2:20 pm. Canceled seven hours later, in Shopify. Billed, yes, in NetSuite. Refunded, not yet. Do this: ask for the package back, then refund it. For ops."
          >
            <div className="vl-find-top">
              <span className="vl-find-cause">Canceled after it shipped</span>
              <span className="vl-verdict drift">new today</span>
            </div>
            <dl className="vl-find-next">
              {[
                ['Shipped', 'Tuesday, 2:20 pm'],
                ['Canceled', '7 hours later, in Shopify'],
                ['Billed', 'yes, in NetSuite'],
                ['Refunded', 'not yet'],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
              <div className="is-do">
                <dt>Do this</dt>
                <dd>Ask for the package back, then refund it.</dd>
              </div>
              <div>
                <dt>For</dt>
                <dd>ops</dd>
              </div>
            </dl>
          </div>
        }
      />

      <SplitBand
        id="first"
        kicker="A problem it hasn’t seen"
        title="The first time, you help it get the step right."
        lede={[
          'With no past fix to go by, Advisor drafts a step from what the records show. You say yes, change a word, or turn it down.',
          'If you turn it down and say why, Advisor reads your reason before it writes the next draft.',
        ]}
        visual={
          <div
            className="vl-scene"
            role="img"
            aria-label="Advisor drafts: send this sale to HotWax from Shopify. You turn it down and say store sales are sent from the register. Its next draft: connect the register, then send the sale."
          >
            <div className="vl-chat-agent">
              <span className="vl-msg-meta">Advisor’s first draft</span>
              Send this sale to HotWax from Shopify.
            </div>
            <div className="vl-chat-you">
              <span className="vl-msg-meta">You, turning it down</span>
              Store sales are sent from the register.
            </div>
            <div className="vl-chat-agent">
              <span className="vl-msg-meta">Its next draft</span>
              Connect the register, then send the sale.
            </div>
          </div>
        }
      />

      <NextPages
        pages={[
          ['/agents/investigator', 'It suggests the cause that Advisor starts from.'],
          ['/product/insight', 'Ask which breaks have been open longest, and get it every week.'],
          ['/product/audit', 'The morning list, with a next step under each break.'],
        ]}
      />
      <PageClose
        title="Whoever opens the list knows the next step."
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <JsonLd graph={pageGraph('/agents/advisor', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
