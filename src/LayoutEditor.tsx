import './styles/editor.css';
import { useEffect, useState } from 'react';
import { content, type Memory } from './content/content';
import { placement } from './Photo';
type Position = NonNullable<Memory['position']>;
export default function LayoutEditor() {
  const [positions, setPositions] = useState<Record<string, Position>>(() =>
    Object.fromEntries(
      content.memories.map((m, i) => {
        const p = placement(m, i);
        return [m.id, { ...p, x: p.x + 50, y: p.y + 50 }];
      }),
    ),
  );
  const [selected, select] = useState(content.memories[0]?.id ?? ''),
    [output, show] = useState('');
  useEffect(() => {
    const frames = Array.from(
      document.querySelectorAll<HTMLElement>('[data-memory]'),
    );
    const cleanups = frames.map((frame) => {
      const id = frame.dataset.memory!,
        p = positions[id];
      frame.style.transform = `translate(${p.x - 50}%,${p.y - 50}%) rotate(${p.rotate}deg) scale(${p.scale ?? 1})`;
      function down(e: PointerEvent) {
        e.preventDefault();
        select(id);
        frame.setPointerCapture(e.pointerId);
        const origin = [e.clientX, e.clientY];
        const adjust = (event: PointerEvent) => {
          const x = Math.max(
              42,
              Math.min(
                58,
                p.x + ((event.clientX - origin[0]) * 100) / frame.offsetWidth,
              ),
            ),
            y = Math.max(
              40,
              Math.min(
                60,
                p.y + ((event.clientY - origin[1]) * 100) / frame.offsetHeight,
              ),
            );
          frame.style.transform = `translate(${x - 50}%,${y - 50}%) rotate(${p.rotate}deg) scale(${p.scale ?? 1})`;
          return { ...p, x, y };
        };
        const end = (ev: PointerEvent) => {
          frame.removeEventListener('pointermove', adjust);
          frame.removeEventListener('pointerup', end);
          frame.removeEventListener('pointercancel', end);
          const target = adjust(ev);
          const m = content.memories.find((item) => item.id === id)!;
          const bounded = placement({ ...m, position: target }, 0);
          const next = { ...bounded, x: bounded.x + 50, y: bounded.y + 50 };
          setPositions((all) => ({ ...all, [id]: next }));
        };
        frame.addEventListener('pointermove', adjust);
        frame.addEventListener('pointerup', end);
        frame.addEventListener('pointercancel', end);
      }
      function block(e: Event) {
        e.preventDefault();
        e.stopPropagation();
      }
      frame.style.touchAction = 'none';
      frame.addEventListener('pointerdown', down);
      frame.addEventListener('click', block, true);
      return () => {
        frame.removeEventListener('pointerdown', down);
        frame.removeEventListener('click', block, true);
        frame.style.touchAction = '';
      };
    });
    return () => cleanups.forEach((fn) => fn());
  }, [positions]);
  return (
    <aside className="editor">
      <label>
        Memory{' '}
        <select value={selected} onChange={(e) => select(e.target.value)}>
          {content.memories.map((m) => (
            <option key={m.id} value={m.id}>
              {m.caption}
            </option>
          ))}
        </select>
      </label>
      {positions[selected] && (
        <label>
          Rotation{' '}
          <input
            type="range"
            min="-12"
            max="12"
            value={positions[selected].rotate}
            onChange={(e) =>
              setPositions({
                ...positions,
                [selected]: {
                  ...positions[selected],
                  rotate: Number(e.target.value),
                },
              })
            }
          />
        </label>
      )}
      <button
        className="action"
        onClick={() => {
          const json = JSON.stringify(positions, null, 2);
          show(json);
          navigator.clipboard?.writeText(json).catch(() => {});
        }}
      >
        Copy positions
      </button>
      {output && (
        <textarea aria-label="Positions JSON" readOnly value={output} />
      )}
    </aside>
  );
}
