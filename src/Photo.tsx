import { useState } from 'react';
import type { Memory } from './content/content';
export function Photo({
  memory,
  gallery = false,
}: {
  memory: Memory;
  gallery?: boolean;
}) {
  const [bad, setBad] = useState('');
  return bad === memory.photo ? (
    <div className="fallback" role="img" aria-label={memory.caption}>
      ♡
    </div>
  ) : (
    <img
      src={'/photos/' + encodeURIComponent(memory.photo)}
      loading={gallery ? 'lazy' : 'eager'}
      decoding="async"
      ref={(img) => {
        if (img && gallery) {
          const bounds = img.getBoundingClientRect();
          img.loading =
            bounds.top < window.innerHeight && bounds.bottom > 0
              ? 'eager'
              : 'lazy';
        }
      }}
      alt={memory.caption}
      onError={() => setBad(memory.photo)}
    />
  );
}
export function placement(memory: Memory, index: number) {
  const seed = Array.from(memory.id).reduce(
    (n, c) => (Math.imul(31, n) + c.charCodeAt(0)) >>> 0,
    7,
  );
  const clamp = (v: number, min: number, max: number) =>
    Math.min(max, Math.max(min, v));
  const rotate = clamp(
    memory.position?.rotate ?? (3 + (seed % 6)) * (index % 2 ? 1 : -1),
    -8,
    8,
  );
  const scale = clamp(
    memory.position?.scale ?? 0.89 + (seed % 16) / 100,
    0.85,
    1.04,
  );
  // Bound the rotated rectangle inside its grid cell plus a narrow overlap allowance.
  // Normalized half-extents include the caption and ticket. Check both responsive grids
  // by reserving the same safe fraction of every cell regardless of column count.
  const radians = (Math.abs(rotate) * Math.PI) / 180;
  const radius = 47 * scale * (Math.cos(radians) + Math.sin(radians));
  const allowance = Math.max(2, 57 - radius);
  return {
    rotate,
    scale,
    x: clamp(
      (memory.position?.x ?? 46 + (seed % 9)) - 50,
      -Math.min(8, allowance),
      Math.min(8, allowance),
    ),
    y: clamp(
      (memory.position?.y ?? 43 + (seed % 15)) - 50,
      -Math.min(10, allowance),
      Math.min(10, allowance),
    ),
  };
}
