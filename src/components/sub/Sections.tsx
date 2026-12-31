// The parts every subpage is made of: an opening, plain bands, split bands, doors
// to other pages and the trademark line. A page supplies words and pictures.
import type { ReactNode } from 'react'
import { HeroFacts } from '@/components/HeroFacts'
import { sentences } from '@/components/sub/keep'
import { nameOf, trailTo, type SiteSection } from '@/data/nav'
import { WALKTHROUGH_HREF } from '@/data/site'

/** A link inside a sentence, to another page of the site. */
export function To({ page, children }: { page: string; children?: ReactNode }) {
  const name = nameOf(page)
  return (
    <a className="vl-in" href={page}>
      {children ?? name}
    </a>
  )
}

/** A plain sentence with some of its words made into links, in the order they
 *  come. The sentence stays whole, so the same text can feed structured data. */
export function Linked({
  text,
  links = [],
}: {
  text: string
  links?: readonly (readonly [words: string, page: string])[]
}) {
  const parts: ReactNode[] = []
  let rest = text
  for (const [words, page] of links) {
    const at = rest.indexOf(words)
    if (at < 0) throw new Error(`No "${words}" left to link in "${text}"`)
    parts.push(
      rest.slice(0, at),
      <To key={page} page={page}>
        {words}
      </To>,
    )
    rest = rest.slice(at + words.length)
  }
  return (
    <>
      {parts}
      {rest}
    </>
  )
}

/** Above a page's headline: the sections it sits in, each a way back up. */
export function Kicker({ page }: { page: string }) {
  const trail = trailTo(page)
  return (
    <nav className="vl-kicker vl-trail" aria-label="Where this page is">
      {trail.map((p, i) =>
        i < trail.length - 1 ? (
          <a key={p.href} href={p.href}>
            {p.label}
          </a>
        ) : (
          <span key={p.href} aria-current="page">
            {p.label}
          </span>
        ),
      )}
    </nav>
  )
}

export function SubHero({
  page,
  title,
  lede,
  facts,
  factsLabel,
  link = { href: '/tour/sample', label: 'Open a sample morning' },
  children,
}: {
  /** The page's own address: its place in the site tree is the kicker. */
  page: string
  title: string
  lede: ReactNode
  facts?: readonly { k: string; p: string }[]
  factsLabel?: string
  link?: { href: string; label: string }
  children: ReactNode
}) {
  return (
    <section className="vl-band is-plain" aria-labelledby="page-heading">
      <div className="vl-wrap vl-split">
        <div className="vl-sec-head" data-reveal>
          <Kicker page={page} />
          <h1 className="vl-h2 is-line" id="page-heading">
            {sentences(title)}
          </h1>
          <p className="vl-lede">{lede}</p>
          <div className="vl-hero-cta">
            <a className="vl-cta" href={WALKTHROUGH_HREF}>
              Talk to us <span className="arr">&rarr;</span>
            </a>
            <a className="vl-textlink" href={link.href}>
              {link.label} <span aria-hidden>&rarr;</span>
            </a>
          </div>
          {facts ? <HeroFacts label={factsLabel ?? title} items={facts} /> : null}
        </div>
        <div className="vl-split-visual" data-reveal>
          {children}
        </div>
      </div>
    </section>
  )
}

type HeadProps = {
  id: string
  kicker?: string
  title: string
  /** One paragraph, or several. */
  lede?: ReactNode | readonly ReactNode[]
}

function Head({ id, kicker, title, lede }: HeadProps) {
  const paragraphs = Array.isArray(lede) ? lede : lede ? [lede] : []
  return (
    <div className="vl-sec-head" data-reveal>
      {kicker ? <span className="vl-kicker is-agree">{kicker}</span> : null}
      <h2 className="vl-h2 is-line" id={`${id}-heading`}>
        {sentences(title)}
      </h2>
      {paragraphs.map((p, i) => (
        <p className="vl-lede" key={i}>
          {p}
        </p>
      ))}
    </div>
  )
}

