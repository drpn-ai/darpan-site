import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { useReveal } from '@/components/useReveal'
import { END, STOPS, TourPlayer } from '@/components/TourPlayer'
import { JsonLd } from '@/components/JsonLd'
import { NextPages, Trademark } from '@/components/sub/Sections'
import {
  ORG_ID,
  SITE_URL,
  pageGraph,
  pageHead,
} from '@/data/site'

const TITLE = 'Tour: Darpan in twelve stops, under four minutes — Darpan'
const DESCRIPTION =
  'A twelve-stop tour of Darpan in under four minutes: tell Builder how your business should run, then read the next morning’s list.'

// The video, with each stop as a Clip, so answer engines can cite the moment
// that answers a question ("key moments"). Upload date: when v10 went live.
const VIDEO = {
  '@type': 'VideoObject',
  '@id': `${SITE_URL}/tour#video`,
  name: 'Darpan tour: watch Darpan find every break',
  description: DESCRIPTION,
  thumbnailUrl: `${SITE_URL}/video/darpan-demo-wide.jpg`,
  contentUrl: `${SITE_URL}/video/darpan-demo.mp4`,
  embedUrl: `${SITE_URL}/tour`,
  uploadDate: '2026-12-01',
  duration: `PT${Math.floor(END / 60)}M${END % 60}S`,
  publisher: { '@id': ORG_ID },
  hasPart: STOPS.map((s, i) => ({
    '@type': 'Clip',
    name: s.p,
    startOffset: s.t,
    endOffset: STOPS[i + 1]?.t ?? END,
    // A media fragment on the file itself: browsers start playback there.
    url: `${SITE_URL}/video/darpan-demo.mp4#t=${s.t}`,
  })),
}

export const Route = createFileRoute('/tour/')({
  component: TourPage,
  head: () => pageHead('/tour', TITLE, DESCRIPTION),
})

function TourPage() {
  useReveal()
  return (
    <VlPage>
      <section className="vl-band is-plain" aria-labelledby="tour-heading">
        <div className="vl-wrap">
          <div className="vl-sec-head vl-tour-head" data-reveal>
            <span className="vl-kicker">Tour</span>
            <h1 className="vl-h2 is-line" id="tour-heading">
              Watch Darpan find every break.
            </h1>
            <p className="vl-lede">
              A break is one thing that didn’t line up between two systems. Pick a stop, or watch all
              twelve.
            </p>
          </div>
          <TourPlayer />
        </div>
      </section>
      <NextPages
        pages={[
          ['/agents/builder', 'The first half: how your words become the checks.'],
          ['/product/audit', 'The second half: how a break gets off the list.'],
          ['/tour/sample', 'Your turn: thirteen breaks you can open yourself.'],
        ]}
      />
      <PageClose
        title="See it on your own systems."
        link={{ href: '/integrations', label: 'See what it connects to' }}
      />
      <Trademark />
      <JsonLd
        graph={[
          ...pageGraph('/tour', TITLE, DESCRIPTION).map((node) =>
            node['@type'] === 'WebPage' ? { ...node, video: { '@id': VIDEO['@id'] } } : node,
          ),
          VIDEO,
        ]}
      />
    </VlPage>
  )
}
