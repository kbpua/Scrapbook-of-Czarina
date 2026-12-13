import { Pearls, Souvenirs } from './Souvenirs';
import Masthead from './Masthead';
import Detail from './Detail';
import { Link, useMatch } from 'react-router-dom';
import { lazy, Suspense, useState } from 'react';
import { Finale, Gate, Music } from './Extras';
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useReducedMotion,
} from 'framer-motion';
import Cover from './Cover';
import styles from './App.module.css';
import { content } from './content/content';
import { Coast, Sticker, Wheel } from './Artwork';
import { Photo, placement } from './Photo';
import './styles/collage.css';
const Editor = import.meta.env.DEV
  ? lazy(() => import('./LayoutEditor'))
  : null;
export function Album() {
  const reduced = useReducedMotion();
  return (
    <>
      <Masthead />
      <section className="spread">
        <div className="scene">
          <Coast wheel={false} />
        </div>
        <div className="intro">
          <span className="label">A BIRTHDAY SOUVENIR</span>
          <h1>{content.headline}</h1>
          <article className="message">
            <span className="script">Dearest {content.herName},</span>
            <p>{content.mainMessage}</p>
            <small>WITH LOVE, {content.myName}</small>
          </article>
          <Pearls />
          <Sticker kind="shell" />
          <Sticker kind="disco" />
        </div>
        <section className="album">
          <header>
            <svg
              className="albumWheel"
              aria-hidden="true"
              viewBox="-95 -95 190 205"
            >
              <Wheel />
            </svg>
            <span className="label">THE MEMORY TOUR</span>
            <h2>{content.sectionTitle ?? 'Our Eras'}</h2>
          </header>
          <div className="grid">
            {content.memories.map((memory, i) => {
              const pos = placement(memory, i);
              return (
                <motion.div
                  className="slot"
                  key={memory.id}
                  initial={
                    reduced ? false : { opacity: 0, y: -18, scale: 1.12 }
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: 'spring',
                    stiffness: 120,
                    damping: 14,
                    delay: reduced ? 0 : (i % 6) * 0.065,
                  }}
                >
                  <motion.figure
                    data-memory={memory.id}
                    layoutId={'photo-' + memory.id}
                    className={'print print' + (i % 3)}
                    style={{
                      transform: `translate(${pos.x}%,${pos.y}%) rotate(${pos.rotate}deg) scale(${pos.scale})`,
                    }}
                  >
                    <Link
                      className="photoLink"
                      to={'/memory/' + encodeURIComponent(memory.id)}
                      state={{ album: true }}
                      aria-label={'Open ' + memory.caption}
                    >
                      <Photo memory={memory} gallery />
                    </Link>
                    <figcaption>{memory.caption}</figcaption>
                    <small className="stub">
                      {memory.ticketLabel ?? 'Night ' + (i + 1)}
                    </small>
                  </motion.figure>
                </motion.div>
              );
            })}
          </div>
        </section>
        <div className="souvenirs">
          <Souvenirs />
          <Sticker kind="star" />
        </div>
      </section>
      <Finale />
      <Music />
      {Editor && window.location.hash.split('?')[1] === 'edit=1' && (
        <Suspense fallback={null}>
          <Editor />
        </Suspense>
      )}
      <footer>Made with love by {content.myName} ♡</footer>
    </>
  );
}
export default function App() {
  const match = useMatch('/memory/:id');
  const index = content.memories.findIndex((m) => m.id === match?.params.id);
  const [opened, setOpened] = useState(
    !!match ||
      (import.meta.env.DEV && window.location.hash.endsWith('?edit=1')),
  );
  const until = Date.parse(content.unlockDate ?? '');
  const [locked, setLocked] = useState(until > Date.now());
  if (locked)
    return (
      <main className="desk" data-theme={content.theme}>
        <Gate until={until} unlock={() => setLocked(false)} />
      </main>
    );
  return (
    <MotionConfig reducedMotion="user">
      <main data-theme={content.theme} className={styles.canvas + ' desk'}>
        <AnimatePresence mode="wait">
          {opened || match ? (
            <motion.div
              key="album"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <Album />
            </motion.div>
          ) : (
            <Cover key="cover" open={() => setOpened(true)} />
          )}
        </AnimatePresence>
        {index >= 0 && <Detail index={index} />}
      </main>
    </MotionConfig>
  );
}
