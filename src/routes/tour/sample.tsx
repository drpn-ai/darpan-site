import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Kicker, NextPages, To, Trademark } from '@/components/sub/Sections'
import { Board } from '@/components/sample/Board'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'A sample morning: thirteen breaks you can open — Darpan'
const DESCRIPTION =
  'One morning’s list at Eighth House, a jewelry brand we made up: 195 orders and thirteen breaks, each with its fix and its team. No email needed.'

export const Route = createFileRoute('/tour/sample')({
  component: SamplePage,
  head: () => pageHead('/tour/sample', TITLE, DESCRIPTION),
})

function SamplePage() {
  useReveal()
  return (
    <VlPage>
      <section className="vl-band is-plain vl-sample" aria-labelledby="page-heading">
        <div className="vl-wrap">
          <div className="vl-sec-head" data-reveal>
            <Kicker page="/tour/sample" />
            <h1 className="vl-h2 is-line" id="page-heading">
              Open one morning’s list.
            </h1>
            <p className="vl-lede">
              It’s 6:00 am on Cyber Monday at Eighth House, a jewelry brand we made up. It sells on Shopify, ships with
              HotWax and keeps its books in NetSuite.
            </p>
            <p className="vl-lede">
              The kinds of breaks are the ones we see all the time. Thirteen at once is a bad morning.
            </p>
          </div>
          <Board />
          <p className="vl-ww-foot" data-reveal>
            Two of Darpan’s agents did this: <To page="/agents/investigator" /> suggests each cause, and{' '}
            <To page="/agents/advisor" /> writes each “Do this.” Would you rather watch?{' '}
            <To page="/tour">The tour takes four minutes</To>.
          </p>
        </div>
      </section>

      <NextPages
        pages={[
          ['/product/audit', 'How a list like this is made, from your own rules.'],
          ['/integrations/slack', 'Get a list like this in the room where your team talks.'],
          ['/integrations', 'Connect the systems you have, and get a list of your own.'],
        ]}
      />
      <PageClose
        title="Your own list, a day after you connect."
        link={{ href: '/integrations', label: 'See what it connects to' }}
      />
      <Trademark />
      <JsonLd graph={[...pageGraph('/tour/sample', TITLE, DESCRIPTION)]} />
    </VlPage>
  )
}
