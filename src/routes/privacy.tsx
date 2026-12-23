import { createFileRoute } from '@tanstack/react-router'
import { VlPage } from '@/components/VlChrome'
import { pageHead } from '@/data/site'

// The privacy policy. Every promise here is kept by code or a scheduled job, so
// change the two together. The site's own part: self-hosted fonts in __root.tsx,
// the analytics notice and token stripping in src/lib/analytics.ts.
// The people who sign in to the app are covered here. The records a customer's
// systems send to Darpan are covered by that customer's agreement, not by this page.
export const Route = createFileRoute('/privacy')({
  component: PrivacyPage,
  head: () =>
    pageHead(
      '/privacy',
      'Privacy — Darpan',
      'What personal data Darpan holds, where it comes from, why, for how long, and how to see, correct or delete it.',
    ),
})

const UPDATED = '24 December 2026'
const MAIL = 'hello@drpn.ai'

type Row = { who: string; what: string; source: string; why: string; kept: string }

const rows: readonly Row[] = [
  {
    who: 'People who visit drpn.ai',
    what: 'IP address, browser and the pages asked for, in the host’s request logs.',
    source: 'Your browser.',
    why: 'To serve the site and keep it safe from abuse.',
    kept: 'As long as our host, Netlify, keeps its request logs; we don’t copy them.',
  },
  {
    who: 'People who write to us through the form or by email',
    what: 'Name, work email, company, the systems you mention and what you write.',
    source: 'You.',
    why: 'To answer you and keep track of the conversation.',
    kept: 'Until it’s no longer useful. We review it every year, and delete it sooner when you ask.',
  },
  {
    who: 'People who use the Darpan app',
    what: 'Name, username, work email and the companies you can open; when you sign in, with your IP address, browser and rough location; what you change, and what you ask Darpan’s agent; the pages you open, what you click and the errors you meet.',
    source: 'You, your company, and your use of the app.',
    why: 'To sign you in, keep the app safe, answer your questions, send Darpan’s emails and see which parts of the app get used.',
    kept: 'Until you or your company asks us to delete it. Security logs, the history of changes and copies of emails can stay after that, so there is a record of what was done. PostHog, which counts app use, keeps it for a year, and session recordings for up to 30 days.',
  },
  {
    who: 'People at retailers we write to',
    what: 'Name, job title, company, work email and LinkedIn page; public facts about your company; whether you replied or said no; the pages you open on drpn.ai from our links.',
    source:
      'Business contact databases (Apollo.io and Clay), a list of retail contacts shared with us by HotWax Systems (a commerce software partner), and public pages such as company sites, press and LinkedIn. Ask us where we found your address, and we’ll tell you.',
    why: 'To write to people who run retail operations about the problems Darpan works on.',
    kept: '12 months after our last email to you. Reply “no” and we stop at once, keeping only what we need to never write to you again.',
  },
  {
    who: 'Investors we write to',
    what: 'Name, firm, work email, public facts about your investing, our letters and replies, and the pages you open on drpn.ai from our links.',
    source: 'Public pages (firm sites, interviews, posts), introductions, and a business contact database (Clay).',
    why: 'To tell investors about Darpan and raise money for it.',
    kept: 'Until it’s no longer useful. We review it every year, and delete it sooner when you ask.',
  },
  {
    who: 'People on LinkedIn',
    what: 'Name, headline and profile link of people we follow or connect with; short paraphrased notes on public posts and comments.',
    source: 'Public LinkedIn posts and profiles.',
    why: 'To learn how retail operations people talk about their work, and to build Aditi’s professional network.',
    kept: 'Until it’s no longer useful. We review it every year, and delete it sooner when you ask.',
  },
]

const processors: readonly { name: string; does: string; where: string }[] = [
  { name: 'Amazon Web Services', does: 'Hosts the Darpan app and our contact lists.', where: 'United States' },
  { name: 'Netlify', does: 'Hosts drpn.ai and receives the contact form.', where: 'United States' },
  { name: 'PostHog', does: 'Counts visits to drpn.ai and use of the Darpan app (see Analytics and cookies).', where: 'United States' },
  { name: 'Google Workspace', does: 'Sends and stores our email, and sends the app’s.', where: 'United States and elsewhere' },
  {
    name: 'Anthropic (Claude)',
    does: 'The model behind Darpan’s agent, which reads what you ask it and the records it needs to answer. It also helps us research public facts and draft emails; Aditi approves every email before it goes.',
    where: 'United States',
  },
  {
    name: 'Clay',
    does: 'Finds the work email of people at retailers and investors we want to write to, from their name and company.',
    where: 'United States',
  },
]

