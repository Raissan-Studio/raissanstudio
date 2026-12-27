"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  mood?: "idle" | "push" | "celebrate" | "nope";
  className?: string;
};

export default function Mascot({ mood = "idle", className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [jump, setJump] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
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
  }, []);

  useEffect(() => {
    const onSuccess = () => {
      setJump(true);
      window.setTimeout(() => setJump(false), 700);
    };
    window.addEventListener("raissan:form-success", onSuccess);
    return () => window.removeEventListener("raissan:form-success", onSuccess);
  }, []);

  return (
    <div
      ref={ref}
      className={`mascot mood-${mood} ${jump ? "is-jumping" : ""} ${className}`.trim()}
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
