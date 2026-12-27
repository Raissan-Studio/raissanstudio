"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import HeroScenes, { type SceneKey } from "@/components/HeroScenes";

const words = "Ribet? Sini, dirapiin.".split(" ");

export default function Hero() {
  const [shown, setShown] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [scene, setScene] = useState<SceneKey>("pesanan");

  useEffect(() => {
    if (shown) return;
    const t = window.setTimeout(() => setShown(true), 80);
    return () => window.clearTimeout(t);
  }, [shown]);

  return (
    <section className="section hero" aria-labelledby="hero-title">
      <div className="site-container layout-grid hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title" className="type-h1 hero-title">
            {words.map((word, i) => (
              <span
                key={`${word}-${i}`}
                className={`hero-word ${shown ? "is-shown" : ""}`}
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                {word}
                {i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>
          <p className={`hero-lead hero-reveal ${shown ? "is-shown" : ""}`}>
            Saya bikin website dan aplikasi buat usaha kecil dan founder.
            Coba pilih, mana yang kamu banget?
          </p>
          <div className={`hero-choices hero-reveal ${shown ? "is-shown" : ""}`} aria-label="Pilih adegan">
            <button type="button" className={`choice-btn ${scene === "pesanan" ? "is-active" : ""}`} onClick={() => setScene("pesanan")}>Pesanan kececer</button>
            <button type="button" className={`choice-btn ${scene === "info" ? "is-active" : ""}`} onClick={() => setScene("info")}>Ditanya itu-itu terus</button>
            <button type="button" className={`choice-btn ${scene === "ide" ? "is-active" : ""}`} onClick={() => setScene("ide")}>Punya ide doang</button>
          </div>
          <div className={`hero-actions hero-reveal ${shown ? "is-shown" : ""}`}>
            <Link href="#cerita" className="btn btn-primary hero-bouncy">Ceritain kebutuhanmu</Link>
          </div>
        </div>

        <div className="hero-visual">
          <HeroScenes scene={scene} />
        </div>
      </div>
    </section>
  );
}