function PrivacyPage() {
  return (
    <VlPage>
      <section className="vl-band is-plain" aria-labelledby="privacy-heading">
        <div className="vl-wrap vl-prose vl-prose-narrow">
          <span className="vl-kicker">Legal</span>
          <h1 id="privacy-heading">Privacy</h1>
          <p>
            This page says what personal data Darpan holds, where it comes from, why we have it, how long we keep it and
            how you can see, correct or delete it. Last updated {UPDATED}.
          </p>

          <h2 className="writing-h2">Who we are</h2>
          <p>
            Darpan (drpn.ai) is run by its founder, Aditi Patel, who decides how this data is used. Write to{' '}
            <a href={`mailto:${MAIL}?subject=Privacy`}>{MAIL}</a> about anything on this page; a person reads every
            message.
          </p>
          <p>
            This page covers our website, our emails, our contact lists and the people who sign in to the Darpan app. The
            orders and other records a customer’s own systems send to Darpan are handled under that customer’s agreement
            with us; see <a href="/security">Security</a> for how they’re protected.
          </p>

          <h2 className="writing-h2">What we hold, and why</h2>
          {rows.map((r) => (
            <div key={r.who}>
              <h3 className="writing-h3">{r.who}</h3>
              <ul className="writing-ul">
                <li>
                  <strong>What:</strong> {r.what}
                </li>
                <li>
                  <strong>Where it comes from:</strong> {r.source}
                </li>
                <li>
                  <strong>Why:</strong> {r.why}
                </li>
                <li>
                  <strong>How long:</strong> {r.kept}
                </li>
              </ul>
            </div>
          ))}
          <p>
            We never sell personal data or use it to target ads. Once a day our contact list scores how interested each
            person seems, from replies, visits to drpn.ai and use of the app. The score helps Aditi choose who to write to
            next, and nothing else is decided by it.
          </p>

          <h2 className="writing-h2" id="analytics">
            Analytics and cookies
          </h2>
          <p>
            We count visits to drpn.ai with PostHog: the pages you open, what you click, where you came from, and your
            browser, device and rough location (from your IP address). PostHog sets a cookie so that repeat visits count
            as one visitor. We run no advertising trackers, and serve our fonts ourselves.
          </p>
          <p>
            On drpn.ai, in the EU, EEA, UK or Switzerland (we tell from your device’s time zone), nothing is counted and no
            cookie is set until you choose Accept. If you choose Decline, your browser remembers it and we don’t ask again.
          </p>
          <p>
            Links in our emails, letters and LinkedIn messages carry a short code (?t=…) that ties a visit to the person we
            wrote to. The code leaves the address bar as the page opens, and is never kept as part of a page address.
          </p>
          <p>
            We don’t respond to a browser’s “Do Not Track” signal. No other company uses drpn.ai to follow you from site
            to site.
          </p>
          <h3 className="writing-h3" id="app">
            In the Darpan app
          </h3>
          <p>
            Once you sign in to the app, PostHog counts the pages you open and what you click, and records the session so
            we can see where people get stuck. The text on the page and everything you type are masked before the
            recording leaves your browser. PostHog also gets your browser, device and rough location, and any error you
            meet with its details masked. It sets a cookie here too, and stops when you sign out.
          </p>
          <p>
            The app itself keeps a few things in your browser, to keep you signed in, recognize your device and remember
            your choices.
          </p>
          <p>
            PostHog knows you by your Darpan user ID and your company’s name, never your own name or email. Once a day we
            match that ID to you in our contact list, to see when you last used Darpan and on how many days. That counts
            toward the score described above.
          </p>

          <h2 className="writing-h2">Who else handles it</h2>
          <p>Only these services, and only to do the job named:</p>
          <ul className="writing-ul">
            {processors.map((p) => (
              <li key={p.name}>
                <strong>{p.name}</strong> ({p.where}): {p.does}
              </li>
            ))}
          </ul>
          <p>
            Our contact lists live in a CRM we run ourselves on Amazon Web Services. The services above keep their copies in
            the United States, except where the list says otherwise.
          </p>
          <p>
            One customer has its own copy of the app. It runs on HotWax Systems’ servers, and Google serves its pages.
          </p>
          <p>
            We would also share personal data if the law required it. If Darpan becomes a company, or another company takes
            it over, this data moves with it and these promises still apply.
          </p>

          <h2 className="writing-h2">Your rights</h2>
          <p>You can ask us to:</p>
          <ul className="writing-ul">
            <li>tell you what we hold about you, and send you a copy</li>
            <li>correct it</li>
            <li>delete it</li>
            <li>stop writing to you, or stop using it</li>
          </ul>
          <p>
            Reply “no” to any email, or write to <a href={`mailto:${MAIL}?subject=Privacy`}>{MAIL}</a>. We answer within
            one month. When we delete you from our contact lists, we keep only a one-way scrambled form of your email address, so we never add
            you to a list again.
          </p>
          <h2 className="writing-h2">Changes</h2>
          <p>When this page changes, the date at the top changes with it.</p>
        </div>
      </section>
    </VlPage>
  )
}
