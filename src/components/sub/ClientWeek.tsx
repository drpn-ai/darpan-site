// The first week with one client, step by step.
import { Band, To } from '@/components/sub/Sections'
import { Trace } from '@/components/sub/Trace'

export function ClientWeek() {
  return (
    <Band
      id="week"
      title="Try it with one client for a week."
      lede="Start with an order you remember going wrong. If Darpan finds it too, you’ll know it works."
    >
      <Trace
        stops={[
          {
            when: 'Day 1',
            where: 'Tell us about that order',
            what: (
              <>
                Pick the client and the day it happened. Their administrators{' '}
                <To page="/netsuite/access">connect NetSuite</To> and Shopify.
              </>
            ),
          },
          {
            when: 'Day 2',
            where: 'Look for it on your first list',
            what: 'The order should be there, with what went wrong. See what else turned up.',
            state: 'open',
          },
          {
            when: 'Days 3 to 6',
            where: 'Fix what you find',
            what: 'Fix each one the way you do today. Once something is fixed, it’s gone from the next morning’s list.',
            state: 'closed',
          },
          {
            when: 'Day 7',
            where: 'Decide if you want to keep it',
            what: 'If Darpan saved you time, bring in your next client. If it didn’t, stop there.',
          },
        ]}
      />
    </Band>
  )
}
