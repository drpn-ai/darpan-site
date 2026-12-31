import { Linked } from '@/components/sub/Sections'

const steps = [
  {
    k: 'Say it in your own words',
    p: 'Describe how your business should run, the way you’d explain it to a new hire.',
    links: [],
  },
  {
    k: 'Builder writes the checks',
    p: 'Builder is one of Darpan’s agents. It drafts each check and adds rules that are easy to miss. You approve them.',
    links: [['Builder', '/agents/builder']],
  },
  {
    k: 'Darpan looks every day',
    p: 'Each morning, Darpan looks for every order, return and refund in each system, even when their IDs differ.',
    links: [['in each system', '/integrations']],
  },
  {
    k: 'Your team fixes what broke',
    p: 'Investigator, another agent, suggests the cause. A break stays on the list until your team has fixed it.',
    links: [['Investigator', '/agents/investigator']],
  },
] as const satisfies readonly {
  k: string
  p: string
  links: readonly (readonly [string, string])[]
}[]

export function HowItWorks() {
  return (
    <section className="vl-band" id="how" aria-labelledby="vl-how-heading">
      <div className="vl-wrap">
        <div className="vl-sec-head" data-reveal>
          <span className="vl-kicker is-agree">How it works</span>
          <h2 className="vl-h2" id="vl-how-heading">
            From your words to a daily check.
          </h2>
        </div>
        <div className="vl-caps is-four">
          {steps.map((s) => (
            <div className="vl-cap" key={s.k} data-reveal>
              <div className="k">{s.k}</div>
              <p>
                <Linked text={s.p} links={s.links} />
              </p>
            </div>
          ))}
        </div>
        <p className="vl-band-link" data-reveal>
          <a className="vl-textlink" href="/product/audit">
            See a morning list <span aria-hidden>&rarr;</span>
          </a>
        </p>
      </div>
    </section>
  )
}
