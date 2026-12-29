"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Mascot from "@/components/Mascot";

const SOURCE = "RIBET";
const TARGET = "RAPI";
const COUNT = SOURCE.length;

type Phase = "scattered" | "rapi";

// Deterministic scatter per letter (tx, ty, rot) so the first paint is already
// playful without waiting for JS, and reduced motion can skip it entirely.
const SCATTER = [
  { x: -52, y: 22, r: -12 },
  { x: -22, y: -18, r: 9 },
  { x: 6, y: 14, r: -8 },
  { x: 24, y: -16, r: 7 },
  { x: 50, y: 10, r: -10 },
];

export default function Hero() {
  const [phase, setPhase] = useState<Phase>("scattered");
  const [ready, setReady] = useState(false);
  const letterEls = useRef<Array<HTMLSpanElement | null>>(Array(COUNT).fill(null));
  const centers = useRef<Array<{ x: number; y: number } | null>>(Array(COUNT).fill(null));
  const cur = useRef<Array<{ x: number; y: number; r: number }>>([]);
  const pointer = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);
  const reduced = useRef(false);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mql.matches;
    if (reduced.current) {
      setPhase("rapi");
      setReady(true);
    }
    return () => mql.removeEventListener("change", () => {});
  }, []);

  // Measure natural (flow) centers once. Transforms don't affect layout, so
  // these stay valid while letters are pushed/scattered via transform only.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const measure = () => {
      letterEls.current.forEach((el, i) => {
        if (el) {
          const r = el.getBoundingClientRect();
          centers.current[i] = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        }
      });
      cur.current = letterEls.current.map((_, i) => ({
        x: SCATTER[i]?.x ?? 0,
        y: SCATTER[i]?.y ?? 0,
        r: SCATTER[i]?.r ?? 0,
      }));
      setReady(true);
    };
    measure();
    // Re-measure once the display font (Manrope) swaps in.
    document.fonts?.ready?.then(measure);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  const triggerRapi = useCallback(() => {
    setPhase("rapi");
  }, []);

  // RAF loop: push letters away from pointer/finger + spring to scattered or
  // settled "RAPI." positions. Transform/opacity only, ~60fps.
  useEffect(() => {
    if (reduced.current || !ready) return;
    const onMove = (e: PointerEvent) => {
      pointer.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const loop = () => {
      letterEls.current.forEach((el, i) => {
        if (!el || !centers.current[i]) return;
        const h = centers.current[i]!;
        const s = SCATTER[i];
        let tx = phase === "rapi" ? 0 : (s?.x ?? 0);
        let ty = phase === "rapi" ? 0 : (s?.y ?? 0);
        const rot = phase === "rapi" ? 0 : (s?.r ?? 0);

        if (phase === "scattered") {
          const dx = pointer.current.x - h.x;
          const dy = pointer.current.y - h.y;
          const dist = Math.hypot(dx, dy);
          const thr = 150;
          if (dist < thr && dist > 0) {
            const f = ((thr - dist) / thr) * 28;
            tx -= (dx / dist) * f;
            ty -= (dy / dist) * f;
          }
        }

        const c = cur.current[i] || { x: 0, y: 0, r: 0 };
        c.x += (tx - c.x) * 0.18;
        c.y += (ty - c.y) * 0.18;
        c.r += (rot - c.r) * 0.18;
        el.style.transform = `translate3d(${c.x}px,${c.y}px,0) rotate(${c.r}deg)`;
      });
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [phase, ready]);

  return (
    <section
      className={`hero hero-full ${phase === "rapi" ? "is-rapi" : ""}`}
      aria-labelledby="hero-title"
    >
      <div className="hero-inner">
        <div className="hero-letters" aria-label="Kata RIBET">
          {SOURCE.split("").map((ch, i) => (
            <span
              key={i}
              ref={(el) => {
                letterEls.current[i] = el;
              }}
              className={`hero-letter ${phase === "rapi" && i === 4 ? "hero-letter-gone" : ""}`}
              style={{
                transform: `translate3d(${SCATTER[i]?.x ?? 0}px,${SCATTER[i]?.y ?? 0}px,0) rotate(${SCATTER[i]?.r ?? 0}deg)`,
              }}
              onClick={triggerRapi}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  triggerRapi();
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Huruf ${ch}, ketuk untuk merapikan`}
            >
              {phase === "rapi" ? TARGET[i] : ch}
            </span>
          ))}
          {phase === "rapi" && <Mascot className="mascot-dot" aria-label="titik" />}
        </div>

        <button
          type="button"
          className="btn btn-primary btn-rapiin hero-bouncy"
          onClick={triggerRapi}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              triggerRapi();
            }
          }}
        >
          Rapiin!
        </button>

        <div className="hero-copy">
          <p id="hero-lead" className="hero-lead type-body">
            Saya bikin website dan aplikasi buat usaha kecil dan founder.
          </p>
          <Link href="#cerita" className="btn btn-primary hero-bouncy">
            Ceritain kebutuhanmu
          </Link>
        </div>
      </div>
    </section>
  );
}
