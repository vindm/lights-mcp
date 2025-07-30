import { useEffect, useRef, useState } from 'react';

/**
 * Dumb, always-moving progress:
 * - Ignores intermediate state (no tasks, totals, etc).
 * - Always moves smoothly toward ~99.9%.
 * - Only when `done` is true, it eases to 100% and stops.
 */
export function useDumbProgress({
  done,
  approachRate = 0.25, // higher = faster approach to 99.9
  finishRate = 0.35, // easing rate to 100 when done
  cap = 99.9 // asymptotic target before done
}: {
  done: boolean;
  approachRate?: number;
  finishRate?: number;
  cap?: number;
}) {
  const [pct, setPct] = useState(0);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number | null>(null);

  useEffect(() => {
    const tick = (ts: number) => {
      if (lastTsRef.current == null) lastTsRef.current = ts;
      const dt = (ts - lastTsRef.current) / 1000; // seconds
      lastTsRef.current = ts;

      setPct((prev) => {
        let next = prev;

        if (done) {
          // Ease to 100% and stop
          next += (100 - next) * (finishRate * dt);
          if (next > 99.95) next = 100;
        } else {
          // Always move toward cap, never reach it
          next += (cap - next) * (approachRate * dt);
        }

        return next;
      });

      // keep ticking until fully done = 100
      if (!done || (done && Math.abs(100 - (lastTsRef.current ? 100 : 0)) > 0)) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastTsRef.current = null;
    };
  }, [done, approachRate, finishRate, cap]);

  return pct;
}
