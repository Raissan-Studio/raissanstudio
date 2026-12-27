"use client";

import Link from "next/link";
import { useState } from "react";
import HeroScenes, { type SceneKey } from "@/components/HeroScenes";

const words = "Ribet? Sini, dirapiin.".split(" ");

export default function Hero() {
  const [scene, setScene] = useState<SceneKey>("pesanan");

  return (
    <section className="section hero" aria-labelledby="hero-title">
      <div className="site-container layout-grid hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title" className="type-h1 hero-title">
            {words.map((word, i) => (
              <span
                key={`${word}-${i}`}
                className="hero-word"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                {word}{i < words.length - 1 ? "\u00A0" : ""}
              </span>
            ))}
          </h1>
          <p className="hero-lead hero-reveal">
            Saya bikin website dan aplikasi buat usaha kecil dan founder.
            Coba pilih, mana yang kamu banget?
          </p>
          <div className="hero-choices hero-reveal" aria-label="Pilih adegan">
            <button type="button" className={`choice-btn ${scene === "pesanan" ? "is-active" : ""}`} onClick={() => setScene("pesanan")}>Pesanan kececer</button>
            <button type="button" className={`choice-btn ${scene === "info" ? "is-active" : ""}`} onClick={() => setScene("info")}>Ditanya itu-itu terus</button>
            <button type="button" className={`choice-btn ${scene === "ide" ? "is-active" : ""}`} onClick={() => setScene("ide")}>Punya ide doang</button>
          </div>
          <div className="hero-actions hero-reveal">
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
