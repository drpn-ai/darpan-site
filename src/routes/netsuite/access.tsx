import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SubHero, To, Trademark } from '@/components/sub/Sections'
import { Table } from '@/components/sub/Table'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'The NetSuite role Darpan asks for — Darpan'
const DESCRIPTION =
  'Each permission on the NetSuite role Darpan uses, its level and the reason for it, what your administrator sets up, and how to turn it off.'

export const Route = createFileRoute('/netsuite/access')({
  component: AccessPage,
  head: () => pageHead('/netsuite/access', TITLE, DESCRIPTION),
})

function RoleCard() {
  return (
    <div
      className="vl-role"
      role="img"
      aria-label="What the Darpan role can do. See orders, invoices, returns and refunds: yes. See items, accounts and currencies: yes. Add a file, if you want one: optional. Create or change a record: no. Delete a record: no."
    >
      <div className="vl-role-head">
        <span>What the Darpan role can do</span>
      </div>
      {[
        ['See orders, invoices, returns and refunds', 'Yes'],
        ['See items, accounts and currencies', 'Yes'],
        ['Add a file, if you want one', 'Optional'],
        ['Create or change a record', 'No'],
        ['Delete a record', 'No'],
      ].map(([k, answer]) => (
        <div className="vl-role-row" key={k}>
          <span>{k}</span>
          <span className={answer === 'Yes' ? 'is-yes' : undefined}>{answer}</span>
        </div>
      ))}
    </div>
  )
}

const PERMISSIONS: ReadonlyArray<readonly [string, string, string]> = [
  ['Log in using OAuth 2.0 Access Tokens', 'Full', 'The sign-in. NetSuite offers only None or Full.'],
  ['REST Web Services', 'Full', 'Carries each query and what it returns. NetSuite offers only None or Full.'],
  ['SuiteAnalytics Workbook', 'Edit', 'Lets Darpan read records with a query, in SuiteQL. NetSuite offers only None or Edit.'],
  ['Find Transaction', 'View', 'Opens the transaction table.'],
  ['Sales Order', 'View', 'Orders.'],
  ['Cash Sale', 'View', 'Orders paid at once.'],
  ['Item Fulfillment', 'View', 'Shipments.'],
  ['Invoice', 'View', 'Billing.'],
  ['Return Authorization', 'View', 'Returns.'],
  ['Item Receipt', 'View', 'Returned goods received.'],
  ['Credit Memo', 'View', 'Credits.'],
  ['Customer Refund', 'View', 'Refunds.'],
  ['Cash Sale Refund', 'View', 'Refunds on orders paid at once.'],
  ['Customer Deposit', 'View', 'Money taken before billing.'],
  ['Items', 'View', 'The SKU on each line.'],
  ['Currency', 'View', 'Amounts in other currencies.'],
  ['Accounts', 'View', 'One optional check looks for an account number.'],
  ['Shipping Items', 'View', 'The ship method, by name.'],
  ['Documents and Files', 'Create', 'Optional. Lets Darpan add a file to your File Cabinet. Leave it out if you don’t want files there.'],
]

function AccessPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/netsuite/access"
        title="Read-only on every record."
        lede="Your NetSuite administrator gives Darpan one role. Every record on it is set to View. This page lists each permission, and why it’s there."
        link={{ href: '/security', label: 'How we keep your data' }}
        facts={[
          { k: '1 role', p: 'made for Darpan' },
          { k: 'View only', p: 'on every record' },
          { k: '1 click', p: 'to cut off access' },
        ]}
      >
        <RoleCard />
      </SubHero>
      <Band
        id="permissions"
        kicker="The list"
        title="Nineteen permissions, each with a reason."
        lede={
          <>
            Three say more than View, because NetSuite offers nothing lower for them. A fourth is optional, and
            lets Darpan add a file. None of the four opens a record for editing, and Darpan{' '}
            <To page="/security">never changes one</To>.
          </>
        }
      >
        <Table
          caption="Permissions on the Darpan role"
          head={['Permission', 'Level', 'Why']}
          mono={1}
          tight
          rows={PERMISSIONS}
        />
      </Band>

      <Band
        id="setup"
        kicker="What your administrator does, once"
        title="Four steps, and nothing to install."
      >
        <div className="vl-caps is-four">
          {[
            { k: 'Switch on three features', p: 'REST Web Services, SuiteAnalytics Workbook and OAuth 2.0, if they aren’t on yet.' },
            { k: 'Add the role', p: 'The nineteen permissions above, given to one user, for every subsidiary your store posts to.' },
            { k: 'Add an integration', p: 'One record for Darpan, with Client Credentials and REST Web Services checked.' },
            { k: 'Upload the certificate', p: 'It ties the user, the role and that record together. Darpan signs in with its private key.' },
          ].map((s) => (
            <div className="vl-cap" key={s.k} data-reveal>
              <div className="k">{s.k}</div>
              <p>{s.p}</p>
            </div>
          ))}
        </div>
        <p className="vl-ww-foot" data-reveal>
          Want to try it in a sandbox first? It needs a certificate of its own, uploaded again after each refresh.
        </p>
      </Band>

      <Band id="questions" kicker="What administrators ask" title="Before you hand over a role.">
        <dl className="vl-faq" data-reveal>
          <div>
            <dt>Do you need an Administrator login?</dt>
            <dd>No. Please don’t give us one.</dd>
          </div>
          <div>
            <dt>How does Darpan sign in?</dt>
            <dd>With a certificate, over OAuth 2.0. Darpan keeps its private key, stored encrypted and never shown again. A certificate lasts up to two years, and NetSuite emails your administrators before it runs out.</dd>
          </div>
          <div>
            <dt>Does it use a license?</dt>
            <dd>NetSuite counts licenses by login email. A new user for Darpan takes one, and is the safer choice. Someone with a full license can hold the role for free, as long as they have no global permissions.</dd>
          </div>
          <div>
            <dt>Will it slow our connector down?</dt>
            <dd>NetSuite’s own connector, no, because the limit doesn’t cover it. Another one may have to try again now and then, because Darpan’s requests count toward the same limit. You can cap its share on its integration record.</dd>
          </div>
          <div>
            <dt>Can I see what it read?</dt>
            <dd>Yes. The integration record in NetSuite keeps a log of each query, and what came back.</dd>
          </div>
          <div>
            <dt>Can the role see customers’ names?</dt>
            <dd>Yes. A NetSuite order carries the customer’s name, email and address, and the role opens orders. Darpan reads only the columns in its query, and you can preview it first.</dd>
          </div>
          <div>
            <dt>Does it see every subsidiary?</dt>
            <dd>You choose on the role: all of them, or some. Pick every one your store posts to, or its orders will look missing.</dd>
          </div>
          <div>
            <dt>How do I turn it off?</dt>
            <dd>Press Revoke beside the certificate in NetSuite. Darpan can’t sign in again after that, and a sign-in already open runs out within the hour.</dd>
          </div>
        </dl>
      </Band>
      <NextPages
        pages={[
          ['/security', 'Where your data sits, who can see it and for how long.'],
          ['/netsuite/rules', 'Twelve rules Darpan can check with this role.'],
          ['/integrations', 'What your other systems need, once NetSuite is ready.'],
        ]}
      />
      <PageClose
        title="One role to give. One button to take it back."
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <Trademark />
      <JsonLd graph={pageGraph('/netsuite/access', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
