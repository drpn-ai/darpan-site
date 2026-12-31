// Pick an assistant and the terminal shows how to add Darpan to it; every
// command copies. Claude Code is chosen first, so the prerendered page reads the
// same before JS loads.
import { useState } from 'react'
import { AI_CLIENTS, AI_SETUP } from '@/data/works-with'

type Client = (typeof AI_CLIENTS)[number]

function CopyLine({ prompt, text }: { prompt: string; text: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async (button: HTMLButtonElement) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      // No clipboard (an old browser, or permission refused): select the
      // line so a keyboard copy still works.
      const line = button.parentElement?.querySelector('.vl-term-text')
      if (line) window.getSelection()?.selectAllChildren(line)
    }
  }
  return (
    <span className="vl-term-line">
      <span className="vl-term-cmd">
        {/* A config line has no prompt; keep its gutter so it lines up. */}
        <span className="is-dim">{(prompt || ' ') + ' '}</span>
        <span className="vl-term-text">{text}</span>
      </span>
      <button
        type="button"
        className="vl-term-copy"
        aria-label={copied ? 'Copied' : `Copy: ${text}`}
        onClick={(e) => copy(e.currentTarget)}
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
    </span>
  )
}

export function AiSetup() {
  const [client, setClient] = useState<Client>('Claude Code')
  const setup = AI_SETUP[client]
  return (
    <>
      <ul className="vl-chips is-pick" aria-label="Your assistant">
        {AI_CLIENTS.map((name) => (
          <li key={name}>
            <button
              type="button"
              aria-pressed={name === client}
              onClick={() => setClient(name)}
            >
              {name}
            </button>
          </li>
        ))}
      </ul>
      <div className="vl-term" aria-label={`Adding Darpan to ${client}`}>
        <span className="vl-term-dots" aria-hidden />
        <code aria-live="polite">
          <CopyLine prompt="$" text="darpan login" />
          <CopyLine key={client} prompt={setup.prompt} text={setup.line} />
          <span className="vl-term-line is-q">
            <span className="vl-term-cmd">
              <span className="is-ask">&gt;</span>
              {' Which of yesterday’s refunds aren’t in NetSuite?'}
            </span>
          </span>
        </code>
      </div>
    </>
  )
}
