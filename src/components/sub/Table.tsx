// A table that becomes a stack of cards on a phone. The first column is the
// row's name; `mono` sets a column in the typeface the product uses, and `nums`
// lines up columns of numbers on the right. On a phone a cell is a label and one
// box, so its words and links stay together in a span.
import type { ReactNode } from 'react'

export function Table({
  caption,
  head,
  rows,
  mono,
  nums = [],
  tight = false,
  bare = false,
}: {
  caption: string
  head: readonly string[]
  rows: ReadonlyArray<readonly ReactNode[]>
  mono?: number
  nums?: readonly number[]
  /** On a phone, name and value share a line, and a count sits beside its name. */
  tight?: boolean
  /** On a phone, the value needs no label: the row's name says it. */
  bare?: boolean
}) {
  return (
    <div className={`vl-table${bare ? ' is-bare' : ''}${tight ? ' is-tight' : ''}${tight && nums.length ? ' is-counted' : ''}`} data-reveal>
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {head.map((h, c) => (
              <th key={h} scope="col" className={nums.includes(c) ? 'is-num' : undefined}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, c) =>
                c === 0 ? (
                  <th key={head[c]} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td key={head[c]} data-k={head[c]} className={c === mono ? 'is-mono' : nums.includes(c) ? 'is-num' : undefined}>
                    <span>{cell}</span>
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
