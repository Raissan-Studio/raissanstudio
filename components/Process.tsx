"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  { title: "Ngobrol", detail: "Ceritakan kebutuhanmu dan situasinya." },
  { title: "Sepakati lingkup", detail: "Kita sepakati apa yang dibuat dan apa yang belum." },
  { title: "Sketsa", detail: "Kamu lihat gambaran tampilannya sebelum dibangun." },
  { title: "Pengerjaan", detail: "Saya kerjakan, dan kamu dapat kabar tiap minggu." },
  { title: "Uji, perbaikan, online", detail: "Kita cek bareng, rapikan, lalu online." },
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
          Tenang, nggak bakal ditinggal ngilang.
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
