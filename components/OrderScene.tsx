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

export default function OrderScene() {
  const [order, setOrder] = useState<Chip[]>(() => shuffle(chipsData));
  const [placed, setPlaced] = useState<Partial<Record<SlotKey, Chip>>>({});
  const [selected, setSelected] = useState<SlotKey | null>(null);
  const [mood, setMood] = useState<"idle" | "push" | "celebrate" | "nope">("idle");
  const [wrongSlot, setWrongSlot] = useState<SlotKey | null>(null);
  const [bounced, setBounced] = useState<SlotKey | null>(null);
  const [dragging, setDragging] = useState<SlotKey | null>(null);
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null);
  const dragOrigin = useRef<{ x: number; y: number; id: SlotKey } | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const [announce, setAnnounce] = useState("");

  const doneCount = Object.keys(placed).length;
  const complete = doneCount === slots.length;
  const total = placed.menu && placed.porsi ? 30 * 25000 : 0;


  function reset(shuffleIt = true) {
    setPlaced({});
    setSelected(null);
    setMood("idle");
    setWrongSlot(null);
    setBounced(null);
    setDragging(null);
    setDragPos(null);
    setAnnounce("Papan diacak.");
    if (shuffleIt) setOrder(shuffle(chipsData));
  }

  function placeChip(chipId: SlotKey, slotKey: SlotKey) {
    if (placed[slotKey]) return;
    const chip = chipsData.find((c) => c.id === chipId);
    if (!chip) return;
    if (chipId === slotKey) {
      const next = { ...placed, [slotKey]: chip };
      setPlaced(next);
      setSelected(null);
      const willComplete = Object.keys(next).length === slots.length;
      setMood(willComplete ? "celebrate" : "push");
      setBounced(slotKey);
      setAnnounce(willComplete ? "Semua beres!" : `${chip.label} masuk ke ${slotKey}.`);
      window.setTimeout(() => setBounced(null), 350);
      if (!willComplete) window.setTimeout(() => setMood((m) => (m === "push" ? "idle" : m)), 500);
    } else {
      setMood("nope");
      setWrongSlot(slotKey);
      setAnnounce("Belum pas. Coba slot lain.");
      window.setTimeout(() => setWrongSlot(null), 350);
      window.setTimeout(() => setMood((m) => (m === "nope" ? "idle" : m)), 500);
      setSelected(null);
    }
  }

  function onChipClick(id: SlotKey) {
    if (placed[id]) return;
    setSelected((s) => (s === id ? null : id));
  }

  function onSlotClick(slotKey: SlotKey) {
    if (placed[slotKey]) return;
    if (selected) placeChip(selected, slotKey);
  }

  function autoSolve() {
    clearTimers();
    setSelected(null);
    setMood("push");
    const remaining = slots.map((s) => s.key).filter((k) => !placed[k]);
    remaining.forEach((key, i) => {
      window.setTimeout(() => {
        const chip = chipsData.find((c) => c.id === key)!;
        setPlaced((p) => ({ ...p, [key]: chip }));
        setBounced(key);
        setAnnounce(`${chip.label} masuk.`);
        window.setTimeout(() => setBounced(null), 300);
        if (i === remaining.length - 1) window.setTimeout(() => setMood("celebrate"), 250);
      }, i * 350);
    });
  }

  const timers = useRef<number[]>([]);
  function clearTimers() { timers.current.forEach((t) => window.clearTimeout(t)); timers.current = []; }
  useEffect(() => () => clearTimers(), []);

  function onPointerDown(e: React.PointerEvent<HTMLButtonElement>, id: SlotKey) {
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
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) { dragOrigin.current = null; return; }
      setDragging(origin.id);
      setSelected(origin.id);
    }
    setDragPos({ x: e.clientX, y: e.clientY });
  }
  function onPointerUp() {
    if (dragging && dragPos) {
      const el = document.elementFromPoint(dragPos.x, dragPos.y) as HTMLElement | null;
      const slotEl = el?.closest?.("[data-slot]") as HTMLElement | null;
      const slotKey = slotEl?.dataset.slot as SlotKey | undefined;
      if (slotKey) placeChip(dragging, slotKey);
    }
    setDragging(null);
    setDragPos(null);
    dragOrigin.current = null;
  }

  const remaining = order.filter((c) => !placed[c.id]);

  return (
    <div className="order-scene" ref={boardRef}>
      <div className="order-board">
        <div className="order-pool" aria-label="Chat yang perlu dirapikan">
          <p className="order-pool-label type-label">Seret atau ketuk, lalu taruh ke slot</p>
          <div className="order-chips">
            {remaining.map((chip) => (
              <button
                key={chip.id}
                type="button"
                className={`order-chip ${selected === chip.id ? "is-selected" : ""} ${dragging === chip.id ? "is-dragging" : ""}`}
                onClick={() => onChipClick(chip.id)}
                onPointerDown={(e) => onPointerDown(e, chip.id)}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                aria-pressed={selected === chip.id}
              >
                {chip.label}
              </button>
            ))}
            {remaining.length === 0 ? <span className="order-pool-done type-label">Semua sudah rapi.</span> : null}
          </div>
        </div>

        <div className="order-card-wrap">
          <Mascot mood={mood} className="order-mascot" />
          <div className={`order-card ${complete ? "is-complete" : ""}`}>
            <div className="order-card-head">
              <p className="tidy-card-title">{complete ? "Beres!" : "Pesanan"} <span className="tidy-dot" /></p>
              <p className="order-progress type-label" aria-live="polite">{doneCount} dari 4 beres</p>
            </div>
            <div className="order-slots">
              {slots.map((slot) => {
                const chip = placed[slot.key];
                return (
                  <button
                    key={slot.key}
                    type="button"
                    data-slot={slot.key}
                    className={`order-slot ${chip ? "is-filled" : ""} ${selected && !chip ? "is-target" : ""} ${wrongSlot === slot.key ? "is-wrong" : ""} ${bounced === slot.key ? "is-bounced" : ""}`}
                    onClick={() => onSlotClick(slot.key)}
                    aria-label={`Slot ${slot.label}${chip ? `, terisi ${chip.value}` : ", kosong"}`}
                  >
                    <span className="order-slot-label">{slot.label}</span>
                    <span className="order-slot-value">{chip ? chip.value : "Taruh di sini"}</span>
                  </button>
                );
              })}
            </div>
            <div className="order-total">
              <span>Total</span>
              <strong>{total ? `Rp${total.toLocaleString("id-ID")}` : "—"}</strong>
            </div>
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

      <span className="sr-only" role="status" aria-live="polite">{announce}</span>
    </div>
  );
}
