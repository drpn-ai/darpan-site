import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SplitBand, SubHero, To, Trademark } from '@/components/sub/Sections'
import { Table } from '@/components/sub/Table'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'Check the CSV your warehouse sends — Darpan'
const DESCRIPTION =
  'Darpan reads the CSV and JSON files your warehouse, carrier or marketplace sends, and checks every line against your own orders and invoices.'

export const Route = createFileRoute('/integrations/files')({
  component: FilesPage,
  head: () => pageHead('/integrations/files', TITLE, DESCRIPTION),
})

const LINES = [
  { n: '811', order: '8H-20914', fee: '$9.40', ok: true, say: 'yours' },
  { n: '812', order: '8H-20915', fee: '$9.40', ok: true, say: 'yours' },
  { n: '813', order: '7K-20915', fee: '$14.10', ok: false, say: 'no such order' },
  { n: '814', order: '8H-20917', fee: '$9.40', ok: true, say: 'yours' },
] as const

function FilesPage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/integrations/files"
        title="Check every line of the file they send."
        lede="A carrier’s bill or the warehouse’s nightly list, checked line by line against your own orders. You hear about the lines that don’t belong."
        link={{ href: '#connect', label: 'See how it connects' }}
        facts={[
          { k: 'CSV or JSON', p: 'with any columns' },
          { k: 'Nightly pickup', p: 'from a folder' },
          { k: 'Upload by hand', p: 'whenever you like' },
        ]}
      >
        <div
          className="vl-file"
          role="img"
          aria-label="A carrier’s file for November, 2,140 lines. Four of them shown: lines 811, 812 and 814 are for orders you have. Line 813 bills $14.10 for an order you never had. Three packages on the bill aren’t yours."
        >
          <div className="vl-file-head">
            <span>carrier-november.csv</span>
            <span>2,140 lines</span>
          </div>
          {LINES.map((l) => (
            <div className={`vl-file-row${l.ok ? '' : ' is-open'}`} key={l.n}>
              <span className="n">{l.n}</span>
              <span className="o">{l.order}</span>
              <span className="f">{l.fee}</span>
              <span className="s">{l.say}</span>
            </div>
          ))}
          <div className="vl-file-foot">Three packages on this bill aren’t yours.</div>
        </div>
      </SubHero>

      <Band
        id="who"
        kicker="Who sends you files"
        title="Somebody always sends a file."
        lede="It arrives every night or every month, and it can run to thousands of lines. Darpan reads every one."
      >
        <Table
          caption="Who sends a file, what is in it, and what Darpan checks it against"
          head={['It comes from', 'What’s in it', 'What’s checked']}
          rows={[
            ['Your warehouse', 'What shipped last night', 'Each shipment is for an order you sent them'],
            ['A carrier', 'The packages it’s charging you for', 'Each package is for an order you shipped'],
            ['A marketplace', 'What it sold for you', 'Each sale is in NetSuite, at the same amount'],
            ['A payment company', 'The orders it paid you for', 'Each payment is for one of your orders, at the right amount'],
            ['Your old system', 'Everything you moved', <>Each record is in <To page="/netsuite/go-live">the new one</To></>],
          ]}
        />
        <p className="vl-ww-foot">
          If your file holds something else, <To page="/agents/builder">tell Darpan what it should match</To>.
        </p>
      </Band>

      <SplitBand
        id="odd"
        kicker="When the file is wrong"
        title="If something’s off in the file, Darpan tells you."
        lede="Files go wrong in small ways, and one small thing can make the whole list wrong. Darpan checks the file before it checks what’s in it."
        visual={
          <ul className="vl-limits">
            <li>
              <h3>The columns are split by semicolons</h3>
              <p>Darpan says so and asks for commas, before a single line is read the wrong way.</p>
            </li>
            <li>
              <h3>A column has no name</h3>
              <p>Darpan tells you which one, so you can ask the warehouse about that column and nothing else.</p>
            </li>
            <li>
              <h3>The server isn’t the one it knows</h3>
              <p>Darpan remembers your server’s key from the first visit. If another machine answers, Darpan disconnects.</p>
            </li>
          </ul>
        }
      />

      <Band id="connect" kicker="Connecting it" title="A folder, or by hand.">
        <div className="vl-caps">
          {[
            {
              k: 'Show it one file',
              p: 'A sample is enough. Darpan reads the headings itself, so there’s no list of columns to type.',
            },
            {
              k: 'Leave the rest in a folder',
              p: 'Give Darpan a sign-in to your SFTP server, the folder and a time. It picks up each new file.',
            },
            {
              k: 'Or upload it yourself',
              p: 'If it comes by email, upload the attachment and press Run. The folder saves you that step.',
            },
          ].map((s) => (
            <div className="vl-cap" key={s.k} data-reveal>
              <div className="k">{s.k}</div>
              <p>{s.p}</p>
            </div>
          ))}
        </div>
        <p className="vl-ww-foot">
          Darpan moves a file it has read into an archive folder, and leaves the result on the same server, so its
          sign-in has to be able to move and write files. <To page="/security">Everywhere else, it never changes a record</To>. Is
          it an Excel file? Save it as CSV first.
        </p>
      </Band>

      <NextPages
        pages={[
          ['/integrations/databases', 'When you can reach the table behind the file, read that instead.'],
          ['/product/run', 'How a line in a file finds its order in another system.'],
          ['/product/audit', 'Put the file’s rules on the same morning list as the rest.'],
        ]}
      />
      <PageClose
        title="Every line of the file gets checked."
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <Trademark />
      <JsonLd graph={pageGraph('/integrations/files', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
