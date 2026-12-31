// The chat message an audit sends, as Darpan writes it. Every page that shows
// one reads it from here, so a change in the product is one change here.
// Eighth House is the brand we made up.
const NEW_TODAY = '2 new problems today, and 13 open in total.'
const CAUSE = 'Original order not fulfilled'

export const MORNING_MESSAGE = {
  room: 'Order operations',
  above: 'Eighth House · Monthly close · 1–28 December',
  sentences: [NEW_TODAY, `Both new ones have the same cause: “${CAUSE}”.`],
  text: `${NEW_TODAY} Both new ones have the same cause: “${CAUSE}”.`,
  open: 'Open the list',
  cause: CAUSE,
} as const

/** The next morning, once both are fixed. */
export const NEXT_MORNING = {
  above: 'Eighth House · Monthly close · 1–29 December',
  text: 'Nothing new broke today, and 2 problems got fixed. 11 are still open. The most common cause is “Billing run stopped early”, for 4 of them.',
  open: 'Open the list',
} as const
