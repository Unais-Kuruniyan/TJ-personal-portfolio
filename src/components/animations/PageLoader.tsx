"use client";

import { useEffect, useMemo, useState } from "react";

const COLS = 8;
const ROWS = 6;
const HOLD_MS = 450; // solid lime hold before the wipe starts

/** Deterministic pseudo-random so server and client markup match. */
function jitter(i: number): number {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Initial page-load reveal observed in both desktop and mobile recordings:
 * black -> full lime screen -> lime blocks disappear in stepped, blocky
 * fashion from the bottom-left towards the top-right, uncovering the hero.
 *
 * Pure CSS animation (steps) driven by per-cell delays, so it plays even
 * before hydration. The overlay unmounts when the wipe completes.
 */
export default function PageLoader({ durationMs = 800 }: { durationMs?: number }) {
  const [done, setDone] = useState(false);
  const wipeMs = Math.max(200, durationMs);

  useEffect(() => {
    const id = window.setTimeout(() => setDone(true), HOLD_MS + wipeMs + 150);
    return () => window.clearTimeout(id);
  }, [wipeMs]);

  const cells = useMemo(() => {
    const out: { key: number; delay: number }[] = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i = r * COLS + c;
        // distance from bottom-left corner, normalised 0..1
        const d = (c + (ROWS - 1 - r)) / (COLS + ROWS - 2);
        const t = Math.min(1, d * 0.8 + jitter(i) * 0.2);
        out.push({ key: i, delay: HOLD_MS + t * wipeMs * 0.85 });
      }
    }
    return out;
  }, [wipeMs]);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className="page-loader"
      style={{ ["--cols" as string]: COLS, ["--rows" as string]: ROWS }}
    >
      {cells.map((cell) => (
        <span
          key={cell.key}
          className="page-loader-cell"
          style={{ animationDelay: `${Math.round(cell.delay)}ms` }}
        />
      ))}
    </div>
  );
}
