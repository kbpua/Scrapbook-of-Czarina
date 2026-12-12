import { motion, useReducedMotion } from 'framer-motion';
import { Coast, Sticker } from './Artwork';
import { content } from './content/content';
export default function Cover({ open }: { open: () => void }) {
  const reduced = useReducedMotion();
  return (
    <motion.section
      className="cover"
      exit={reduced ? { opacity: 0 } : { rotateY: -87, opacity: 0 }}
      transition={{ duration: reduced ? 0.18 : 0.65 }}
    >
      <header className="mast">
        <b>♡ &nbsp; Keepsake Club</b>
        <span>BIRTHDAY EDITION</span>
      </header>
      <div className="coverArt">
        <Coast />
        <div className="postmark">
          AIR MAIL
          <br />✩ ✩ ✩<br />
          SEASIDE
        </div>
        <div className="binding" aria-hidden="true" />
        <div className="coverCopy">
          <span className="label">THE BIRTHDAY TOUR</span>
          <h1>
            Seaside
            <br />
            Scrapbook
          </h1>
          <p>{content.coverLabel}</p>
        </div>
        <Sticker kind="shell" />
        <Sticker kind="heart" />
        <Sticker kind="disco" />
        <div className="coverTicket">
          <span>★ ADMIT ONE ★</span>
          <b>Birthday pass</b>
          <i />
        </div>
        <button className="open" onClick={open}>
          Open scrapbook <span aria-hidden="true">↗</span>
        </button>
      </div>
    </motion.section>
  );
}
