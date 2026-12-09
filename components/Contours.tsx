"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Topographic contour lines: a "map" of the year.
 * Instead of reacting to audio, the lines react to you: they shift as the
 * pointer moves (or the finger drags). No idle animation, and nothing moves
 * when the visitor prefers reduced motion.
 */

type Props = {
  color: string;
  /** centre of the "peak", in % of the slide */
  cx?: number;
  cy?: number;
  rings?: number;
  seed?: number;
  opacity?: number;
};

const POINTS = 140;

function ringPath(i: number, seed: number, px: number, py: number) {
  const base = 34 + i * 38;
  const pts: string[] = [];
  for (let k = 0; k <= POINTS; k++) {
    const t = (Math.PI * 2 * k) / POINTS;
    const wobble =
      0.13 * Math.sin(3 * t + seed + i * 0.35 + px * (1 + i * 0.08)) +
      0.07 * Math.sin(5 * t + seed * 1.7 - i * 0.2 + py * (1 + i * 0.06)) +
      0.04 * Math.sin(9 * t + seed * 0.6 + i * 0.5);
    const r = base * (1 + wobble);
    // stretch a little horizontally so it reads as terrain, not a target
    const x = 500 + r * 1.25 * Math.cos(t);
    const y = 500 + r * Math.sin(t);
    pts.push(`${k === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join("") + "Z";
}

export default function Contours({ color, cx = 50, cy = 50, rings = 12, seed = 1, opacity = 0.55 }: Props) {
  const [p, setP] = useState({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const step = () => {
      const c = current.current;
      const t = target.current;
      c.x += (t.x - c.x) * 0.08;
      c.y += (t.y - c.y) * 0.08;
      setP({ x: c.x, y: c.y });
      if (Math.abs(t.x - c.x) > 0.002 || Math.abs(t.y - c.y) > 0.002) {
        raf.current = requestAnimationFrame(step);
      } else {
        raf.current = null;
      }
    };

    const onMove = (e: PointerEvent) => {
      target.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2.2,
        y: (e.clientY / window.innerHeight - 0.5) * 2.2,
      };
      if (raf.current === null) raf.current = requestAnimationFrame(step);
    };

    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf.current !== null) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <svg
      aria-hidden
      viewBox="0 0 1000 1000"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ opacity }}
    >
      <g transform={`translate(${(cx - 50) * 10} ${(cy - 50) * 10})`}>
        {Array.from({ length: rings }, (_, i) => (
          <path
            key={i}
            d={ringPath(i, seed, p.x, p.y)}
            fill="none"
            stroke={color}
            strokeWidth={i % 4 === 3 ? 2.4 : 1.2}
            pathLength={1}
            className="contour-line"
            style={{ animationDelay: `${i * 60}ms` }}
          />
        ))}
      </g>
    </svg>
  );
}
