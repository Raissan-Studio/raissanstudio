"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  { title: "Ngobrol", detail: "Ceritakan kebutuhan dan konteksnya." },
  { title: "Sepakati lingkup", detail: "Apa yang dibuat, apa yang tidak." },
  { title: "Sketsa", detail: "Lihat arah bentuknya sebelum dibangun." },
  { title: "Pengerjaan", detail: "Saya kerjakan, kamu dapat kabar mingguan." },
  { title: "Uji, perbaikan, online", detail: "Dicek bareng, lalu dipublikasikan." },
];

export default function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const [filled, setFilled] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (filled) return;
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setFilled(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [filled]);

  return (
    <section className="section light-white" aria-labelledby="cara-kerja-title">
      <div className="site-container">
        <h2 id="cara-kerja-title" className="type-h2 section-title">
          Kamu selalu tahu sampai mana.
        </h2>
        <ol ref={ref} className={`process-list ${filled ? "is-filled" : ""}`}>
          {steps.map((step, index) => (
            <li key={step.title} className="process-step">
              <span className="process-num type-label" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="type-h3 process-title">{step.title}</h3>
              <p className="process-detail">{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
