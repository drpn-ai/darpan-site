import { Film, clock, useFilm } from '@/components/sub/Film'

// The tour: the product film and its twelve stops, by name. Each stop is one of
// the film's own numbered captions, at the second it appears (read from
// public/video/darpan-demo.mp4). Pick one to jump there; the stop being shown
// lights up as the film plays. No audio track.
const ACTS = [
  {
    name: 'Build it in plain words',
    stops: [
      { t: 7, n: '01', p: 'An empty audit' },
      { t: 24, n: '02', p: 'Say how it should run' },
      { t: 44, n: '03', p: 'Approve the drafts' },
      { t: 65, n: '04', p: 'Refunds and exchanges' },
      { t: 88, n: '05', p: 'Pick what it reads' },
      { t: 144, n: '06', p: 'Set the time' },
    ],
  },
  {
    name: 'Read it the next morning',
    stops: [
      { t: 166, n: '07', p: 'Every rule, every system' },
      { t: 170, n: '08', p: 'Breaks, by cause' },
      { t: 178, n: '09', p: 'Open one' },
      { t: 189, n: '10', p: 'A cut-off engraving' },
      { t: 204, n: '11', p: 'One list, with teams' },
      { t: 219, n: '12', p: 'What it checked' },
    ],
  },
] as const

export const STOPS = ACTS.flatMap((act) => [...act.stops])
export const END = 229 // the film's length in seconds

export function TourPlayer() {
  const film = useFilm()
  // The stop on screen: the last one whose start has passed.
  const passed = film.started ? STOPS.filter((s) => film.now + 0.25 >= s.t) : []
  const active = passed.at(-1)?.n
  return (
    <>
      <figure className="vl-demo" data-reveal>
        <Film
          film={film}
          name="darpan-demo"
          seconds={END}
          label="The tour: a team tells Builder, one of Darpan's agents, how its business should run, approves the checks it drafts and sets when they run. The next morning every system is checked, and every break is listed under its cause, with its team."
        />
        <figcaption className="vl-demo-fine">
          Eighth House is a jewelry brand we made up. The app calls a break a finding. No sound.
        </figcaption>
      </figure>
      <div className="vl-acts" data-reveal>
        {ACTS.map((act) => (
          <section key={act.name}>
            <h2>{act.name}</h2>
            <ol>
              {act.stops.map((s) => (
                <li key={s.n}>
                  <button type="button" aria-current={s.n === active ? 'step' : undefined} onClick={() => film.play(s.t)}>
                    <span className="n">{s.n}</span>
                    <span>{s.p}</span>
                    <span className="t">{clock(s.t)}</span>
                  </button>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </>
  )
}
