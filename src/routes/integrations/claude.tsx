import { createFileRoute } from '@tanstack/react-router'
import { PageClose } from '@/components/PageClose'
import { VlPage } from '@/components/VlChrome'
import { AiSetup } from '@/components/AiSetup'
import { JsonLd } from '@/components/JsonLd'
import { useReveal } from '@/components/useReveal'
import { Band, NextPages, SubHero, To, Trademark } from '@/components/sub/Sections'
import { Prompt } from '@/components/sub/Pictures'
import { Caps, Questions } from '@/components/sub/TwoStories'
import { Table } from '@/components/sub/Table'
import { pageGraph, pageHead } from '@/data/site'

const TITLE = 'Ask Claude about your NetSuite and Shopify orders — Darpan'
const DESCRIPTION =
  'Claude can look up one order. Darpan has already checked all of them, so your assistant can tell you which others broke. With five questions to copy.'

export const Route = createFileRoute('/integrations/claude')({
  component: WithClaudePage,
  head: () => pageHead('/integrations/claude', TITLE, DESCRIPTION),
})

const PROMPTS = [
  {
    title: 'Where is this order?',
    text: 'Find Shopify order [number] in NetSuite. Tell me its status, its invoice and its tracking number, and anything that’s still open on it.',
  },
  {
    title: 'What’s waiting to be billed?',
    text: 'List NetSuite Sales Orders in Pending Billing that shipped more than three days ago. Show the order, the ship date and the total, oldest first.',
  },
  {
    title: 'Why are these two different?',
    text: 'Compare order [number] in Shopify and in NetSuite, line by line. Show me only what differs: items, quantities, discounts, tax and shipping.',
  },
  {
    title: 'Was this refund booked?',
    text: 'Order [number] was refunded in Shopify. Find the credit memo or the cash refund for it in NetSuite, and tell me if the amounts are the same.',
  },
  {
    title: 'What happened to this one?',
    text: 'Tell me the story of order [number] from the sale to today, with the date of each step in Shopify and in NetSuite. Say where it stopped.',
  },
] as const

const MONDAY = [
  { k: '“What’s mine this morning?”', p: 'You run ops, and there are thirteen breaks. It shows you the six that are for ops, and what to do about each one.' },
  { k: '“Who else is waiting?”', p: 'A customer calls about an exchange. You help them, then ask which other exchanges stopped in the same place.' },
  { k: '“Is it getting better?”', p: 'You fixed the billing run last week. Ask how many orders have shipped without an invoice since then.' },
] as const

const QUESTIONS = [
  {
    q: 'Does it work with ChatGPT?',
    a: 'It works with Codex, which is OpenAI’s assistant for your own computer. The ChatGPT and Claude websites can’t add Darpan yet.',
  },
  {
    q: 'Can it change anything?',
    a: 'It can change things in Darpan if your role allows it, such as a rule. It can’t change a record in Shopify, HotWax or NetSuite.',
  },
  {
    q: 'Where does our data go?',
    a: 'What your assistant reads goes to the company that runs it, under your own account. It never sees a saved password.',
    links: [['What your assistant reads', '/security']],
  },
  {
    q: 'I don’t use a terminal. Can I still ask?',
    a: 'Yes. Ask Darpan’s own agent, Analyst, in the app. There’s nothing to install.',
    links: [['Analyst', '/agents/analyst']],
  },
] as const

