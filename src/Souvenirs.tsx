import { content } from './content/content';
export function Pearls() {
  return (
    <svg className="pearls" aria-hidden="true" viewBox="0 0 190 48">
      <path d="M5 7Q95 78 185 7" fill="none" stroke="var(--accent)" />
      {Array.from({ length: 21 }, (_, i) => {
        const t = i / 20;
        return (
          <g
            key={i}
            transform={`translate(${5 + t * 180} ${7 + 142 * t * (1 - t)})`}
          >
            <circle r="4.4" fill="#d6e7ed" stroke="white" />
            <circle cx="-1" cy="-1" r="1.6" fill="white" />
          </g>
        );
      })}
    </svg>
  );
}
export function Souvenirs() {
  return (
    <div className="souvenirPile">
      <svg
        aria-label={content.memories.length + ' memories'}
        role="img"
        className="slip"
        viewBox="0 0 134 84"
      >
        <path
          fill="var(--paper)"
          stroke="white"
          strokeWidth="3"
          d="M3 4h128v76l-9-4-9 4-9-4-9 4-9-4-9 4-9-4-9 4-9-4-9 4-9-4-9 4-9-4-9 4z"
        />
        <text x="12" y="23">
          KEEPSAKE RECEIPT
        </text>
        <text x="12" y="44" className="large">
          {content.memories.length} memories
        </text>
        {Array.from({ length: 28 }, (_, i) => (
          <rect
            key={i}
            x={12 + i * 3.8}
            y="53"
            width={(i % 3) + 1}
            height="12"
          />
        ))}
      </svg>
      <svg aria-hidden="true" className="band" viewBox="0 0 194 36">
        <rect
          x="2"
          y="2"
          width="190"
          height="32"
          rx="10"
          fill="var(--pink)"
          stroke="white"
          strokeWidth="4"
        />
        <text x="19" y="22">
          ★  ALL ACCESS  ★
        </text>
      </svg>
      <svg
        role="img"
        aria-label={'Now playing ' + (content.musicCardTitle ?? '')}
        className="song"
        viewBox="0 0 180 87"
      >
        <rect
          x="2"
          y="2"
          width="176"
          height="83"
          rx="9"
          fill="var(--mist)"
          stroke="white"
          strokeWidth="4"
        />
        <text x="14" y="21">
          ♫ NOW PLAYING
        </text>
        <text
          x="14"
          y="49"
          className="large"
          textLength={
            content.musicCardTitle && content.musicCardTitle.length > 18
              ? 150
              : undefined
          }
          lengthAdjust="spacingAndGlyphs"
        >
          {content.musicCardTitle}
        </text>
        <path d="M14 65h151" stroke="var(--sea)" strokeWidth="3" />
        <path d="M14 65h67" stroke="var(--ink)" strokeWidth="3" />
        <circle cx="81" cy="65" r="4" />
      </svg>
    </div>
  );
}
