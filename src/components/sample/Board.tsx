// The sample morning: the thirteen breaks of one invented day, as a list you can
// open. Three things to try sit above it and work it. The rules on the left filter
// it (a drop-down on a phone), a break opens on the right (under its row on a
// phone), and "Tuesday" shows what the next check saw.
import { useRef, useState } from 'react'
import { Finding } from '@/components/sub/Finding'
import { keep } from '@/components/sub/keep'
import { BREAKS, RULES, forTeam, type Break, type RuleId } from '@/data/eighth-house'

type Day = 'monday' | 'tuesday'
type Shown = RuleId | 'all'

const TRY: readonly { k: string; p: string; day: Day; rule: Shown; id?: string }[] = [
  {
    k: 'Open the engraving',
    p: 'In NetSuite, it ends at “Risin.” On Tuesday, somebody would have cut that into gold.',
    day: 'monday',
    rule: 'engraving',
    id: '8H-24628',
  },
  {
    k: 'See the rule that passed',
    p: 'It read 193 orders to be sure, and every one of them was paid in full.',
    day: 'monday',
    rule: 'paid',
  },
  {
    k: 'Skip to Tuesday',
    p: 'Nine breaks are closed, and nobody crossed them off. Darpan saw each one fixed.',
    day: 'tuesday',
    rule: 'all',
  },
]

export function Board() {
  const box = useRef<HTMLDivElement>(null)
  const [day, setDay] = useState<Day>('monday')
  const [rule, setRule] = useState<Shown>('all')
  const [openId, setOpenId] = useState(BREAKS[0].id)
  // On a phone a break opens under its row, and every row starts closed.
  const [under, setUnder] = useState(false)

  const isClosed = (b: Break) => day === 'tuesday' && Boolean(b.mended)
  const rows = BREAKS.filter((b) => rule === 'all' || b.rule === rule)
  const shown = rows.find((b) => b.id === openId) ?? rows[0]
  const open = BREAKS.filter((b) => !isClosed(b))
  const openIn = (id: RuleId) => open.filter((b) => b.rule === id).length
  const picked = RULES.find((r) => r.id === rule)
  const finding = (b: Break) => (
    <Finding item={b} status={day === 'monday' ? 'new today' : 'open 2 days'} closed={isClosed(b)} as="h2" />
  )

  return (
    <>
      <div className="vl-caps vl-tries" data-reveal>
        {TRY.map((t) => (
          <div className="vl-cap" key={t.k}>
            <button
              type="button"
              className="k"
              onClick={() => {
                setDay(t.day)
                setRule(t.rule)
                setUnder(Boolean(t.id))
                if (t.id) setOpenId(t.id)
                box.current?.scrollIntoView({ block: 'start' })
              }}
            >
              {t.k} <span aria-hidden>&darr;</span>
            </button>
            <p>{t.p}</p>
          </div>
        ))}
      </div>

      <div className="vl-morning" ref={box} data-reveal>
        <div className="vl-morning-bar">
          <span className="vl-morning-title">
            Audit{' '}
            <span>
              <i>· </i>Eighth House
            </span>
          </span>
          <span className="vl-morning-days" role="group" aria-label="Which morning">
            <button type="button" aria-pressed={day === 'monday'} onClick={() => setDay('monday')}>
              Monday, 6:00 am
            </button>
            <button type="button" aria-pressed={day === 'tuesday'} onClick={() => setDay('tuesday')}>
              Tuesday, 6:00 am
            </button>
          </span>
        </div>
        <p className="vl-morning-line" aria-live="polite">
          {day === 'monday'
            ? '195 orders came in on Sunday. 13 things didn’t line up.'
            : 'A day later, 9 of Sunday’s 13 are fixed and closed. 4 are still open.'}
        </p>
        <label className="vl-morning-pick">
          <span>Show</span>
          <select value={rule} onChange={(e) => setRule(e.target.value as Shown)}>
            <option value="all">{open.length} · Every rule</option>
            {RULES.map((r) => (
              <option key={r.id} value={r.id}>
                {openIn(r.id) || '✓'} · {r.text}
              </option>
            ))}
          </select>
          <span className="m">{picked ? `${picked.read} read · fix ${picked.due}` : '7 rules, all checked'}</span>
        </label>
        <div className="vl-morning-cols">
          <div className="vl-morning-rules" role="group" aria-label="Rules">
            <button type="button" aria-pressed={rule === 'all'} onClick={() => setRule('all')}>
              <span>Every rule</span>
              <span className="n">{open.length}</span>
            </button>
            {RULES.map((r) => {
              const n = openIn(r.id)
              return (
                <button key={r.id} type="button" aria-pressed={rule === r.id} onClick={() => setRule(r.id)}>
                  <span>
                    {r.text}
                    <span className="m">
                      {r.read} read · fix {r.due}
                    </span>
                  </span>
                  <span className={`n${n === 0 ? ' is-clear' : ''}`}>{n === 0 ? '✓' : n}</span>
                </button>
              )
            })}
          </div>
          {shown ? (
            <>
              <div className="vl-morning-list">
                {rows.map((b) => (
                  <div key={b.id}>
                    <button
                      type="button"
                      className={`${isClosed(b) ? 'is-closed' : ''}${shown.id === b.id ? ' is-shown' : ''}`}
                      aria-expanded={under && shown.id === b.id}
                      onClick={() => {
                        setUnder(!(under && shown.id === b.id))
                        setOpenId(b.id)
                      }}
                    >
                      <span>
                        {keep(b.row)}
                        <span className="m">
                          {b.cause} · {forTeam(b.owner)}
                        </span>
                      </span>
                      {day === 'tuesday' ? (
                        <span className={`vl-verdict ${isClosed(b) ? 'ok' : 'drift'}`}>
                          {isClosed(b) ? 'closed' : 'open'}
                        </span>
                      ) : null}
                    </button>
                    {under && shown.id === b.id ? <div className="vl-morning-under">{finding(b)}</div> : null}
                  </div>
                ))}
              </div>
              <div className="vl-morning-detail">{finding(shown)}</div>
            </>
          ) : (
            <p className="vl-morning-clear">
              <span aria-hidden>✓</span>
              No breaks. All 193 orders are paid in full.
            </p>
          )}
        </div>
      </div>
    </>
  )
}
