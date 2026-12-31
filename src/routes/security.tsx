import type { ReactNode } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import {
  GlanceVisual,
  RecordsVisual,
  SealedVisual,
  SignInVisual,
} from '@/components/security/SecurityVisuals'
import { useReveal } from '@/components/useReveal'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { Band, NextPages, SplitBand, SubHero, To, Trademark } from '@/components/sub/Sections'
import { CONNECTORS, pageGraph, pageHead, WALKTHROUGH_HREF } from '@/data/site'

const TITLE = 'Security: what Darpan reads, and where it stays — Darpan'
const DESCRIPTION =
  'What Darpan can see in Shopify, HotWax and NetSuite, who else sees it, how your credentials are kept, and what it never changes.'

export const Route = createFileRoute('/security')({
  component: SecurityPage,
  head: () => pageHead('/security', TITLE, DESCRIPTION),
})

type Point = readonly [title: string, text: ReactNode]

const RECORDS: readonly Point[] = [
  [
    'What read-only means.',
    <>
      In Shopify, HotWax and NetSuite, Darpan looks records up and changes none. For a database, you give it a read-only
      account, and it only <To page="/integrations/databases">runs SELECT</To>. Over SFTP it{' '}
      <To page="/integrations/files">archives the files it has read</To>, and writes back a file with the results. If you ask
      for it, Darpan also sends a file to an API endpoint you choose, or to NetSuite’s File Cabinet. What happens to it there is up to you.
    </>,
  ],
  [
    'Each company works in its own space.',
    'Every read is limited to the company you’re signed in to. Another company’s records answer as if they don’t exist, and automated tests check both.',
  ],
  [
    'How long it’s kept.',
    'The files a check reads are deleted after seven days. What it found stays, so you can look back. A connection you delete is gone for good after 14 days, or after a period you choose.',
  ],
]

// What each system lets Darpan see of the person who ordered. Checked in the code
// that reads each one, December 29, 2026.
const NAMES: readonly Point[] = [
  [
    'Shopify',
    'No customer’s name, email, phone or address. A question that asks for one is refused before it reaches Shopify.',
  ],
  [
    'HotWax',
    'The first and last name on each order, so that your list can say whose order it is. No emails, phone numbers or addresses.',
  ],
  [
    'NetSuite',
    'The columns in its query, which you can preview. The name on each order is usually one of them, for the same reason.',
  ],
  [
    'Databases and files',
    'Whatever your query returns, and everything in the file. If you don’t want a name read, leave it out.',
  ],
]

const CREDENTIALS: readonly Point[] = [
  [
    'Credentials stay sealed.',
    'Passwords, API tokens and private keys are stored encrypted, and never shown again once saved. A Google Chat link is the exception: people who can edit the rooms can see it.',
  ],
  [
    'Encrypted in transit and at rest.',
    'Every connection to Darpan uses TLS 1.2 or 1.3. Its database and files are encrypted at rest, and the database sits on a private network. Darpan’s connections to your systems are encrypted too, unless a database’s own server can’t do it.',
  ],
]

const ACCESS: readonly Point[] = [
  [
    'Your people, and ours.',
    'The people you ask us to add, and the people at Darpan who set it up and support you. No other Darpan customer can see your records.',
  ],
  [
    'Two-factor sign-in.',
    'An authenticator app, or a passkey such as Touch ID, Windows Hello or a security key. Everyone who signs in must use one.',
  ],
]

const HELP: readonly Point[] = [
  [
    'Amazon Web Services',
    'Darpan runs there, in the United States (Ohio). People at Darpan reach its servers through single sign-on, never a shared password.',
  ],
  [
    'Anthropic',
    <>
      It makes Claude, the model behind <To page="/agents">Darpan’s agents</To>. Claude sees each question you ask, and
      never the rows that answer it. When an agent explains what a check found, Claude reads those records.
    </>,
  ],
  ['Google Workspace', 'It sends Darpan’s email, so your morning list and your reports pass through it.'],
  [
    'PostHog',
    'It counts how people use the app and records their sessions, with the text masked before it leaves the browser.',
  ],
]

// Promises, under the words of a band that has a picture beside it.
function Points({ items }: { items: readonly Point[] }) {
  return (
    <div className="vl-sec-points" data-reveal>
      {items.map(([title, text]) => (
        <div key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  )
}

// The same, as the list beside a band’s words.
function List({ items }: { items: readonly Point[] }) {
  return (
    <ul className="vl-limits">
      {items.map(([title, text]) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  )
}

function SecurityPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/security"
        title="What Darpan reads, and where it stays."
        lede="Darpan looks at your orders, returns and refunds so your team doesn’t have to chase them. It never changes them."
        link={{ href: '#reads', label: 'See what it reads' }}
        factsLabel="Security at a glance"
        facts={[
          { k: 'Read-only', p: 'changes no record' },
          { k: 'Encrypted', p: 'in transit, at rest' },
          { k: 'Two-factor', p: 'sign-in for everyone' },
        ]}
      >
        <GlanceVisual />
      </SubHero>

      <SplitBand
        id="records"
        kicker="Your records"
        title="It reads, and leaves your records alone."
        visual={<RecordsVisual />}
      >
        <Points items={RECORDS} />
      </SplitBand>

      <Band id="reads" kicker="What Darpan reads" title="Each kind of system, and what it shares.">
        <dl className="vl-reads" data-reveal>
          {CONNECTORS.map((c) => (
            <div key={c.name}>
              <dt>{c.page ? <To page={c.page}>{c.name}</To> : c.name}</dt>
              <dd>{c.reads}</dd>
            </div>
          ))}
        </dl>
        <p className="vl-ww-foot">
          What goes out? The morning email goes to everyone who can open the list, and to people you add. Other reports and
          chat messages go to the people and rooms you choose. What a
          person asks for in <To page="/integrations/claude">Claude Code or another assistant</To> goes to that
          assistant, and shows no more than that person may see.
        </p>
      </Band>

      <SplitBand
        id="customers"
        kicker="Names and emails"
        title="What it knows about your customers."
        lede="Checks compare order numbers, items and amounts. What Darpan can see of the person who ordered depends on the system."
        visual={<List items={NAMES} />}
      />

      <SplitBand
        id="sealed"
        kicker="Credentials"
        title="How your credentials are kept."
        flip
        visual={<SealedVisual />}
      >
        <Points items={CREDENTIALS} />
      </SplitBand>

      <SplitBand id="access" kicker="Access" title="Who can get in." visual={<SignInVisual />}>
        <Points items={ACCESS} />
      </SplitBand>

      <SplitBand
        id="help"
        kicker="Where it runs"
        title="Four companies help us run it."
        lede="Here’s what each one does, and what it sees."
        link={{ href: WALKTHROUGH_HREF, label: 'Send us your security questions' }}
        visual={<List items={HELP} />}
      />

      <NextPages
        pages={[
          ['/netsuite/access', 'The NetSuite role, line by line, and what each line is for.'],
          ['/integrations', 'Every system Darpan reads, and how each one connects.'],
          ['/agents', 'What the agents can see and do, and who says yes.'],
        ]}
      />
      <PageClose
        title="Know what it reads before you connect."
        link={{ href: 'https://docs.drpn.ai', label: 'Read the docs', external: true }}
      />
      <Trademark />
      <JsonLd graph={pageGraph('/security', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
