import { useEffect, useState, useRef } from 'react';
import { content } from './content/content';
export function Finale() {
  const [open, setOpen] = useState(false),
    [burst, setBurst] = useState(false);
  const seen = useRef(false);
  if (!content.finaleLetter) return null;
  return (
    <section className="finale">
      <button
        aria-expanded={open}
        className="envelope"
        onClick={() => {
          setOpen(!open);
          if (!seen.current) {
            seen.current = true;
            setBurst(true);
          }
        }}
      >
        <span>♡</span>
        {open ? 'Fold letter' : 'One more thing…'}
      </button>
      {open && (
        <div className="letter">
          <p>{content.finaleLetter}</p>
        </div>
      )}
      {burst && (
        <div
          aria-hidden="true"
          className="burst"
          onAnimationEnd={() => setBurst(false)}
        >
          {'✦ ♡ ✧ ★ ♡ ✦'}
        </div>
      )}
    </section>
  );
}
export function Music() {
  const ref = useRef<HTMLAudioElement>(null),
    [playing, setPlaying] = useState(false),
    [error, setError] = useState(false);
  if (!content.music) return null;
  return (
    <>
      <audio
        ref={ref}
        src={'/audio/' + encodeURIComponent(content.music)}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        className="action music"
        onClick={() => {
          if (playing) ref.current?.pause();
          else ref.current?.play().catch(() => setError(true));
        }}
      >
        {error ? 'Audio unavailable' : playing ? 'Mute music' : 'Play music'}
      </button>
    </>
  );
}
export function Gate({ until, unlock }: { until: number; unlock: () => void }) {
  const [now, tick] = useState(Date.now);
  useEffect(() => {
    const timer = window.setInterval(() => {
      const n = Date.now();
      tick(n);
      if (n >= until) unlock();
    }, 1000);
    return () => clearInterval(timer);
  }, [until, unlock]);
  const sec = Math.max(0, Math.ceil((until - now) / 1000));
  return (
    <section className="gate">
      <span className="label">SEALED UNTIL YOUR BIRTHDAY</span>
      <h1>Not yet… ♡</h1>
      <p>
        {Math.floor(sec / 86400)}d {Math.floor(sec / 3600) % 24}h{' '}
        {Math.floor(sec / 60) % 60}m {sec % 60}s
      </p>
    </section>
  );
}