/** A full-width band: head on top, content below. */
export function Band({ children, ...head }: HeadProps & { children: ReactNode }) {
  return (
    <section className="vl-band" id={head.id} aria-labelledby={`${head.id}-heading`}>
      <div className="vl-wrap">
        <Head {...head} />
        {children}
      </div>
    </section>
  )
}

/** Words on one side, a picture on the other. */
export function SplitBand({
  flip = false,
  visual,
  link,
  children,
  ...head
}: HeadProps & {
  flip?: boolean
  visual: ReactNode
  link?: { href: string; label: string }
  children?: ReactNode
}) {
  return (
    <section className="vl-band" id={head.id} aria-labelledby={`${head.id}-heading`}>
      <div className={`vl-wrap vl-split${flip ? ' is-flip' : ''}`}>
        <div>
          <Head {...head} />
          {children}
          {link ? (
            <p className="vl-band-link" data-reveal>
              <a className="vl-textlink" href={link.href}>
                {link.label} <span aria-hidden>&rarr;</span>
              </a>
            </p>
          ) : null}
        </div>
        <div className="vl-split-visual" data-reveal>
          {visual}
        </div>
      </div>
    </section>
  )
}

// A page of the site as a card. The four lines sit on rows the cards beside it
// share, so titles, texts and arrows line up whatever wraps.
function Door({ page, k, title, text }: { page: string; k: string; title: string; text: ReactNode }) {
  return (
    <a className="vl-door" href={page} data-reveal>
      <span className="k">{k}</span>
      <h3>{title}</h3>
      <p>{text}</p>
      <span className="go" aria-hidden>
        &rarr;
      </span>
    </a>
  )
}

/** A section's pages as doors, in the same columns as its menu. */
export function SectionDoors({
  section,
  say,
  lead,
}: {
  section: SiteSection
  /** By page name: the question it answers, and what you find there. */
  say: Readonly<Record<string, readonly [title: string, text: ReactNode]>>
  /** A page from another section, across the top. */
  lead?: { page: string; title: string; text: ReactNode }
}) {
  return (
    <div className="vl-doorcols">
      {lead ? (
        <a className="vl-door is-wide" href={lead.page} data-reveal>
          <span>
            <span className="k">{nameOf(lead.page)}</span>
            <h3>{lead.title}</h3>
          </span>
          <span>
            <p>{lead.text}</p>
            <span className="go" aria-hidden>
              &rarr;
            </span>
          </span>
        </a>
      ) : null}
      {section.columns.map((column) => (
        <section key={column.caption} aria-label={column.caption}>
          <p className="vl-doorcols-k">{column.caption}</p>
          {column.pages.map((page) => (
            <Door key={page.href} page={page.href} k={page.label} title={say[page.label][0]} text={say[page.label][1]} />
          ))}
        </section>
      ))}
    </div>
  )
}

type NextPage = readonly [href: string, why: ReactNode]

/** Three pages to read after this one, by address; their names come from the site tree. */
export function NextPages({ pages }: { pages: readonly [NextPage, NextPage, NextPage] }) {
  return (
    <section className="vl-band is-next" aria-labelledby="next-heading">
      <div className="vl-wrap">
        <h2 className="vl-ww-h is-first" id="next-heading">
          Read next
        </h2>
        <div className="vl-doors is-three">
          {pages.map(([href, why]) => {
            const trail = trailTo(href)
            const above = trail.at(-2)
            return <Door key={href} page={href} k={above?.label ?? 'Darpan'} title={trail.at(-1)?.label ?? nameOf(href)} text={why} />
          })}
        </div>
      </div>
    </section>
  )
}

/** Oracle's credit line, on every page that is about NetSuite. */
export function Trademark() {
  return (
    <p className="vl-wrap vl-tm">
      Oracle, Java, MySQL, and NetSuite are registered trademarks of Oracle
      and/or its affiliates. Other names may be trademarks of their respective
      owners.
    </p>
  )
}
