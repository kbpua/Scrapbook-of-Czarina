import { useId, useSyncExternalStore } from 'react';
const compact = window.matchMedia('(max-width:699px)');
function subscribe(callback: () => void) {
  compact.addEventListener('change', callback);
  return () => compact.removeEventListener('change', callback);
}
function useCompact() {
  return useSyncExternalStore(subscribe, () => compact.matches);
}
export function Coast({ wheel = true }: { wheel?: boolean }) {
  const small = useCompact();
  const id = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 1000 510"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className="coast"
    >
      <defs>
        <linearGradient id={id} x2=".3" y2="1">
          <stop stopColor="var(--mist)" />
          <stop offset=".6" stopColor="var(--sky)" />
          <stop offset="1" stopColor="var(--sea)" />
        </linearGradient>
      </defs>
      <path fill={`url(#${id})`} d="M0 0h1000v510H0z" />
      <circle cx="714" cy="178" r="46" fill="var(--paper)" opacity=".85" />
      <g fill="var(--paper)" opacity=".66">
        {[70, 354, 600, 890].map((x, i) => (
          <path
            key={x}
            transform={`translate(${x} ${55 + 35 * (i % 3)})`}
            d="M0 17q0-12 17-11 9-23 31-9 18-7 24 9 17-3 22 11z"
          />
        ))}
      </g>
      <g fill="var(--accent)" opacity=".55">
        {Array.from({ length: small ? 17 : 33 }, (_, i) => {
          const h = 15 + ((i * 31) % 65);
          return <path key={i} d={`M${i * 17} 325v-${h}l6 -4 7 4v${h}z`} />;
        })}
        <path d="m64 330 5-22 12-4 4-35 7-13-12-33 4-3 15 30 13-5 5 9-8 10 10 40 11 6 8 20z" />
      </g>
      {wheel && (
        <g transform="translate(800 259)">
          <Wheel />
        </g>
      )}
      {[0, 1, 2, 3].map((i) => (
        <g key={i} className="wave" transform={`translate(0 ${i * 42})`}>
          <path
            fill={
              ['var(--sea)', 'var(--sky)', 'var(--sea)', 'var(--accent)'][i]
            }
            d="M-40 323Q90 284 260 319t320-3 290-6 180-6v250H-40Z"
          />
          <path
            fill="none"
            stroke="var(--paper)"
            strokeWidth="3"
            opacity=".75"
            d="M-40 323Q90 284 260 319t320-3 290-6 180-6"
          />
        </g>
      ))}
      <g fill="var(--paper)">
        {Array.from({ length: small ? 8 : 24 }, (_, i) => (
          <path
            key={i}
            d="m0-5 1.6 3.6L6 0 1.6 1.4 0 5-1.6 1.4-6 0l4.4-1.4z"
            transform={`translate(${(i * 193) % 990} ${345 + ((i * 23) % 157)})`}
          />
        ))}
      </g>
      <g
        className="gulls"
        fill="none"
        stroke="var(--accent)"
        strokeLinecap="round"
        strokeWidth="3"
      >
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            transform={`translate(${523 + 48 * i} ${157 - i * 14})`}
            d="M0 0q11-4 18 7Q25-6 38-6"
          />
        ))}
      </g>
    </svg>
  );
}
export function Sticker({
  kind,
}: {
  kind: 'shell' | 'star' | 'disco' | 'heart';
}) {
  const small = useCompact();
  const id = useId().replace(/:/g, '');
  return (
    <svg className={'sticker ' + kind} aria-hidden="true" viewBox="0 0 100 100">
      {kind === 'shell' ? (
        <g strokeLinejoin="round">
          <path
            fill="var(--pink)"
            stroke="white"
            strokeWidth="7"
            d="M41 83 9 48q-6-12 6-15-2-13 11-13 2-13 15-9 8-12 19-3 13-5 18 8 15-1 15 14 11 7 2 20L59 82l-1 8H41Z"
          />
          {[15, 28, 43, 57, 73, 88].map((x, i) => (
            <path
              key={x}
              fill="none"
              stroke="#bb7f91"
              strokeWidth="2"
              d={`M50 80Q${x} 46 ${x} ${[36, 23, 15, 13, 22, 32][i]}`}
            />
          ))}
        </g>
      ) : kind === 'star' ? (
        <path
          fill="var(--pink)"
          stroke="white"
          strokeWidth="5"
          strokeLinejoin="round"
          d="m48 6 11 30 34-8-23 26 17 32-34-16-27 24 4-36L5 42l35-3z"
        />
      ) : kind === 'heart' ? (
        <path
          fill="var(--pink)"
          stroke="white"
          strokeWidth="5"
          d="M49 84Q-12 48 10 24 29 7 49 30 72 3 89 23q22 22-40 61z"
        />
      ) : (
        <>
          <defs>
            <clipPath id={id}>
              <circle cx="50" cy="50" r="44" />
            </clipPath>
          </defs>
          <circle cx="50" cy="50" r="47" fill="white" />
          <g clipPath={`url(#${id})`}>
            {Array.from({ length: small ? 25 : 100 }, (_, i) => (
              <rect
                key={i}
                x={(i % (small ? 5 : 10)) * (small ? 20 : 10)}
                y={Math.floor(i / (small ? 5 : 10)) * (small ? 20 : 10)}
                width={small ? 20 : 10}
                height={small ? 20 : 10}
                rx="1.5"
                stroke="white"
                strokeWidth=".8"
                fill={
                  ['#8099a9', '#d8e7ed', '#b3c7d3', '#effaff', '#9daebf'][
                    (i * 7 + Math.floor(i / 7)) % 5
                  ]
                }
              />
            ))}
          </g>
          <path fill="white" d="m68 13 3 12 12 4-12 3-3 12-4-12-12-3 12-4z" />
        </>
      )}
    </svg>
  );
}

export function Wheel() {
  return (
    <g stroke="var(--accent)" fill="none" opacity=".82">
      <circle r="83" strokeWidth="4" />
      <circle r="78" />
      {Array.from({ length: 18 }, (_, i) => (
        <g key={i} transform={`rotate(${20 * i})`}>
          <path d="M0 0v-81" />
          <circle cy="-84" r="5" fill="var(--pink)" />
        </g>
      ))}
      <path d="m-42 100 42-100 42 100M-48 100h96" strokeWidth="5" />
    </g>
  );
}
