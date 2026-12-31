import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { ClientWeek } from '@/components/sub/ClientWeek'
import { Band, Linked, NextPages, SplitBand, SubHero, To, Trademark } from '@/components/sub/Sections'
import { ChatCard } from '@/components/sub/Pictures'
import { faqNode, pageGraph, pageHead } from '@/data/site'

const TITLE = 'NetSuite consultants: know before your client calls — Darpan'
const DESCRIPTION =
  'Every morning Darpan tells NetSuite consultants what broke at each client, why, and who should fix it. It never changes a record, and you still make the fix.'

export const Route = createFileRoute('/consultants')({
  component: ConsultantsPage,
  head: () => pageHead('/consultants', TITLE, DESCRIPTION),
})

const FAQ = [
  {
    q: 'Can it change any records?',
    a: 'No. Its role has View on every record it reads, so NetSuite itself would stop a change. It doesn’t change records in Shopify either.',
  },
  {
    q: 'How do I see all my clients?',
    a: 'One sign-in covers all your clients. Switch with a quick command, or keep each client open in its own browser tab. Every client has its own list.',
  },
  {
    q: 'Who gets the morning message?',
    a: 'Everyone who can open that client’s list gets it by email, and you can add other people. The messages about all your clients can come to one room that only you see.',
  },
  {
    q: 'Who can see my client’s list?',
    a: 'The people they ask us to add, and the people at Darpan who support them. Each client works in its own space, and no client sees another.',
  },
  {
    q: 'What about an order system?',
    a: 'Darpan can read that too, HotWax for one, and tells you whether the order stopped before it or after it.',
    links: [['HotWax', '/integrations/hotwax']],
  },
  {
    q: 'Does an AI read the records?',
    a: 'Yes. Claude, made by Anthropic, sees the records it needs to explain a break. Security says where everything is kept.',
    links: [['Security', '/security']],
  },
  {
    q: 'What if I leave, or they do?',
    a: 'If you leave, we take you off and your client keeps the list. If they leave, they press Revoke in NetSuite, and Darpan can’t sign in again.',
  },
] as const

function ConsultantsPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/consultants"
        title="Know before your client calls."
        lede="When an order goes missing, you’re the one your client calls. Every morning Darpan tells you what broke at each client, why, and who should fix it."
        facts={[
          { k: 'Read-only', p: 'changes no record' },
          { k: 'Separate', p: 'data for each client' },
          { k: 'No install', p: 'in their NetSuite' },
        ]}
      >
        <ChatCard
          room="Your own room, all your clients"
          messages={[
            {
              at: 'Monday, 6:02 am',
              count: 'Eighth House: 2 open, 1 fixed',
              head: 'Two things broke on Sunday. Start with the exchange that isn’t in NetSuite.',
            },
            {
              at: 'Monday, 6:04 am',
              count: 'Coffee roaster: 0 open',
              head: 'Every order, shipment and refund from Sunday lined up. Nothing to do today.',
              good: true,
            },
            {
              at: 'Monday, 6:05 am',
              count: 'Bike brand: 1 open',
              head: 'Nothing new broke on Sunday. An order from Friday still waits for their warehouse.',
            },
          ]}
        />
      </SubHero>

      <Band id="mornings" kicker="The same broken order" title="Two different mornings.">
        <div className="vl-mv" data-reveal>
          <div className="vl-mv-cell move">
            <span className="k">Without Darpan · Monday, 10:40 am</span>
            <h3>“Where’s Thursday’s order?”</h3>
            <p>You open three systems to find out. By lunch you know it’s missing, and by four you know why.</p>
          </div>
          <div className="vl-mv-cell verify">
            <span className="k">With Darpan · the Friday before, 6:05 am</span>
            <h3>“Thursday’s order isn’t in NetSuite.”</h3>
            <p>The list names the team it’s for. You write to the client first, to say it’s already being fixed.</p>
          </div>
        </div>
      </Band>

      <SplitBand
        id="yours"
        kicker="Who does what"
        title="Darpan finds it. You still make the fix."
        lede={[
          <>
            It reads <To page="/integrations/shopify">Shopify</To> and <To page="/netsuite">NetSuite</To>, compares them,
            and says who should act.
          </>,
          <>
            <To page="/netsuite/access">Its role</To> can’t change a record in NetSuite, so every fix is still yours to make.
          </>,
        ]}
        visual={
          <ul className="vl-limits">
            <li>
              <h3>It finds</h3>
              <p>Darpan finds what didn’t arrive, at every client, every morning.</p>
            </li>
            <li>
              <h3>It names</h3>
              <p>Darpan names the cause, once it’s known, and the team it’s for.</p>
            </li>
            <li>
              <h3>You fix</h3>
              <p>You make the fix in NetSuite or the connector, the way you do today. The next list shows it’s done.</p>
            </li>
          </ul>
        }
      />

      <Band id="readers" kicker="How you got here" title="Whether you took it over or built it.">
        <div className="vl-doors is-two">
          <div className="vl-door" data-reveal>
            <span className="k">You were called in</span>
            <h3>It’s a quick way to learn an account.</h3>
            <p>
              Someone else set this up, and you’re still learning how it works. The first list shows what’s wrong today, order by
              order.
            </p>
          </div>
          <div className="vl-door" data-reveal>
            <span className="k">You built it</span>
            <h3>Your client hears it from you.</h3>
            <p>
              You see each break the next morning, and it stays on the list until it’s fixed. Your client can{' '}
              <To page="/netsuite/go-live">see the work get done</To>.
            </p>
          </div>
        </div>
      </Band>

      <ClientWeek />

      <Band
        id="ask"
        kicker="Before you start"
        title="What you’ll want to know first."
        lede={
          <>
            Your client’s administrator will ask about permissions, licenses and speed.{' '}
            <To page="/netsuite/access">Those answers have their own page</To>.
          </>
        }
      >
        <dl className="vl-faq" data-reveal>
          {FAQ.map((f) => (
            <div key={f.q}>
              <dt>{f.q}</dt>
              <dd>
                <Linked text={f.a} links={'links' in f ? f.links : undefined} />
              </dd>
            </div>
          ))}
        </dl>
      </Band>

      <NextPages
        pages={[
          ['/netsuite/go-live', 'Four numbers a day that prove a new connector works.'],
          ['/netsuite/connectors', 'Why an order can be missing with no error to show for it.'],
          ['/tour/sample', 'Thirteen breaks, each with its fix. No email needed.'],
        ]}
      />
      <PageClose
        title="Start with one client, and one order you remember."
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <Trademark />
      <JsonLd graph={[...pageGraph('/consultants', TITLE, DESCRIPTION), faqNode(FAQ)]} />
    </VlPage>
  )
}
