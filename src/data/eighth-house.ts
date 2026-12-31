// Eighth House: the jewelry brand we invented for demos. One day of its orders
// (Sunday, November 29, 2026) and the thirteen breaks Darpan found in them.
// Every page that shows an example reads it from here, so the numbers match.
// No person, order or amount in this file is real.

export type Owner = 'ops' | 'warehouse' | 'finance' | 'stores'

export type Side = {
  system: 'Shopify' | 'HotWax' | 'NetSuite'
  /** Label and value, as the finding shows them. Empty means the record isn't there. */
  facts: ReadonlyArray<readonly [label: string, value: string]>
}

export type Break = {
  id: string
  rule: RuleId
  cause: string
  /** What broke, as the opened break says it. */
  text: string
  /** The same in the list, short enough for one line. */
  row: string
  wrong: string
  fix: string
  owner: Owner
  fixedWhen: string
  left: Side
  right: Side
  /** What the right-hand system shows once it's fixed. Only the nine that were closed on Tuesday have it. */
  mended?: Side['facts']
}

export type RuleId = 'refund' | 'exchange' | 'billed' | 'engraving' | 'online' | 'store' | 'paid'

export type Rule = {
  id: RuleId
  text: string
  due: 'today' | 'this week'
  /** How many records the check read on this day. */
  read: string
}

export const DAY = {
  orders: 195,
  online: 152,
  store: 43,
  shipped: 134,
  refunds: 4,
  exchanges: 3,
} as const

export const RULES: readonly Rule[] = [
  { id: 'refund', text: 'Every Shopify refund has a credit memo.', due: 'this week', read: '4 refunds' },
  { id: 'exchange', text: 'Every exchange we approve is in NetSuite.', due: 'today', read: '3 exchanges' },
  { id: 'billed', text: 'Every order HotWax ships is billed in NetSuite.', due: 'this week', read: '134 orders' },
  { id: 'engraving', text: 'Every engraving reaches NetSuite as written.', due: 'today', read: '32 engravings' },
  { id: 'online', text: 'Every online order has the same total in HotWax.', due: 'today', read: '152 orders' },
  { id: 'store', text: 'Every store sale reaches HotWax.', due: 'today', read: '43 sales' },
  { id: 'paid', text: 'Every HotWax order is paid in full.', due: 'today', read: '193 orders' },
]

const unbilled = (id: string, total: string, shipped: string, isMended: boolean): Break => ({
  id,
  rule: 'billed',
  cause: 'Billing run stopped early',
  text: `Order ${id} shipped, no invoice in NetSuite`,
  row: `Order ${id} has no invoice`,
  wrong: 'It shipped on Sunday. That night’s billing run stopped after 129 orders, before it reached this one.',
  fix: `Bill order ${id} in NetSuite.`,
  owner: 'finance',
  fixedWhen: `NetSuite has an invoice for order ${id}.`,
  left: { system: 'HotWax', facts: [['Status', 'Completed'], ['Shipped', shipped], ['Total', total]] },
  right: { system: 'NetSuite', facts: [['Status', 'Pending Billing'], ['Invoice', 'none'], ['Total', total]] },
  ...(isMended ? { mended: [['Status', 'Billed'], ['Invoice', 'Mon 9:42 am'], ['Total', total]] } : {}),
})

const unbooked = (
  order: string,
  id: string,
  back: string,
  out: string,
  mended?: Side['facts'],
): Break => ({
  id,
  rule: 'exchange',
  cause: 'Original order not marked shipped',
  text: `Exchange on ${order} isn’t in NetSuite`,
  row: `Exchange on ${order} isn’t in NetSuite`,
  wrong: 'NetSuite still has the original order as not shipped, so neither half of the exchange was booked.',
  fix: `Mark order ${order} as shipped in NetSuite, then add the return and the new order.`,
  owner: 'ops',
  fixedWhen: 'NetSuite has the return and the new order.',
  left: { system: 'Shopify', facts: [['Back', back], ['Out', out], ['Value', '$88.00']] },
  right: { system: 'NetSuite', facts: [] },
  mended,
})

