import { Fragment } from 'react'

// Order numbers, times and names that must not split at the end of a line.
const WHOLE = /(8H-\d+|sign-in|Read-only|OAuth 2\.0|\d{1,2}:\d{2} [ap]m)/

/** A headline of several sentences: each stays on one line when it fits there. */
export const sentences = (title: string) =>
  title.split(/(?<=[.?!]”?) (?=\S)/).map((part, i, all) =>
    all.length > 1 ? (
      <Fragment key={i}>
        {i ? ' ' : null}
        <span className="vl-whole">{part}</span>
      </Fragment>
    ) : (
      part
    ),
  )

export const keep = (text: string) =>
  text.split(WHOLE).map((part, i) =>
    i % 2 ? (
      <span className="vl-keep" key={i}>
        {part}
      </span>
    ) : (
      part
    ),
  )
