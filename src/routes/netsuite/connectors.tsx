import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SplitBand, SubHero, To, Trademark } from '@/components/sub/Sections'
import { Table } from '@/components/sub/Table'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'See what your connector never saw — Darpan'
const DESCRIPTION =
  'A connector lists the orders it tried and couldn’t post. One it never picked up leaves no error. See how to find both, and keep the connector you have.'

export const Route = createFileRoute('/netsuite/connectors')({
  component: ConnectorPage,
  head: () => pageHead('/netsuite/connectors', TITLE, DESCRIPTION),
})

function TwoLists() {
  return (
    <div className="vl-two" role="img" aria-label="Your connector’s list has two orders on it, 8H-24206 and 8H-24251, both with a discount item not found. Darpan’s list has the same two and a third, 8H-24230, which the connector never tried because its payment was still pending. The connector shows no error for it.">
      <div>
        <span className="vl-two-k">Your connector</span>
        <span className="vl-two-row">8H-24206 <i>Discount item not found</i></span>
        <span className="vl-two-row">8H-24251 <i>Discount item not found</i></span>
        <span className="vl-two-row is-none"><i>No error</i></span>
      </div>
      <div>
        <span className="vl-two-k">Darpan</span>
        <span className="vl-two-row">8H-24206 <i>Discount item not found</i></span>
        <span className="vl-two-row">8H-24251 <i>Discount item not found</i></span>
        <span className="vl-two-row is-new">8H-24230 <i>Never tried. Its payment was still pending.</i></span>
      </div>
    </div>
  )
}

function ConnectorPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/netsuite/connectors"
        title="See what your connector never saw."
        lede="The connector you have stays. It lists the orders it tried and couldn’t post, and Darpan also finds the ones it never picked up."
        facts={[
          { k: 'Your connector', p: 'stays as it is' },
          { k: 'Every order', p: 'checked, even unsent' },
          { k: 'Read-only', p: 'changes no record' },
        ]}
      >
        <TwoLists />
      </SubHero>

      <SplitBand
        id="silence"
        kicker="No error, no order"
        title="How an order gets skipped."
        lede={[
          'None of these is a fault. The connector did what its settings told it to, so it had nothing to report.',
          <>
            Darpan starts from Shopify instead. It takes <To page="/integrations/shopify">every order there</To>, and looks for
            it in NetSuite.
          </>,
        ]}
        visual={
          <ul className="vl-limits">
            <li>
              <h3>It was paid later</h3>
              <p>The connector picks up paid orders. This one was still pending when it looked, and it didn’t look again.</p>
            </li>
            <li>
              <h3>It was changed later</h3>
              <p>The connector reads orders placed after a set date. If you edit an older one, the connector never sees the change.</p>
            </li>
            <li>
              <h3>The connector was paused</h3>
              <p>On Monday it started again, from Monday’s orders. The weekend’s were never picked up.</p>
            </li>
            <li>
              <h3>It came from a new store</h3>
              <p>
                The pop-up opened on Saturday. Its sales were in Shopify, but the connector wasn’t set up to read the new store yet.
              </p>
            </li>
          </ul>
        }
      />

      <Band id="ways" kicker="Other ways to check" title="Where to look for a missing order.">
        <Table
          caption="Five ways to check that orders are in NetSuite"
          head={['Where you look', 'What it does well', 'Where it stops']}
          rows={[
            ['The error list', 'Is the first to know, and can send the order again.', 'It lists only what it tried.'],
            ['A saved search', 'Finds an order stuck inside NetSuite, for free.', 'An order that didn’t arrive isn’t in it.'],
            ['A script', 'Does the whole job, exactly your way.', 'Someone has to keep it working when Shopify or NetSuite changes.'],
            [
              <To page="/integrations/claude">Claude or ChatGPT</To>,
              'Follows one order from start to finish.',
              'It can’t point out the orders nobody would know to ask about.',
            ],
            [
              <To page="/product/audit">Darpan</To>,
              'Checks every order in both, each morning.',
              'It never changes a record. The fix stays with you.',
            ],
          ]}
        />
        <p className="vl-ww-foot" data-reveal>
          If you already have a script that does this, and someone who looks after it, keep it.
        </p>
      </Band>

      <Band
        id="dates"
        kicker="When it changes"
        title="Three changes to ask your connector’s maker about."
        lede={
          <>
            Each can mean a new sign-in or a rebuilt connector. The morning after yours changes,{' '}
            <To page="/netsuite/go-live">count the orders on both sides</To>.
          </>
        }
      >
        <ol className="vl-dates">
          <li data-reveal>
            <span className="d">April 1, 2027</span>
            <span className="t">Shopify refuses old tokens.</span>
            <span className="p">These are the tokens that never expire. Public apps still using them leave its App Store on January 1. This doesn’t apply to custom apps.</span>
          </li>
          <li data-reveal>
            <span className="d">NetSuite 2027.1</span>
            <span className="t">No new token-based integrations.</span>
            <span className="p">Oracle’s tentative end for the ones you have is 2028.2. Darpan signs in another way, with OAuth 2.0.</span>
          </li>
          <li data-reveal>
            <span className="d">NetSuite 2028.2</span>
            <span className="t">SOAP is switched off.</span>
            <span className="p">Every release until then drops its oldest version too, so an older connector can stop sooner. Ask which version yours uses.</span>
          </li>
        </ol>
        <p className="vl-demo-fine" data-reveal>
          From{' '}
          <a href="https://shopify.dev/changelog/migrate-to-expiring-offline-access-tokens-before-january-2027">
            Shopify’s changelog
          </a>
          , and Oracle’s notes on{' '}
          <a href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_158921905537.html">
            token-based authentication
          </a>{' '}
          and{' '}
          <a href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_2104046421.html">
            SOAP
          </a>
          . Checked December 29, 2026. NetSuite upgrades each account on its own day. Yours is in the New Release portlet
          on your home page.
        </p>
      </Band>

      <NextPages
        pages={[
          ['/integrations/claude', 'Five questions to ask in a chat, and where a daily check takes over.'],
          ['/netsuite/orders', 'For the orders that did arrive, and then stopped on the way.'],
          ['/netsuite/go-live', 'Show that a new connector caught every order from day one.'],
        ]}
      />
      <PageClose
        title="Find the orders your connector never mentions."
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <Trademark />
      <JsonLd graph={pageGraph('/netsuite/connectors', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
