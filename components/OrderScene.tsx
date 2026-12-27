"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Mascot from "@/components/Mascot";

type SlotKey = "menu" | "tanggal" | "porsi" | "alamat";
type Chip = { id: SlotKey; label: string; value: string; price?: number };

const chipsData: Chip[] = [
  { id: "menu", label: "Nasi box ayam", value: "Nasi box ayam", price: 25000 },
  { id: "tanggal", label: "Sabtu, 5 Mei", value: "Sabtu, 5 Mei" },
  { id: "porsi", label: "30 porsi", value: "30 porsi" },
  { id: "alamat", label: "Jl. Melati 12", value: "Jl. Melati 12" },
];

const slots: { key: SlotKey; label: string }[] = [
  { key: "menu", label: "Menu" },
  { key: "tanggal", label: "Tanggal" },
  { key: "porsi", label: "Porsi" },
  { key: "alamat", label: "Alamat" },
];

function shuffle<T>(arr: T[]) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function centerOf(el: HTMLElement | null | undefined) {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

export default function OrderScene() {
  const [order, setOrder] = useState<Chip[]>(() => [...chipsData]);
  const [placed, setPlaced] = useState<Partial<Record<SlotKey, Chip>>>({});
  const [mood, setMood] = useState<"idle" | "push" | "celebrate" | "nope">("idle");
  const [wrongSlot, setWrongSlot] = useState<SlotKey | null>(null);
  const [bounced, setBounced] = useState<SlotKey | null>(null);
  const [returning, setReturning] = useState<SlotKey | null>(null);
  const [dragging, setDragging] = useState<SlotKey | null>(null);
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null);
  const [hoverSlot, setHoverSlot] = useState<SlotKey | null>(null);
  const [demoStep, setDemoStep] = useState<"idle" | "reach" | "drag" | "return" | "hint">("idle");
  const [demoChip, setDemoChip] = useState<SlotKey | null>(null);
  const [demoPos, setDemoPos] = useState<{ x: number; y: number } | null>(null);
  const [announce, setAnnounce] = useState("");

  const chipRefs = useRef<Partial<Record<SlotKey, HTMLButtonElement | null>>>({});
  const slotRefs = useRef<Partial<Record<SlotKey, HTMLDivElement | null>>>({});
  const dragOrigin = useRef<{ x: number; y: number; id: SlotKey } | null>(null);
  const didDragRef = useRef(false);
  const touchedRef = useRef(false);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  useEffect(() => () => clearTimers(), []);

  // Demo otomatis: Si Kotak menyeret satu chat ke slot lalu mengembalikannya.
  useEffect(() => {
    const chip = order[0];
    if (!chip) return;
    const start = chip.id;
    later(() => {
      if (touchedRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setDemoStep("hint");
        return;
      }
      setDemoChip(start);
      setDemoStep("reach");
      const from = centerOf(chipRefs.current[start]);
      const to = centerOf(slotRefs.current[start]);
      later(() => {
        if (touchedRef.current) return;
        setDemoStep("drag");
        setDemoPos(from);
      }, 550);
      later(() => {
        if (touchedRef.current) return;
        setDemoPos(to);
      }, 1050);
      later(() => {
        if (touchedRef.current) return;
        setDemoStep("return");
        setMood("nope");
        setDemoPos(from);
      }, 1700);
      later(() => {
        if (touchedRef.current) return;
        setDemoChip(null);
        setDemoPos(null);
        setDemoStep("hint");
        setMood("idle");
      }, 2250);
    }, 700);
    return () => clearTimers();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function cancelDemo() {
    if (demoStep !== "idle") {
      clearTimers();
      setDemoStep("idle");
      setDemoChip(null);
      setDemoPos(null);
    }
    touchedRef.current = true;
  }

  const doneCount = Object.keys(placed).length;
  const complete = doneCount === slots.length;
  const total = placed.menu && placed.porsi ? 30 * 25000 : 0;
  function reset(shuffleIt = true) {
    clearTimers();
    touchedRef.current = true;
    setPlaced({});
    setMood("idle");
    setWrongSlot(null);
    setBounced(null);
    setReturning(null);
    setDragging(null);
    setDragPos(null);
    setHoverSlot(null);
    setDemoStep("hint");
    setDemoChip(null);
    setDemoPos(null);
    setAnnounce("Papan diacak.");
    if (shuffleIt) setOrder(shuffle(chipsData));
  }

  function placeChip(chipId: SlotKey, slotKey: SlotKey, fromTap = false) {
    if (placed[slotKey]) return;
    const chip = chipsData.find((c) => c.id === chipId);
    if (!chip) return;
    if (chipId === slotKey) {
      const next = { ...placed, [slotKey]: chip };
      setPlaced(next);
      const willComplete = Object.keys(next).length === slots.length;
      setMood(willComplete ? "celebrate" : "push");
      setBounced(slotKey);
      setAnnounce(willComplete ? "Semua beres!" : `${chip.label} masuk.`);
      later(() => setBounced(null), 350);
      if (!willComplete) later(() => setMood((m) => (m === "push" ? "idle" : m)), 500);
    } else {
      setMood("nope");
      setWrongSlot(slotKey);
      setReturning(chipId);
      setAnnounce("Belum pas. Coba lagi.");
      later(() => setWrongSlot(null), 350);
      later(() => setReturning(null), 400);
      later(() => setMood((m) => (m === "nope" ? "idle" : m)), 500);
    }
    if (!fromTap) return;
  }

  function autoSolve() {
    cancelDemo();
    clearTimers();
    setMood("push");
    const remaining = slots.map((s) => s.key).filter((k) => !placed[k]);
    remaining.forEach((key, i) => {
      later(() => {
        const chip = chipsData.find((c) => c.id === key)!;
        setPlaced((p) => ({ ...p, [key]: chip }));
        setBounced(key);
        setAnnounce(`${chip.label} masuk.`);
        later(() => setBounced(null), 300);
        if (i === remaining.length - 1) later(() => setMood("celebrate"), 250);
      }, i * 350);
    });
  }

  function onChipClick(id: SlotKey) {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    cancelDemo();
    // Ketuk (atau Enter/Space di keyboard) mengisi slot yang sesuai langsung.
    placeChip(id, id, true);
  }

  function onPointerDown(e: React.PointerEvent<HTMLButtonElement>, id: SlotKey) {
    cancelDemo();
    if (placed[id]) return;
    dragOrigin.current = { x: e.clientX, y: e.clientY, id };
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  }
  function onPointerMove(e: React.PointerEvent<HTMLButtonElement>) {
    const origin = dragOrigin.current;
    if (!origin) return;
    const dx = e.clientX - origin.x;
    const dy = e.clientY - origin.y;
    if (!dragging) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 12) { dragOrigin.current = null; return; }
      setDragging(origin.id);
      didDragRef.current = true;
    }
    setDragPos({ x: e.clientX, y: e.clientY });
    const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
    const slotKey = (el?.closest?.("[data-slot]") as HTMLElement | null)?.dataset.slot as SlotKey | undefined;
    setHoverSlot(slotKey && !placed[slotKey] ? slotKey : null);
  }
  function onPointerUp() {
    if (dragging && dragPos) {
      const el = document.elementFromPoint(dragPos.x, dragPos.y) as HTMLElement | null;
      const slotKey = (el?.closest?.("[data-slot]") as HTMLElement | null)?.dataset.slot as SlotKey | undefined;
      if (slotKey) placeChip(dragging, slotKey);
      else { setReturning(dragging); later(() => setReturning(null), 400); }
    }
    setDragging(null);
    setDragPos(null);
    setHoverSlot(null);
    dragOrigin.current = null;
  }

  const remaining = order.filter((c) => !placed[c.id]);
  const liftId = dragging ?? (demoStep === "drag" || demoStep === "return" ? demoChip : null);
  const liftPos = dragging ? dragPos : demoPos;
  const liftLabel = chipsData.find((c) => c.id === liftId)?.label;
  const matchSlot = liftId && !placed[liftId] ? liftId : null;
  const mascotClass = demoStep === "reach" ? "is-demo-reach"
    : demoStep === "drag" || demoStep === "return" ? "is-demo-push" : "";

  return (
    <div className="order-scene" onPointerDownCapture={cancelDemo} onKeyDownCapture={cancelDemo}>
      <div className="order-board">
        <div className="order-pool" aria-label="Chat yang perlu dirapikan">
          <p className="order-pool-label type-label">Seret atau ketuk, lalu taruh ke slot</p>
          <div className="order-chips">
            {remaining.map((chip, i) => (
              <button
                key={chip.id}
                ref={(el) => { chipRefs.current[chip.id] = el; }}
                type="button"
                className={`order-chip ${dragging === chip.id ? "is-source-ghost" : ""} ${returning === chip.id ? "is-returning" : ""}`}
                style={{ animationDelay: `${i * 90}ms` }}
                onClick={() => onChipClick(chip.id)}
                onPointerDown={(e) => onPointerDown(e, chip.id)}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                aria-label={`${chip.label}, ketuk untuk memasukkan ke slot ${chip.id}`}
              >
                <span className="order-chip-grip" aria-hidden="true">
                  <svg width="10" height="16" viewBox="0 0 10 16" fill="currentColor">
                    <circle cx="2.5" cy="3" r="1.2" /><circle cx="7.5" cy="3" r="1.2" />
                    <circle cx="2.5" cy="8" r="1.2" /><circle cx="7.5" cy="8" r="1.2" />
                    <circle cx="2.5" cy="13" r="1.2" /><circle cx="7.5" cy="13" r="1.2" />
                  </svg>
                </span>
                <span>{chip.label}</span>
              </button>
            ))}
            {remaining.length === 0 ? <span className="order-pool-done type-label">Semua sudah rapi.</span> : null}
          </div>
        </div>

        <div className="order-card-wrap">
          <div className="order-mascot-row">
            <Mascot mood={mood} className={`order-mascot ${mascotClass}`} />
            <p className={`order-hint ${demoStep === "hint" ? "is-visible" : ""}`} aria-live="polite">
              {demoStep === "hint" ? "Sekarang giliranmu" : ""}
            </p>
          </div>
          <div className={`order-card ${complete ? "is-complete" : ""}`}>
            <div className="order-card-head">
              <p className="tidy-card-title">{complete ? "Beres!" : "Pesanan"} <span className="tidy-dot" /></p>
              <p className="order-progress type-label" aria-live="polite">{doneCount} dari 4 beres</p>
            </div>
            <div className="order-slots">
              {slots.map((slot) => {
                const chip = placed[slot.key];
                const glowing = !chip && (matchSlot === slot.key || hoverSlot === slot.key);
                return (
                  <div
                    key={slot.key}
                    ref={(el) => { slotRefs.current[slot.key] = el; }}
                    data-slot={slot.key}
                    className={`order-slot ${chip ? "is-filled" : ""} ${glowing ? "is-match" : ""} ${wrongSlot === slot.key ? "is-wrong" : ""} ${bounced === slot.key ? "is-bounced" : ""}`}
                    aria-label={`Slot ${slot.label}${chip ? `, terisi ${chip.value}` : ", kosong"}`}
                  >
                    <span className="order-slot-label">{slot.label}</span>
                    <span className="order-slot-value">{chip ? chip.value : "Taruh di sini"}</span>
                    {chip ? <span className="order-slot-check" aria-hidden="true">✓</span> : null}
                  </div>
                );
              })}
            </div>
            <div className="order-total">
              <span>Total</span>
              <strong>{total ? `Rp${total.toLocaleString("id-ID")}` : "—"}</strong>
            </div>
            {complete ? <span className="order-stamp" aria-hidden="true">Beres!</span> : null}
          </div>
        </div>
      </div>

      <div className="order-actions">
        <button type="button" className="tidy-replay" onClick={autoSolve}>Rapiin otomatis</button>
        <button type="button" className="tidy-replay" onClick={() => reset(true)}>Acak lagi</button>
      </div>

      {complete ? (
        <div className="order-success">
          <p className="order-success-text">Sudah rapi. Usahamu juga bisa gini.</p>
          <Link href="#cerita" className="btn btn-primary">Mau usahamu serapi ini? Ceritain, yuk</Link>
        </div>
      ) : null}

      {liftId && liftPos && liftLabel ? (
        <span
          className="order-chip is-lifted"
          style={{ transform: `translate(${liftPos.x}px, ${liftPos.y}px) translate(-50%, -50%) scale(1.05) rotate(-3deg)` }}
          aria-hidden="true"
        >
          <span className="order-chip-grip">
            <svg width="10" height="16" viewBox="0 0 10 16" fill="currentColor">
              <circle cx="2.5" cy="3" r="1.2" /><circle cx="7.5" cy="3" r="1.2" />
              <circle cx="2.5" cy="8" r="1.2" /><circle cx="7.5" cy="8" r="1.2" />
              <circle cx="2.5" cy="13" r="1.2" /><circle cx="7.5" cy="13" r="1.2" />
            </svg>
          </span>
          <span>{liftLabel}</span>
        </span>
      ) : null}

      <span className="sr-only" role="status" aria-live="polite">{announce}</span>
    </div>
  );
}
