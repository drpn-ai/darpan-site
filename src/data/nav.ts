// The whole site as one tree. The header and its menus, the phone menu, the
// footer, the way back above each headline, the doors on a section's own page and
// every "Read next" label are drawn from here, so a page can't be in one and
// missing from another. Each page has one parent and one name.
export type SitePage = {
  /** What the page is called: one word where there is one. */
  label: string
  /** What it is called away from its section, when the short name needs it. */
  full?: string
  href: string
  /** What you would open it for. One line of the menu, so 32 letters at most. */
  p: string
  columns?: readonly SiteColumn[]
  /** A page under this one that the menus leave to the page itself. */
  below?: SitePage
}

/** A column of a menu: a caption and two pages, so every menu is an even grid. */
export type SiteColumn = { caption: string; pages: readonly [SitePage, SitePage] }

export type SiteSection = SitePage & { columns: readonly SiteColumn[] }

export const PRODUCT: SiteSection = {
  label: 'Product',
  href: '/product',
  p: 'Four questions about your orders',
  columns: [
    {
      caption: 'Find what broke',
      pages: [
        { label: 'Audit', href: '/product/audit', p: 'Your rules, checked every morning' },
        { label: 'Run', href: '/product/run', p: 'Two systems, compared on request' },
      ],
    },
    {
      caption: 'Know before you ask',
      pages: [
        { label: 'Pulse', href: '/product/pulse', p: 'A message when orders run late' },
        { label: 'Insight', href: '/product/insight', p: 'Sends a report, or starts a workflow' },
      ],
    },
  ],
}

export const AGENTS: SiteSection = {
  label: 'Agents',
  href: '/agents',
  p: 'Six helpers for every audit',
  columns: [
    {
      caption: 'Getting set up',
      pages: [
        { label: 'Builder', href: '/agents/builder', p: 'Turns a rule into a check' },
        { label: 'Scout', href: '/agents/scout', p: 'Gets the checks ready for a sale' },
      ],
    },
    {
      caption: 'When something breaks',
      pages: [
        { label: 'Investigator', href: '/agents/investigator', p: 'Finds out why an order broke' },
        { label: 'Advisor', href: '/agents/advisor', p: 'Says what to do about it' },
      ],
    },
    {
      caption: 'Keeping you posted',
      pages: [
        { label: 'Reporter', href: '/agents/reporter', p: 'Writes the morning message' },
        { label: 'Analyst', href: '/agents/analyst', p: 'Answers your questions' },
      ],
    },
  ],
}

export const NETSUITE: SiteSection = {
  label: 'NetSuite',
  href: '/netsuite',
  p: 'What didn’t reach your books',
  columns: [
    {
      caption: 'Follow a record',
      pages: [
        { label: 'Orders', full: 'NetSuite orders', href: '/netsuite/orders', p: 'Where each one stopped' },
        { label: 'Returns', full: 'NetSuite returns', href: '/netsuite/returns', p: 'What each refund should become' },
      ],
    },
    {
      caption: 'See what’s missing',
      pages: [
        { label: 'Rules', full: 'NetSuite rules', href: '/netsuite/rules', p: 'What gets checked every morning' },
        { label: 'Connectors', href: '/netsuite/connectors', p: 'What yours doesn’t tell you' },
      ],
    },
    {
      caption: 'Get started',
      pages: [
        { label: 'Access', full: 'NetSuite access', href: '/netsuite/access', p: 'What Darpan reads, and why' },
        { label: 'Go-live', href: '/netsuite/go-live', p: 'What shows that it worked' },
      ],
    },
  ],
}

export const INTEGRATIONS: SiteSection = {
  label: 'Integrations',
  href: '/integrations',
  p: 'What Darpan reads, and answers in',
  columns: [
    {
      caption: 'Your orders',
      pages: [
        { label: 'Shopify', href: '/integrations/shopify', p: 'Orders, refunds and exchanges' },
        { label: 'HotWax', href: '/integrations/hotwax', p: 'Orders, shipments and returns' },
      ],
    },
    {
      caption: 'Your data',
      pages: [
        { label: 'Databases', href: '/integrations/databases', p: 'MySQL, PostgreSQL and Db2' },
        { label: 'Files', href: '/integrations/files', p: 'CSV and JSON, sent or uploaded' },
      ],
    },
    {
      caption: 'Your chat',
      pages: [
        { label: 'Slack', href: '/integrations/slack', p: 'Google Chat, Read AI and more' },
        { label: 'Claude', href: '/integrations/claude', p: 'Codex, Gemini and Cursor too' },
      ],
    },
  ],
}

/** In the footer only, not in the header. */
export const CONSULTANTS: SitePage = { label: 'Consultants', href: '/consultants', p: 'You look after NetSuite for clients' }

const SAMPLE: SitePage = { label: 'Sample', full: 'A sample morning', href: '/tour/sample', p: 'Thirteen breaks you can open' }

const TOUR: SitePage = { label: 'Tour', href: '/tour', p: 'Four minutes of video', below: SAMPLE }

const SECURITY: SitePage = { label: 'Security', href: '/security', p: 'What Darpan reads, and where it stays' }
const NOTES: SitePage = { label: 'Notes', href: '/notes', p: 'What we’ve learned about systems that don’t line up' }
const ABOUT: SitePage = { label: 'About', href: '/about', p: 'Why Darpan exists' }

/** The left of the header: what Darpan does. Each of these opens a menu. */
export const SECTIONS: readonly SiteSection[] = [PRODUCT, AGENTS, NETSUITE, INTEGRATIONS]

/** The right of the header: ways to check us out. */
export const MORE: readonly SitePage[] = [TOUR, SECURITY, NOTES, ABOUT]

/** The pages directly under a page. */
export function pagesOf(page: SitePage): readonly SitePage[] {
  return page.columns?.flatMap((column) => column.pages) ?? (page.below ? [page.below] : [])
}

export type FootColumn = { label: string; href?: string; pages: ReadonlyArray<{ label: string; href: string }> }

/** The footer: the four menus, then Darpan’s own pages. */
export const FOOTER: readonly FootColumn[] = [
  ...SECTIONS.map((section) => ({ label: section.label, href: section.href, pages: pagesOf(section) })),
  { label: 'Darpan', pages: [CONSULTANTS, TOUR, SAMPLE, SECURITY, NOTES, ABOUT] },
  {
    label: 'Reference',
    pages: [
      { label: 'Docs', href: 'https://docs.drpn.ai' },
      { label: 'Developers', href: 'https://developers.drpn.ai' },
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
]

/** The pages from the top of the tree down to this address; empty when it isn't in it. */
export function trailTo(path: string, pages: readonly SitePage[] = [...SECTIONS, ...MORE, CONSULTANTS]): readonly SitePage[] {
  for (const page of pages) {
    if (page.href === path) return [page]
    const below = trailTo(path, pagesOf(page))
    if (below.length) return [page, ...below]
  }
  return []
}

/** The name of a page, for a kicker or a link that stands on its own. */
export function nameOf(path: string): string {
  const page = trailTo(path).at(-1)
  if (!page) throw new Error(`${path} is not in the site tree (src/data/nav.ts)`)
  return page.full ?? page.label
}
