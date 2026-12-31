// The Security page's pictures: one straight card for each pair of promises, as a
// team would see it. Names and values are illustrations.
import type { ReactNode } from 'react'

function FactCard({
  label,
  title,
  note,
  rows,
  foot,
}: {
  label: string
  title: string
  note: string
  rows: readonly (readonly [string, string])[]
  foot: readonly [string, ReactNode]
}) {
  return (
    <div className="vl-slip is-facts" role="img" aria-label={label}>
      <div className="vl-slip-head">
        <span>{title}</span>
        <span>{note}</span>
      </div>
      <dl>
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <div className="vl-steps-foot">
        <span>{foot[0]}</span>
        <span className="vl-verdict ok">{foot[1]}</span>
      </div>
    </div>
  )
}

const GLANCE = [
  ['Never changes records', 'read-only'],
  ['Credentials sealed', 'once saved'],
  ['Your records stay yours', 'own space'],
  ['Encrypted', 'in transit, at rest'],
  ['Two-factor sign-in', 'for everyone'],
  ['Where it runs', 'AWS, Ohio'],
] as const

export function GlanceVisual() {
  return (
    <div
      className="vl-steps"
      role="img"
      aria-label="At a glance: Darpan never changes records, seals credentials once they’re saved, keeps each company in its own space, encrypts in transit and at rest, asks everyone for a two-factor sign-in, and runs on AWS in Ohio."
    >
      <div className="vl-steps-head">
        <span>At a glance</span>
      </div>
      {GLANCE.map(([k, at]) => (
        <div className="vl-steps-row" key={k}>
          <span className="t">✓</span>
          <span className="k">{k}</span>
          <span className="at">{at}</span>
        </div>
      ))}
    </div>
  )
}

export function RecordsVisual() {
  return (
    <FactCard
      label="A read-only connection to an orders database: it reads orders, returns and refunds, runs SELECT only, writes nothing, and has changed 0 rows. Another company's order answers as if it doesn't exist."
      title="Orders database"
      note="read-only"
      rows={[
        ['Reads', 'orders, returns, refunds'],
        ['Runs', 'SELECT only'],
        ['Writes', 'nothing'],
        ['Rows changed', '0'],
      ]}
      foot={['Another company’s order', 'doesn’t exist']}
    />
  )
}

export function SealedVisual() {
  return (
    <FactCard
      label="A saved API token shown only as dots: stored encrypted, never shown again, can be replaced. Every connection uses TLS 1.2 or 1.3."
      title="An API token"
      note="saved"
      rows={[
        ['Value', '••••••••••••'],
        ['Stored', 'encrypted'],
        ['Shown again', 'never'],
        ['To change it', 'replace it'],
      ]}
      foot={['On its way to Darpan', 'TLS 1.2 or 1.3']}
    />
  )
}

export function SignInVisual() {
  return (
    <FactCard
      label="The second sign-in step: a passkey such as Touch ID, Windows Hello or a security key, or an authenticator code, required for everyone. Left alone for 60 minutes, it signs you out."
      title="Confirm it’s you"
      note="step 2 of 2"
      rows={[
        ['A passkey', 'Touch ID, Windows Hello, a key'],
        ['Or a code', 'from your authenticator app'],
        ['A new code', 'every 30 seconds'],
        ['Asked of', 'everyone'],
      ]}
      foot={['Left alone, it signs you out', 'after 60 minutes']}
    />
  )
}
