"use client";

import { useEffect, useRef, useState } from "react";
import Mascot from "@/components/Mascot";
import OrderScene from "@/components/OrderScene";

export type SceneKey = "pesanan" | "info" | "ide";

type Scene = { bubbles: string[]; cardTitle: string; rows: { label: string; value: string }[] };
const demos: Record<Exclude<SceneKey, "pesanan">, Scene> = {
  info: { bubbles: ["Bukanya jam berapa?", "Alamatnya di mana?", "Bisa pesan lewat apa?", "Menu ada di mana?"], cardTitle: "Halaman info", rows: [{ label: "Jam", value: "09.00–17.00" }, { label: "Lokasi", value: "Bandung" }, { label: "Kontak", value: "WhatsApp" }, { label: "Info", value: "Menu & layanan" }] },
  ide: { bubbles: ["Mau bikin app...", "Fiturnya banyak", "Tapi mulai dari mana?", "Takut keburu ribet"], cardTitle: "Versi awal", rows: [{ label: "Masalah", value: "1 masalah utama" }, { label: "Fitur", value: "1 fitur inti" }, { label: "Tujuan", value: "Dicoba dulu" }, { label: "Lanjut", value: "Kalau cocok" }] },
};

function SimpleDemo({ scene }: { scene: Exclude<SceneKey, "pesanan"> }) {
  const data = demos[scene];
  const [phase, setPhase] = useState<"bubbles" | "gather" | "card">("bubbles");
  const [visibleCount, setVisibleCount] = useState(0);
  const [run, setRun] = useState(0);
  const timers = useRef<number[]>([]);
  const clearTimers = () => { timers.current.forEach((t) => window.clearTimeout(t)); timers.current = []; };
  const schedule = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };

  const start = (nextRun: number) => {
    clearTimers();
    setPhase("bubbles"); setVisibleCount(0); setRun(nextRun);
    data.bubbles.forEach((_, i) => schedule(() => setVisibleCount(i + 1), 250 + i * 380));
    schedule(() => setPhase("gather"), 250 + data.bubbles.length * 380 + 450);
    schedule(() => setPhase("card"), 250 + data.bubbles.length * 380 + 450 + 750);
  };

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const t = window.setTimeout(() => { setPhase("card"); setVisibleCount(data.bubbles.length); }, 0);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => start(0), 0);
    return () => { window.clearTimeout(t); clearTimers(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene]);

  const showCard = phase === "card";
  const gathering = phase === "gather";
  return (
    <div className="tidy-motion">
      <div className="tidy-stage">
        <Mascot mood={gathering ? "push" : "idle"} className={showCard ? "mascot-rest" : gathering ? "mascot-pushing" : "mascot-wait"} />
        <div className={`tidy-bubbles ${gathering ? "is-gathering" : ""} ${showCard ? "is-gone" : ""}`}>
          {data.bubbles.map((text, i) => (<span key={`${scene}-${run}-${i}`} className={`tidy-bubble ${i < visibleCount ? "is-visible" : ""}`}>{text}</span>))}
        </div>
        <div className={`tidy-card ${showCard ? "is-visible" : ""}`} aria-hidden="true">
          <p className="tidy-card-title">{data.cardTitle}<span className="tidy-dot" /></p>
          <dl className="tidy-rows">{data.rows.map((row) => (<div className="tidy-row" key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>))}</dl>
        </div>
      </div>
      <div className="tidy-actions">
        <span className="tidy-label type-label" aria-hidden="true">Contoh</span>
        <button type="button" className="tidy-replay" onClick={() => start(run + 1)}>Putar lagi</button>
      </div>
      <span className="sr-only">Contoh: pesan berantakan dirapikan jadi ringkasan yang jelas.</span>
    </div>
  );
}

export default function HeroScenes({ scene }: { scene: SceneKey }) {
  if (scene === "pesanan") {
    return (
      <div className="tidy-motion" aria-label="Permainan kecil: rapikan pesanan ke kartu.">
        <div className="tidy-stage tidy-stage-interactive">
          <OrderScene />
        </div>
        <span className="sr-only">Contoh interaktif: rapikan chat pesanan menjadi kartu pesanan.</span>
      </div>
    );
  }
  return <SimpleDemo scene={scene} />;
}