const discountLost = (id: string, right: string, wrong: string, off: string, placed: string): Break => ({
  id,
  rule: 'online',
  cause: 'Discount missing in HotWax',
  text: `Order ${id} is ${off} higher in HotWax`,
  row: `Order ${id} is ${off} too high`,
  wrong: 'The RETROGRADE20 discount didn’t come across.',
  fix: `Send order ${id} to HotWax again, with its discount.`,
  owner: 'ops',
  fixedWhen: `HotWax shows ${right}.`,
  left: { system: 'Shopify', facts: [['Total', right], ['Code', 'RETROGRADE20'], ['Placed', placed]] },
  right: { system: 'HotWax', facts: [['Total', wrong], ['Code', 'none'], ['Status', 'Approved']] },
  mended: [['Total', right], ['Code', 'RETROGRADE20'], ['Status', 'Approved']],
})

const ENGRAVING = 'Sun Sagittarius · Moon Capricorn · Rising Aquarius'

export const BREAKS: readonly Break[] = [
  {
    id: 'RF-5034',
    rule: 'refund',
    cause: 'Refunded without a return',
    text: 'The $88.00 refund on 8H-22988 isn’t in NetSuite',
    row: 'An $88.00 refund isn’t in NetSuite',
    wrong: 'The refund was made in Shopify without a return, so nothing was sent to NetSuite.',
    fix: 'Book the refund in NetSuite: a credit memo for $88.00 without the item on it, and a customer refund against it.',
    owner: 'finance',
    fixedWhen: 'NetSuite has the credit memo and the refund, for $88.00 each.',
    left: { system: 'Shopify', facts: [['Refund', '$88.00'], ['Reason', 'Arrived scratched'], ['Refunded', 'Sun 3:26 pm']] },
    right: { system: 'NetSuite', facts: [] },
    mended: [['Credit memo', '$88.00'], ['Customer refund', '$88.00'], ['Booked', 'Mon 10:15 am']],
  },
  unbooked('8H-23237', 'EX-3305', 'Virgo pendant', 'Libra pendant', [
    ['Return', 'Virgo pendant'],
    ['New order', 'Libra pendant'],
    ['Value', '$88.00'],
  ]),
  unbooked('8H-23019', 'EX-3306', 'Taurus pendant', 'Gemini pendant'),
  unbilled('8H-24431', '$152.95', 'Sun 4:38 pm', true),
  unbilled('8H-24454', '$60.95', 'Sun 11:44 am', true),
  unbilled('8H-24590', '$150.00', 'Sun 11:14 am', true),
  unbilled('8H-24079', '$54.95', 'Sun 3:27 pm', false),
  {
    id: '8H-24314',
    rule: 'billed',
    cause: 'Stock count wrong in NetSuite',
    text: 'Order 8H-24314 shipped, no invoice in NetSuite',
    row: 'Order 8H-24314 has no invoice',
    wrong: 'NetSuite says both items are out of stock. They left the warehouse on Sunday morning.',
    fix: 'Correct the stock in NetSuite, then mark order 8H-24314 as shipped and bill it.',
    owner: 'warehouse',
    fixedWhen: 'NetSuite shows order 8H-24314 as shipped and billed.',
    left: { system: 'HotWax', facts: [['Status', 'Completed'], ['Shipped', 'Sun 10:33 am'], ['Total', '$226.00']] },
    right: { system: 'NetSuite', facts: [['Status', 'Pending Fulfillment'], ['Lines', 'Backordered'], ['Total', '$226.00']] },
  },
  {
    id: '8H-24628',
    rule: 'engraving',
    cause: 'Field too short in NetSuite',
    text: 'Engraving on 8H-24628 is cut short',
    row: 'Engraving on 8H-24628 is cut short',
    wrong: 'The engraving field in NetSuite holds 40 characters, so the connector cut the text to fit.',
    fix: 'Make the field longer, then send this engraving again before the workshop starts on it.',
    owner: 'ops',
    fixedWhen: 'NetSuite has the whole engraving.',
    left: { system: 'Shopify', facts: [['Engraving', ENGRAVING]] },
    right: { system: 'NetSuite', facts: [['Engraving', 'Sun Sagittarius · Moon Capricorn · Risin']] },
    mended: [['Engraving', ENGRAVING]],
  },
  discountLost('8H-24656', '$286.40', '$358.00', '$71.60', 'Sun 12:17 pm'),
  discountLost('8H-24762', '$336.00', '$420.00', '$84.00', 'Sun 8:03 pm'),
  {
    id: '8H-24624',
    rule: 'online',
    cause: 'Payment still pending in Shopify',
    text: 'Order 8H-24624 isn’t in HotWax',
    row: 'Order 8H-24624 isn’t in HotWax',
    wrong: 'Its payment never cleared, so it was never sent on.',
    fix: 'Follow up on the payment in Shopify, or cancel the order.',
    owner: 'ops',
    fixedWhen: 'The order is in HotWax, or canceled in Shopify.',
    left: { system: 'Shopify', facts: [['Total', '$361.00'], ['Payment', 'Pending'], ['Placed', 'Sun 9:06 am']] },
    right: { system: 'HotWax', facts: [] },
  },
  {
    id: '8H-24726',
    rule: 'store',
    cause: 'New register not connected',
    text: 'Store sale 8H-24726 isn’t in HotWax',
    row: 'Store sale 8H-24726 isn’t in HotWax',
    wrong: 'The pop-up shop’s register is new. Its first sale was never sent on.',
    fix: 'Connect the register to HotWax, then send sale 8H-24726.',
    owner: 'stores',
    fixedWhen: 'HotWax has the sale, with its store.',
    left: { system: 'Shopify', facts: [['Total', '$580.00'], ['Store', 'Pop-up'], ['Sold', 'Sun 4:59 pm']] },
    right: { system: 'HotWax', facts: [] },
    mended: [['Total', '$580.00'], ['Store', 'Pop-up'], ['Status', 'Completed']],
  },
]

