import type { ReactNode } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { VlPage } from '@/components/VlChrome'
import { pageHead } from '@/data/site'

// The terms of agreement. They promise no feature, and what they say about records
// has to match /security and /privacy, so change them together.
export const Route = createFileRoute('/terms')({
  component: TermsPage,
  head: () =>
    pageHead(
      '/terms',
      'Terms of agreement — Darpan',
      'The terms for using Darpan: your records, what we ask of you, fees, ending, and what each side is responsible for.',
    ),
})

const UPDATED = '31 December 2026'
const MAIL = 'hello@drpn.ai'

const Mail = () => <a href={`mailto:${MAIL}?subject=Terms`}>{MAIL}</a>

type Section = { id: string; title: string; body: ReactNode }

const sections: readonly Section[] = [
  {
    id: 'who',
    title: 'Who this is between',
    body: (
      <>
        <p>
          “We” and “us” mean Aditi Patel, the founder who runs Darpan. “You” means the company that uses Darpan, and each
          person who uses it for that company. If you accept these terms for a company, you confirm that you’re allowed to.
        </p>
        <p>
          We plan to form a company for Darpan. When we do, these terms move to that company, and we’ll put its name here.
          Your rights stay the same.
        </p>
        <p>
          Darpan is for businesses. You must be at least 18 to use it.
        </p>
      </>
    ),
  },
  {
    id: 'signed',
    title: 'If you have a signed agreement',
    body: (
      <p>
        Your company may have a signed agreement that covers Darpan. Where that agreement and these terms differ, the signed
        agreement wins.
      </p>
    ),
  },
  {
    id: 'service',
    title: 'What Darpan does',
    body: (
      <>
        <p>
          Darpan reads records from the systems you connect, compares them and shows you where they differ. Its agents can
          explain a difference and suggest a cause or a new check.
        </p>
        <p>
          Darpan changes as we build it. Not every feature is switched on for every company, so ask us what yours has.
        </p>
        <p>
          Darpan can only check what it can read. It can miss a difference, or show one that turns out to be fine. An agent
          can be wrong too. Check a result before you act on it. Darpan doesn’t give accounting, tax or legal advice, and it
          doesn’t replace your own books or controls.
        </p>
      </>
    ),
  },
  {
    id: 'accounts',
    title: 'Your account',
    body: (
      <ul className="writing-ul">
        <li>Each person needs their own sign-in. Don’t share one.</li>
        <li>Keep passwords, passkeys and tokens safe. You’re responsible for what your people do in Darpan.</li>
        <li>Tell us when someone should lose access, unless you can remove them yourself.</li>
        <li>
          Write to <Mail /> at once if you think someone else has used your account.
        </li>
      </ul>
    ),
  },
  {
    id: 'records',
    title: 'Your records',
    body: (
      <>
        <p>
          Your records stay yours. You let us read, copy, store and process them so that we can run Darpan for you, support
          you, fix problems and keep Darpan safe. We don’t sell them.
        </p>
        <p>
          You confirm that you’re allowed to share those records with us. Please don’t send us full card numbers, bank
          passwords, health records or government ID numbers. Darpan doesn’t need them.
        </p>
        <p>
          <a href="/security">Security</a> says what Darpan reads, how it’s protected, how long it’s kept and which companies
          help us run it. <a href="/privacy">Privacy</a> covers the people who sign in. You let us use those companies to run
          Darpan, and we’re responsible to you for the work they do for us.
        </p>
        <p>
          If we confirm that someone reached your records without permission, we’ll tell you without undue delay.
        </p>
      </>
    ),
  },
  {
    id: 'systems',
    title: 'The systems you connect',
    body: (
      <>
        <p>
          You choose which systems to connect, and you give Darpan its access. Your agreements with those systems are your
          own. We aren’t responsible for a system we don’t run, or for a change in it that stops Darpan from reading it.
        </p>
        <p>
          You can ask Darpan to send results to a place you choose, such as a chat room, a folder or another system. Once they
          arrive, what happens to them is up to you.
        </p>
      </>
    ),
  },
  {
    id: 'rules',
    title: 'What we ask you not to do',
    body: (
      <ul className="writing-ul">
        <li>Break the law with Darpan, or use it to harm someone.</li>
        <li>Try to reach another company’s records.</li>
        <li>Get around Darpan’s security or its limits, or overload it.</li>
        <li>Test its security without asking us first.</li>
        <li>Resell Darpan, or let another company use it, unless we’ve said yes in writing.</li>
        <li>Copy Darpan to build a competing product.</li>
      </ul>
    ),
  },
  {
    id: 'fees',
    title: 'Fees',
    body: (
      <p>
        You pay only the fees we’ve both accepted in writing. That document says how much, when and for how long. Fees don’t
        include taxes, and you pay any that apply. We’ll never start charging you without asking first.
      </p>
    ),
  },
  {
    id: 'ownership',
    title: 'What belongs to whom',
    body: (
      <>
        <p>
          Darpan, its software and this website belong to us or to the people who license them to us. You may use them under
          these terms for as long as they apply. Software that comes with its own license, open source included, follows that
          license instead.
        </p>
        <p>
          The results Darpan makes from your records are yours to use. If you send us an idea, we may use it without owing you
          anything.
        </p>
        <p>We won’t use your company’s name or logo in public unless you say yes.</p>
      </>
    ),
  },
  {
    id: 'confidential',
    title: 'Keeping things private',
    body: (
      <p>
        Each of us may learn things about the other that aren’t public. Your records are one example. Each of us will use them
        only for Darpan, protect them with care, and share them only with people who need them and must also keep them private.
        This doesn’t cover what is already public, or what one of us learned another way. If the law makes one of us share
        something, that side will tell the other first where it’s allowed to.
      </p>
    ),
  },
  {
    id: 'ending',
    title: 'Stopping',
    body: (
      <>
        <p>
          You can stop using Darpan at any time. Write to <Mail /> and we’ll close your account. Either of us can end these
          terms with 30 days’ notice by email. If you have a paid plan, the document you accepted says how it ends.
        </p>
        <p>
          We can pause your access straight away if you break these terms in a serious way, or if your account puts Darpan or
          someone else at risk. We’ll tell you why, and we’ll turn it back on once it’s fixed.
        </p>
        <p>
          Before your account closes, you can download your results. Ask us to delete your company’s records, and we will.
          Security logs, the history of changes and backups can stay for longer. While we hold them, these terms still protect
          them. The parts on ownership, privacy between us, responsibility and law stay in force after the end.
        </p>
      </>
    ),
  },
  {
    id: 'warranty',
    title: 'No warranty',
    body: (
      <p>
        <strong>
          We work to keep Darpan right and running, but we provide it “as is” and “as available”. As far as the law allows, we
          give no warranties of any kind, express or implied. That includes merchantability, fitness for a particular purpose
          and non-infringement. We don’t promise that Darpan will always be up, free of errors, or find every difference.
        </strong>
      </p>
    ),
  },
  {
    id: 'liability',
    title: 'Limits on responsibility',
    body: (
      <>
        <p>
          <strong>
            As far as the law allows, neither of us is responsible to the other for lost profits, lost sales or lost data, or
            for any indirect, special or consequential loss.
          </strong>
        </p>
        <p>
          <strong>
            As far as the law allows, the most either of us can owe the other over Darpan, for all claims together, is the
            larger of US$100 and the fees you paid us for Darpan in the 12 months before the first claim.
          </strong>
        </p>
        <p>
          These limits don’t cover fees you owe, fraud, harm done on purpose, or anything the law says can’t be limited. They
          also don’t cover what you owe under the next paragraph.
        </p>
        <p>
          Someone else may make a claim against us because you shared records you had no right to share, or because you broke
          the rules above. If so, you’ll cover the reasonable cost of that claim. We’ll tell you about it quickly and let you
          lead the defense.
        </p>
      </>
    ),
  },
  {
    id: 'law',
    title: 'Which law applies',
    body: (
      <p>
        If something goes wrong, write to us first, and we’ll both try to settle it within 30 days. The law of the State of
        Delaware, USA, applies to these terms, without its rules on choosing another law. Disputes go to the state or federal
        courts in Delaware.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    body: (
      <p>
        When these terms change, the date at the top changes too. If a change matters to you, we’ll email your company at least
        30 days before it starts. If you don’t accept it, you can stop before then. Using Darpan after that date means you
        accept the new terms.
      </p>
    ),
  },
  {
    id: 'rest',
    title: 'The rest',
    body: (
      <p>
        These terms and any document we’ve both accepted are the whole agreement between us about Darpan. If one part can’t be
        enforced, the rest still applies. Not using a right straight away doesn’t give it up. Neither of us is responsible for
        a delay caused by something outside our control. You can’t pass these terms to someone else without our yes, except to
        a company that buys your business. We can pass them to the company we form for Darpan, or to one that takes Darpan over.
      </p>
    ),
  },
]

function TermsPage() {
  return (
    <VlPage>
      <section className="vl-band is-plain" aria-labelledby="terms-heading">
        <div className="vl-wrap vl-prose vl-prose-narrow">
          <span className="vl-kicker">Legal</span>
          <h1 id="terms-heading">Terms of agreement</h1>
          <p>
            These are the terms for using Darpan: the app at app.drpn.ai, its command line, its API, its agents and this
            website. By using Darpan, you agree to them. Last updated {UPDATED}.
          </p>
          {sections.map((s, i) => (
            <div key={s.id}>
              <h2 className="writing-h2" id={s.id}>
                {i + 1}. {s.title}
              </h2>
              {s.body}
            </div>
          ))}
          <h2 className="writing-h2">Questions</h2>
          <p>
            Write to <Mail />. A person reads every message.
          </p>
        </div>
      </section>
    </VlPage>
  )
}
