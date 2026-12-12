import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { content } from './content/content';
import { Photo } from './Photo';
export default function Detail({ index }: { index: number }) {
  const dialog = useRef<HTMLDialogElement>(null),
    start = useRef<[number, number] | null>(null);
  const navigate = useNavigate(),
    location = useLocation(),
    reduced = useReducedMotion();
  const memory = content.memories[index];
  function close() {
    if (location.state?.album) navigate(-1);
    else navigate('/', { replace: true });
  }
  function move(direction: number) {
    const next =
      content.memories[
        (index + direction + content.memories.length) % content.memories.length
      ];
    navigate('/memory/' + encodeURIComponent(next.id), {
      replace: true,
      state: location.state,
    });
  }
  useEffect(() => {
    const el = dialog.current!;
    const previous = document.activeElement as HTMLElement | null;
    el.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      el.close();
      document.body.style.overflow = overflow;
      previous?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className="detail"
      aria-labelledby="detail-caption"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          move(e.key === 'ArrowRight' ? 1 : -1);
        }
      }}
    >
      <div
        className="detailInner"
        onTouchStart={(e) => {
          start.current = [e.touches[0].clientX, e.touches[0].clientY];
        }}
        onTouchEnd={(e) => {
          if (!start.current) return;
          const dx = e.changedTouches[0].clientX - start.current[0],
            dy = e.changedTouches[0].clientY - start.current[1];
          start.current = null;
          if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5)
            move(dx < 0 ? 1 : -1);
        }}
      >
        <button className="close action" onClick={close} autoFocus>
          Close ×
        </button>
        <motion.figure className="detailPrint" layoutId={'photo-' + memory.id}>
          <Photo key={memory.id} memory={memory} />
          <figcaption id="detail-caption">{memory.caption}</figcaption>
        </motion.figure>
        <motion.section
          key={memory.id}
          initial={reduced ? false : { opacity: 0, rotate: 2, x: 14 }}
          animate={{ opacity: 1, rotate: 0, x: 0 }}
          className="detailNote"
        >
          <div className="bigTicket">
            <small>
              MEMORY TOUR • {memory.ticketLabel ?? 'Night ' + (index + 1)}
            </small>
            <strong>{memory.place}</strong>
            <span>{memory.date}</span>
          </div>
          <div className="letter">
            <p>{memory.message}</p>
          </div>
        </motion.section>
        <nav aria-label="Memory navigation">
          <button
            className="action"
            onClick={() => move(-1)}
            aria-label="Previous memory"
          >
            ←
          </button>
          <span>
            {index + 1} / {content.memories.length}
          </span>
          <button
            className="action"
            onClick={() => move(1)}
            aria-label="Next memory"
          >
            →
          </button>
        </nav>
      </div>
    </dialog>
  );
}
