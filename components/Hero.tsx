"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Mascot from "@/components/Mascot";

export default function Hero() {
  const [expression, setExpression] = useState<"santai" | "nyimak" | "ngerjain" | "senang">("santai");
  const mascotRef = useRef<HTMLDivElement>(null);

  // Si Kotak melirik ke kursor saat pengunjung mengisi form (Nyimak).
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = mascotRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < 260) {
        setExpression((ex) => (ex === "santai" || ex === "nyimak" ? "nyimak" : ex));
      } else {
        setExpression((ex) => (ex === "nyimak" ? "santai" : ex));
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Senang: lompat saat form terkirim.
  useEffect(() => {
    const onSuccess = () => {
      setExpression("senang");
      window.setTimeout(() => setExpression("santai"), 1400);
    };
    window.addEventListener("raissan:form-success", onSuccess);
    return () => window.removeEventListener("raissan:form-success", onSuccess);
  }, []);

  return (
    <section className="section hero hero-centered light" aria-labelledby="hero-title">
      <div className="site-container hero-centered-inner">
        <div ref={mascotRef} className="hero-mascot-big">
          <Mascot expression={expression} size="big" />
        </div>
        <h1 id="hero-title" className="type-h1 hero-title-centered">
          Ribet? Sini, dirapiin.
        </h1>
        <p className="hero-lead-centered">
          Saya bikin website dan aplikasi buat usaha kecil dan founder.
        </p>
        <div className="hero-actions-centered">
          <button
            type="button"
            className="btn btn-primary hero-bouncy"
            onClick={() => setExpression("ngerjain")}
          >
            Rapiin!
          </button>
          <Link href="#cerita" className="btn btn-secondary hero-bouncy">
            Ceritain kebutuhanmu
          </Link>
        </div>
      </div>
    </section>
  );
}
