// What the prerendered site must hold. `npm run check` reads this after a build
// (see check-site.mjs). Add a page's expectations before building the page.

/** @type {Array<{ path: string; title: string; mustContain: string[] }>} */
export const PAGES = [
  {
    path: '/',
    title: 'Darpan',
    mustContain: [
      'For teams running Shopify and NetSuite',
      'Every sync says it worked. Darpan checks that it did.',
      'Integrations confirm the hand-off, not the result.',
      'Daily order reconciliation for ops teams.',
      'It lists each one that didn’t make it, with the team that fixes it.',
      'Start where you are',
      'We have a big sale coming',
      'The fraud screen worked. The order shipped anyway.',
      'Each was telling the truth.',
      'This customer was never going to call.',
      'Also found this month, at a jewelry brand:',
      'What teams ask first.',
      'How long does setup take?',
      'You approve each one.',
      'about $11,000 of orders',
      'Investigator, another agent, suggests the cause.',
      'None of it was a month-end problem.',
      'At one brand, one in a hundred orders broke between two systems in a month',
      'From your words to a daily check.',
      'Builder is one of Darpan’s agents.',
      'fixed while its cause is fresh',
      'Anywhere two systems have to line up.',
      'Every closed deal has an active subscription.',
      'Your records stay yours.',
      'The close becomes a review, not a rescue.',
      'Make every day a close day. Each break gets fixed while it’s still small.',
      'Talk to us',
    ],
  },
  {
    path: '/talk',
    title: 'Talk to us',
    mustContain: [
      'Tell us which systems you run.',
      'Work email',
      'Which systems do you run?',
      'We use this to write back to you.',
    ],
  },
  { path: '/notes', title: 'Notes', mustContain: ['Notes'] },
  {
    path: '/privacy',
    title: 'Privacy',
    mustContain: ['People who use the Darpan app', 'In the Darpan app', 'Amazon Web Services'],
  },
  {
    path: '/terms',
    title: 'Terms of agreement',
    mustContain: ['Who this is between', 'Your records stay yours.', 'Limits on responsibility', 'Which law applies'],
  },
  {
    path: '/security',
    title: 'Security: what Darpan reads',
    mustContain: [
      'What Darpan reads, and where it stays',
      'Send us your security questions',
      'It reads, and leaves your records alone.',
      'archives the files it has read',
      'Credentials stay sealed.',
      'Each company works in its own space.',
      'Encrypted in transit and at rest.',
      'in the United States (Ohio)',
      'It makes Claude, the model behind Darpan’s agents',
      'It counts how people use the app and records their sessions',
      'Orders, payments, fulfillments, refunds, returns, exchanges and products.',
      'No customer’s name, email, phone or address.',
    ],
  },
  {
    path: '/product',
    title: 'Audit, Run, Pulse, Insight',
    mustContain: ['Start with the question you have.', 'Run or audit?'],
  },
  {
    path: '/product/audit',
    title: 'Audit',
    mustContain: ['Know what broke overnight without opening three systems.', 'One brain checks them all.', 'It stays on the list until it’s fixed.', 'Can you trust an empty list?'],
  },
  {
    path: '/product/run',
    title: 'Run',
    mustContain: ['Two systems don’t match? Find out which orders.', 'Refund on 8H-22988', 'When would you run one?'],
  },
  {
    path: '/product/pulse',
    title: 'Pulse',
    mustContain: ['Find out today, while the order can still ship on time.', 'You decide what late means.', 'What if the job runs, but brings nothing in?'],
  },
  {
    path: '/product/insight',
    title: 'Insight',
    mustContain: ['Stop building the same report every week.', 'any API endpoint you choose', 'Save forty insights. NetSuite won’t notice.'],
  },
  {
    path: '/agents',
    title: 'Six agents',
    mustContain: ['The audit finds what broke.', 'Agents help with the rest.', 'Rules check. Agents explain. You decide.', 'Talk to us'],
  },
  {
    path: '/agents/builder',
    title: 'Builder',
    mustContain: ['Tell it a rule. It writes the check.', 'waits for your yes', 'Tell it two rules at once, and it writes two checks.'],
  },
  {
    path: '/agents/scout',
    title: 'Scout',
    mustContain: ['The sale ends Sunday. Your checks already know.', 'An email can’t tell it what to do'],
  },
  {
    path: '/agents/investigator',
    title: 'Investigator',
    mustContain: ['It finds out why an order broke.', 'Explain a break once, and Darpan remembers.', 'It never closes a break'],
  },
  {
    path: '/agents/advisor',
    title: 'Advisor',
    mustContain: ['The next step, based on how your team fixed it before.', 'Your team still makes the fix.'],
  },
  {
    path: '/agents/reporter',
    title: 'Reporter',
    mustContain: ['The whole morning in two sentences.', 'The email has the rest.'],
  },
  {
    path: '/agents/analyst',
    title: 'Analyst',
    mustContain: ['Ask your orders a question.', 'It never sees your orders.'],
  },
  {
    path: '/integrations',
    title: 'Integrations',
    mustContain: ['Keep the systems you have. Darpan checks between them.', 'Darpan can easily connect with anything that has an API, a database or a file export.', 'Is yours on the list?', 'registered trademarks of Oracle'],
  },
  {
    path: '/netsuite',
    title: 'What didn’t reach NetSuite',
    mustContain: ['What didn’t reach NetSuite, and who fixes it.', 'Not every missing order is a mistake.', 'registered trademarks of Oracle'],
  },
  {
    path: '/netsuite/rules',
    title: 'Twelve rules',
    mustContain: ['Twelve NetSuite checks worth starting with.', 'Every completed exchange is in NetSuite.', 'Every refund is in NetSuite, to the cent.', 'Talk to us', 'registered trademarks of Oracle'],
  },
  {
    path: '/netsuite/orders',
    title: 'never get billed',
    mustContain: ['Find the orders that won’t get billed on their own.', 'registered trademarks of Oracle'],
  },
  {
    path: '/netsuite/returns',
    title: 'refund',
    mustContain: ['Find the refund NetSuite never booked.', 'registered trademarks of Oracle'],
  },
  {
    path: '/netsuite/connectors',
    title: 'See what your connector never saw',
    mustContain: ['April 1, 2027', 'See what your connector never saw.', 'It never changes a record. The fix stays with you.', 'registered trademarks of Oracle'],
  },
  {
    path: '/netsuite/access',
    title: 'The NetSuite role Darpan asks for',
    mustContain: ['Read-only on every record.', 'Please don’t give us one.', 'registered trademarks of Oracle'],
  },
  {
    path: '/integrations/shopify',
    title: 'Shopify',
    mustContain: ['Follow every Shopify order past the thank-you page.', 'It never asks Shopify for your customer’s name.', 'Talk to us', 'registered trademarks of Oracle'],
  },
  {
    path: '/integrations/hotwax',
    title: 'HotWax',
    mustContain: ['Know what got stuck on either side of HotWax.', 'Every Shopify order is in HotWax.', 'Every item HotWax ships is billed in NetSuite.', 'Talk to us', 'registered trademarks of Oracle'],
  },
  {
    path: '/integrations/databases',
    title: 'database',
    mustContain: ['No connector for it? Darpan can still check it.', 'read-only account', 'Talk to us', 'registered trademarks of Oracle'],
  },
  {
    path: '/integrations/files',
    title: 'CSV',
    mustContain: ['Check every line of the file they send.', 'Somebody always sends a file.', 'registered trademarks of Oracle'],
  },
  {
    path: '/integrations/slack',
    title: 'Your team works in Slack',
    mustContain: ['Your team works in Slack. So does Darpan.', 'It won’t become a channel you mute.', 'Read AI notes', 'registered trademarks of Oracle'],
  },
  {
    path: '/integrations/claude',
    title: 'Ask Claude about your NetSuite and Shopify orders',
    mustContain: ['Claude can look up one order. Darpan has checked them all.', 'Five questions to ask in Claude.', 'registered trademarks of Oracle'],
  },
  {
    path: '/consultants',
    title: 'NetSuite consultants: know before your client calls',
    mustContain: ['Know before your client calls.', 'You still make the fix.', 'registered trademarks of Oracle'],
  },
  {
    path: '/netsuite/go-live',
    title: 'After a NetSuite go-live',
    mustContain: ['Every order arrived, and you can show it.', 'What to check, and when.', 'registered trademarks of Oracle'],
  },
  {
    path: '/tour',
    title: 'Tour',
    mustContain: ['Watch Darpan find every break.', 'A break is one thing that didn’t line up between two systems.', 'A cut-off engraving', 'Eighth House is a jewelry brand we made up.', 'Talk to us'],
  },
  {
    path: '/tour/sample',
    title: 'A sample morning',
    mustContain: ['Open one morning’s list.', 'a jewelry brand we made up', 'Skip to Tuesday', '13 things didn’t line up', 'Tuesday, 6:00 am'],
  },
  {
    path: '/about',
    title: 'About',
    mustContain: [
      'Darpan means mirror.',
      'Aditi Patel',
      'Not a month-end problem.',
      'Follow Darpan on LinkedIn',
      'Talk to us',
    ],
  },
]

