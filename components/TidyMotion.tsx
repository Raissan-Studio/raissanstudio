"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const bubbles = [
  "Kak, harganya?",
  "Buat tanggal 5 ya",
  "Alamatnya nyusul",
  "Eh, jadinya 30 porsi",
];

type Phase = "bubbles" | "gather" | "card";

function getReduced(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function TidyMotion() {
  const [reduced, setReduced] = useState(getReduced);
  const [phase, setPhase] = useState<Phase>(() => (getReduced() ? "card" : "bubbles"));
  const [visibleCount, setVisibleCount] = useState(() => (getReduced() ? bubbles.length : 0));
  const [run, setRun] = useState(0);
  const timers = useRef<number[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const schedule = (fn: () => void, ms: number) => {
    const t = window.setTimeout(fn, ms);
    timers.current.push(t);
  };

  const play = useCallback(() => {
    clearTimers();
    setPhase("bubbles");
    setVisibleCount(0);
    setRun((r) => r + 1);

    bubbles.forEach((_, i) => {
      schedule(() => setVisibleCount(i + 1), 300 + i * 400);
    });
    schedule(() => setPhase("gather"), 300 + bubbles.length * 400 + 500);
    schedule(() => setPhase("card"), 300 + bubbles.length * 400 + 500 + 800);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      const next = mq.matches;
      setReduced(next);
      if (next) {
        clearTimers();
        setPhase("card");
        setVisibleCount(bubbles.length);
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const node = rootRef.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !startedRef.current) {
          startedRef.current = true;
          obs.disconnect();
          play();
        }
      },
      { threshold: 0.35 },
    );
    obs.observe(node);
    return () => {
      obs.disconnect();
      clearTimers();
    };
  }, [reduced, play]);

  const showCard = phase === "card";
  const gathering = phase === "gather";

  return (
    <div
      ref={rootRef}
      className="tidy-motion"
      aria-label="Contoh: chat pesanan yang berantakan disusun menjadi satu ringkasan."
    >
      <div className="tidy-stage">
        <div className={`tidy-bubbles ${gathering ? "is-gathering" : ""} ${showCard ? "is-gone" : ""}`}>
          {bubbles.map((text, i) => (
            <span
              key={`${run}-${i}`}
              className={`tidy-bubble ${i < visibleCount ? "is-visible" : ""}`}
            >
              {text}
            </span>
          ))}
        </div>

        <div className={`tidy-card ${showCard ? "is-visible" : ""}`} aria-hidden="true">
          <p className="tidy-card-title">
            Pesanan
            <span className="tidy-dot" />
          </p>
          <dl className="tidy-rows">
            <div className="tidy-row">
              <dt>Tanggal</dt>
              <dd>5 Mei</dd>
            </div>
            <div className="tidy-row">
              <dt>Porsi</dt>
              <dd>30</dd>
            </div>
            <div className="tidy-row">
              <dt>Alamat</dt>
              <dd>Jl. Melati 12</dd>
            </div>
            <div className="tidy-row">
              <dt>Total</dt>
              <dd>Rp750.000</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="tidy-actions">
        <span className="tidy-label type-label" aria-hidden="true">
          Contoh
        </span>
        <button type="button" className="tidy-replay" onClick={play}>
          Putar lagi
        </button>
      </div>
      <span className="sr-only">
        Contoh: chat pesanan yang berantakan disusun menjadi satu ringkasan.
      </span>
    </div>
  );
}
