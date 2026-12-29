"use client";

import { useEffect, useRef, useState } from "react";

type Expression = "santai" | "nyimak" | "ngerjain" | "senang";

type Props = {
  expression?: Expression;
  size?: "small" | "big";
  mood?: "idle" | "push" | "celebrate" | "nope";
  className?: string;
};

export default function Mascot({ expression = "santai", size = "small", mood, className = "" }: Props) {
  const resolved: Expression = mood === "push" ? "ngerjain" : mood === "celebrate" ? "senang" : mood === "nope" ? "santai" : expression;
  const ref = useRef<HTMLDivElement>(null);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [jump, setJump] = useState(false);

  // Nyimak: melirik ke kursor saat pengunjung mengisi form.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      if (resolved !== "nyimak" && resolved !== "santai") return;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.max(1, Math.hypot(dx, dy));
      const max = 3;
      setLook({ x: (dx / dist) * Math.min(max, dist / 60), y: (dy / dist) * Math.min(max, dist / 60) });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [resolved]);

  // Senang: lompat saat form terkirim.
  useEffect(() => {
    const onSuccess = () => {
      setJump(true);
      window.setTimeout(() => setJump(false), 700);
    };
    window.addEventListener("raissan:form-success", onSuccess);
    return () => window.removeEventListener("raissan:form-success", onSuccess);
  }, []);

  // Ngerjain: bounce on expression change.
  useEffect(() => {
    if (resolved !== "ngerjain") return;
    const t = window.setTimeout(() => {}, 0);
    return () => window.clearTimeout(t);
  }, [resolved]);

  const sizeClass = size === "big" ? "mascot-big" : "";
  const exprClass = `expr-${resolved}`;

  return (
    <div
      ref={ref}
      className={`mascot ${exprClass} ${sizeClass} ${jump ? "is-jumping" : ""} ${className}`.trim()}
      aria-hidden="true"
    >
      <div className="mascot-body">
        <div className="mascot-face">
          <span className="mascot-eye" style={{ transform: `translate(${look.x}px, ${look.y}px)` }} />
          <span className="mascot-eye" style={{ transform: `translate(${look.x}px, ${look.y}px)` }} />
        </div>
      </div>
    </div>
  );
}