// Pages whose visible text must avoid BANNED (the voice rules).
export const VOICE_CHECKED = [
  '/',
  '/talk',
  '/security',
  '/product',
  '/product/audit',
  '/product/run',
  '/product/pulse',
  '/product/insight',
  '/agents',
  '/agents/builder',
  '/agents/scout',
  '/agents/investigator',
  '/agents/advisor',
  '/agents/reporter',
  '/agents/analyst',
  '/integrations',
  '/netsuite',
  '/netsuite/rules',
  '/netsuite/orders',
  '/netsuite/returns',
  '/netsuite/connectors',
  '/netsuite/access',
  '/integrations/shopify',
  '/integrations/hotwax',
  '/integrations/databases',
  '/integrations/files',
  '/integrations/slack',
  '/integrations/claude',
  '/consultants',
  '/netsuite/go-live',
  '/tour',
  '/tour/sample',
  '/about',
]

export const BANNED = [
  /\bagree(ment)?s?\b/i,
  /ai-powered/i,
  /agentic/i,
  /seamless/i,
  /single source of truth/i,
  /real-time/i,
  /observability/i,
  /trust your data/i,
  /reconcil/i,
  /revenue leakage/i,
  /360°/,
]

// Exact sentences exempt from BANNED: the category line in the homepage subhead.
// Only this wording passes; any other "reconcil" still fails.
export const VOICE_ALLOWED = ['Daily order reconciliation for ops teams.']

// Paths nothing may link to; each needs a 301 to / in netlify.toml.
export const RETIRED = ['/why', '/customers']

// When true, every .vl-* class selector in the stylesheet must be used in src/.
export const CHECK_UNUSED_CSS = true

/** Pages that public/llms.txt leaves out on purpose. */
export const LLMS_LEAVES_OUT = ['/privacy', '/terms', '/talk-form']
