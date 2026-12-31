// Who wrote a note: Aditi's writing portrait (her own pencil drawing,
// cropped to her face and the hand at her chin; the paper behind her is
// tinted warm grey so the white hand keeps its shape at byline size), her
// name, and the date. Her name leads to About, unless the byline sits in a card
// that is a link already.
export function Byline({
  date,
  small,
  inLink = false,
}: {
  date?: string
  small?: boolean
  inLink?: boolean
}) {
  return (
    <span className={`vl-byline${small ? ' is-small' : ''}`}>
      <img
        src="/team/aditi-patel-writing-face.webp"
        alt=""
        width={240}
        height={240}
        loading="lazy"
      />
      <span>
        {inLink ? (
          <span className="vl-byline-name">Aditi Patel</span>
        ) : (
          <a className="vl-byline-name" href="/about">
            Aditi Patel
          </a>
        )}
        <span className="vl-byline-meta">
          <span className="vl-keep">Founder, Darpan</span>
          {date ? (
            <>
              {' · '}
              <span className="vl-keep">{date}</span>
            </>
          ) : null}
        </span>
      </span>
    </span>
  )
}
