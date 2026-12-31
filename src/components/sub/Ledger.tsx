// Two systems, line by line, with a hole where a record should be. The picture
// the NetSuite pages share.
import { keep } from './keep'

type Cell = { k: string; v: string }
export type LedgerRow = {
  left: Cell
  right?: Cell
  /** Said in the hole when the right side has nothing. */
  hole?: { k: string; v: string }
}

export function Ledger({
  left,
  right,
  rows,
  foot,
  label,
}: {
  left: string
  right: string
  rows: readonly LedgerRow[]
  foot?: string
  label: string
}) {
  return (
    <div className="vl-led" role="img" aria-label={label}>
      <div className="vl-led-row vl-led-head">
        <span>{left}</span>
        <span />
        <span>{right}</span>
      </div>
      <div className="vl-led-rows">
        {rows.map((row) => (
          <div className={`vl-led-row${row.right ? '' : ' is-open'}`} key={`${row.left.k}${row.left.v}`}>
            <span className="vl-led-cell">
              <span className="k">{keep(row.left.k)}</span>
              <span className="v">{row.left.v}</span>
            </span>
            <span className="vl-led-link">{row.right ? '✓' : ''}</span>
            {row.right ? (
              <span className="vl-led-cell">
                <span className="k">{row.right.k}</span>
                <span className="v">{row.right.v}</span>
              </span>
            ) : (
              <span className="vl-led-cell is-hole">
                <span className="k">{row.hole?.k}</span>
                <span className="v">{row.hole?.v}</span>
              </span>
            )}
          </div>
        ))}
      </div>
      {foot ? <div className="vl-led-foot">{foot}</div> : null}
    </div>
  )
}