function WithClaudePage() {
  useReveal()
  return (
    <VlPage>
      <SubHero
        page="/integrations/claude"
        title="Claude can look up one order. Darpan has checked them all."
        lede="Ask about an order, and your assistant can find it. To know how many others have the same problem, someone has to check every order. Darpan did that this morning."
        link={{ href: '#prompts', label: 'Copy five questions' }}
        facts={[
          { k: 'Every order', p: 'checked before you ask' },
          { k: 'Your access', p: 'it sees what you see' },
          { k: 'One sign-in', p: 'good for seven days' },
        ]}
      >
        <div
          className="vl-scene"
          role="img"
          aria-label="In Claude, you ask where order 8H-24431 is. Claude, reading NetSuite, answers that it shipped on Sunday and is waiting to be billed. You ask whether it’s the only one. Claude asks Darpan and answers no: five of Sunday’s 134 shipments have no invoice, four with finance and one with the warehouse."
        >
          <div className="vl-chat-you">Where is order 8H-24431?</div>
          <div className="vl-chat-agent">
            <span className="vl-msg-meta">Claude, reading NetSuite</span>
            It shipped on Sunday. NetSuite still has it in Pending Billing.
          </div>
          <div className="vl-chat-you">Is it the only one?</div>
          <div className="vl-chat-agent">
            <span className="vl-msg-meta">Claude, asking Darpan</span>
            No. Five of Sunday’s 134 shipments have no invoice. Four are with finance, one is with the warehouse.
          </div>
        </div>
      </SubHero>

      <Band id="monday" title="What would you ask on a Monday?">
        <Caps items={MONDAY} />
      </Band>

      <Band
        id="which"
        title="Which one should you ask?"
        lede={
          <>
            Keep asking NetSuite and Shopify about single orders. When the question is about every order, ask{' '}
            <To page="/product/audit">the check that read them</To>.
          </>
        }
      >
        <Table
          caption="Which questions suit a chat and which suit a daily check"
          head={['You want to know', 'Asking NetSuite or Shopify', 'Asking Darpan']}
          rows={[
            ['What happened to one order', 'Yes. This is what it’s best at.', 'Yes, with the records it has read in each system.'],
            ['A list from inside NetSuite', 'Yes, up to about 5,000 rows at a time.', 'Yes, all of it.'],
            ['Whether every order arrived', 'It reads in batches, so a gap is easy to miss.', 'Yes. It reads every order, in both systems.'],
            ['What was open last week, and still is', 'Only if you saved last week’s answer.', 'Yes. Each break shows the day it was found.'],
            ['Who should fix it', 'It can suggest someone.', 'Yes. Your team set that once.'],
          ]}
        />
        <p className="vl-demo-fine" data-reveal>
          The 5,000 rows come from{' '}
          <a href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_4160616848.html">
            Oracle’s questions and answers about its AI connector
          </a>
          , checked December 29, 2026.
        </p>
      </Band>

      <Band
        id="connect"
        title="Install it, sign in, and ask."
        lede={
          <>
            We turn it on for you. You install the Darpan CLI, a small program for your Mac’s terminal, with{' '}
            <a className="vl-in" href="https://docs.drpn.ai/getting-started/set-up-darpan-cli">
              the steps in our docs
            </a>
            . These two lines then sign you in, and add Darpan to your assistant.
          </>
        }
      >
        <div className="vl-ai" data-reveal>
          <AiSetup />
        </div>
      </Band>

      <Band
        id="prompts"
        title="Five questions to ask in Claude."
        lede="They use the connectors NetSuite and Shopify offer, so you can try them without Darpan. Put your order number in place of [number]."
      >
        <ol className="vl-prompts">
          {PROMPTS.map((p, i) => (
            <Prompt key={p.title} n={i + 1} title={p.title} text={p.text} />
          ))}
        </ol>
      </Band>

      <Band id="questions" title="Before you connect it.">
        <Questions items={QUESTIONS} />
      </Band>

      <NextPages
        pages={[
          ['/agents/analyst', 'Ask the same kind of question inside Darpan, and keep the answer.'],
          ['/netsuite/connectors', 'What your connector can tell you, and what it leaves out.'],
          ['/security', 'What your assistant can see, and who else sees it.'],
        ]}
      />
      <PageClose
        title="The counting is done before you ask."
        link={{ href: '/tour/sample', label: 'Open a sample morning' }}
      />
      <Trademark />
      <JsonLd graph={pageGraph('/integrations/claude', TITLE, DESCRIPTION)} />
    </VlPage>
  )
}
