import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
// Fonts are served from drpn.ai itself, never Google Fonts: a visitor's IP goes to no third party (privacy page).
import '@fontsource/atkinson-hyperlegible/400.css'
import '@fontsource/atkinson-hyperlegible/700.css'
import '@fontsource/ibm-plex-sans/400.css'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/patrick-hand/400.css'
import '../styles.css'
import '../styles.operational.css'
import { AnalyticsNotice } from '@/components/AnalyticsNotice'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#F4F2EC' },
      {
        title: 'Darpan — daily order reconciliation for ops teams',
      },
      {
        name: 'description',
        content:
          'Daily order reconciliation for ops teams. Every day, Darpan lists orders, returns and refunds that missed Shopify, your OMS or NetSuite, and who fixes each.',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Darpan' },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:image', content: 'https://drpn.ai/og-card-v3.png' },
      { property: 'og:image:width', content: '2400' },
      { property: 'og:image:height', content: '1260' },
      { property: 'og:image:alt', content: 'Every sync says it worked. Darpan checks that it did.' },
      { name: 'twitter:image', content: 'https://drpn.ai/og-card-v3.png' },
      { name: 'twitter:image:alt', content: 'Every sync says it worked. Darpan checks that it did.' },
      {
        property: 'og:title',
        content: 'Darpan — daily order reconciliation for ops teams',
      },
      {
        property: 'og:description',
        content:
          'Daily order reconciliation for ops teams. Every day, Darpan lists orders, returns and refunds that missed Shopify, your OMS or NetSuite, and who fixes each.',
      },
      { name: 'twitter:card', content: 'summary_large_image' },
      {
        name: 'twitter:title',
        content: 'Darpan — daily order reconciliation for ops teams',
      },
      {
        name: 'twitter:description',
        content:
          'Daily order reconciliation for ops teams. Every day, Darpan lists orders, returns and refunds that missed Shopify, your OMS or NetSuite, and who fixes each.',
      },
    ],
    links: [],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
})

/** The 404 page: any address the site doesn't have. */
function NotFound() {
  return (
    <VlPage>
      <section className="vl-band">
        <div className="vl-wrap">
          <h1 className="vl-lost">There’s no page at this address.</h1>
          <p className="vl-ww-foot">
            It may have moved, or the link may have a typo. Start from <a className="vl-in" href="/">the home page</a>,{' '}
            <a className="vl-in" href="/product">what Darpan does</a> or <a className="vl-in" href="/notes">our notes</a>.
          </p>
        </div>
      </section>
      <PageClose title="Can’t find something? Ask us." link={{ href: '/tour/sample', label: 'Open a sample morning' }} />
    </VlPage>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/darpan-mark-white.svg" />
        <link rel="shortcut icon" href="/darpan-mark-white.svg" />
        <link rel="apple-touch-icon" href="/darpan-mark-white.svg" />
        <HeadContent />
      </head>
      <body>
        {children}
        <AnalyticsNotice />
        <Scripts />
      </body>
    </html>
  )
}