/** The thirteen, grouped by cause, most first. */
export const CAUSES = [...new Set(BREAKS.map((b) => b.cause))]
  .map((cause) => {
    const rows = BREAKS.filter((b) => b.cause === cause)
    return { cause, count: rows.length, owner: rows[0].owner }
  })
  .sort((a, b) => b.count - a.count)

/** Five of Sunday's records: what Shopify has, and what NetSuite has for each. */
export const SUNDAY = [
  { left: { k: 'Order 8H-24688', v: '$276.00' }, right: { k: 'Sales Order', v: '$276.00' } },
  { left: { k: 'Refund on 8H-23042', v: '$74.80' }, right: { k: 'Credit Memo', v: '$74.80' } },
  { left: { k: 'Exchange on 8H-23237', v: '$88.00' }, hole: { k: 'Nothing here', v: 'for ops' } },
  { left: { k: 'Order 8H-24687', v: '$60.95' }, right: { k: 'Sales Order', v: '$60.95' } },
  { left: { k: 'Refund on 8H-22988', v: '$88.00' }, hole: { k: 'Nothing here', v: 'for finance' } },
] as const

/** Who a break is for, inside a sentence. */
export const forTeam = (owner: Owner) => (owner === 'warehouse' || owner === 'stores' ? `for the ${owner}` : `for ${owner}`)

/** What a break is worth, as Shopify or HotWax has it. */
export const amountOf = (b: Break) => b.left.facts.find(([k]) => k === 'Total' || k === 'Refund' || k === 'Value')?.[1]

export const breakById = (id: string): Break => {
  const found = BREAKS.find((b) => b.id === id)
  if (!found) throw new Error(`No break ${id} in the Eighth House data`)
  return found
}
