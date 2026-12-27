"use client";

import type { FormEvent } from "react";
import { useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // honeypot
    if (String(data.get("website") || "").trim() !== "") {
      setStatus("success");
      form.reset();
      window.dispatchEvent(new CustomEvent("raissan:form-success"));
      return;
    }

    const nama = String(data.get("nama") || "").trim();
    const kontak = String(data.get("kontak") || "").trim();
    const cerita = String(data.get("cerita") || "").trim();

    if (nama.length < 2 || nama.length > 60) {
      setStatus("error");
      setErrorMsg("Boleh tahu nama kamu?");
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(kontak);
    const phoneOk = /^[0-9+\-\s()]{9,20}$/.test(kontak) && kontak.replace(/\D/g, "").length >= 9 && kontak.replace(/\D/g, "").length <= 15;
    if (!emailOk && !phoneOk) {
      setStatus("error");
      setErrorMsg("Sepertinya email atau nomornya belum pas. Boleh dicek lagi?");
      return;
    }
    if (cerita.length < 10) {
      setStatus("error");
      setErrorMsg("Boleh ceritain sedikit lagi? Minimal 10 karakter.");
      return;
    }
    if (cerita.length > 500) {
      setStatus("error");
      setErrorMsg("Ceritanya kepanjangan sedikit. Maksimal 500 karakter, ya.");
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    try {
      const payload = {
        nama,
        kontak,
        kebutuhan: String(data.get("kebutuhan") || "Belum tahu"),
        cerita,
        _subject: `Pesan baru dari ${nama} — Raissan Studio`,
        _template: "table",
        _captcha: "false",
      };
      const res = await fetch("https://formsubmit.co/ajax/raissanstudio@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { success?: string | boolean; message?: string };
      if (!res.ok) throw new Error("Gagal");
      if (json.success === "false" || json.success === false) {
        const msg = String(json.message || "");
        if (msg.toLowerCase().includes("activation")) {
          setStatus("error");
          setErrorMsg("Maaf, pesanmu belum terkirim. Coba sekali lagi, atau kirim langsung ke raissanstudio@gmail.com.");
          return;
        }
        throw new Error("Gagal");
      }
      setStatus("success");
      form.reset();
      window.dispatchEvent(new CustomEvent("raissan:form-success"));
    } catch {
      setStatus("error");
      setErrorMsg("Maaf, pesanmu belum terkirim. Coba sekali lagi, atau kirim langsung ke raissanstudio@gmail.com.");
    }
  }

  return (
    <section className="section" id="cerita" aria-labelledby="kontak-title">
      <div className="site-container layout-grid contact-grid">
        <div className="contact-copy">
          <h2 id="kontak-title" className="type-h2 section-title">
            Ceritain aja. Berantakan juga nggak apa-apa.
          </h2>
          <p className="contact-lead">
            Lagi kepikiran apa? Tulis pakai bahasamu sendiri, nanti kita cari
            bareng solusi yang cocok.
          </p>
        </div>

        <div className="contact-form-wrap">
          <form className="contact-form" onSubmit={onSubmit} noValidate>
            <div className="field-group">
              <label className="field-label" htmlFor="nama">Nama</label>
              <input className="field" id="nama" name="nama" type="text" autoComplete="name" required minLength={2} maxLength={60} />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="kontak">Email atau WhatsApp</label>
              <input className="field" id="kontak" name="kontak" type="text" autoComplete="email" required />
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="kebutuhan">
                Kebutuhan <span className="field-optional">(opsional)</span>
              </label>
              <select className="field" id="kebutuhan" name="kebutuhan" defaultValue="">
                <option value="">Belum tahu</option>
                <option value="Website">Website</option>
                <option value="Aplikasi web">Aplikasi web</option>
                <option value="MVP">MVP</option>
              </select>
            </div>

            <div className="field-group">
              <label className="field-label" htmlFor="cerita-pesan">Cerita</label>
              <textarea className="field field-textarea" id="cerita-pesan" name="cerita" rows={5} required minLength={10} maxLength={500} />
            </div>

            <div className="field-honeypot" aria-hidden="true">
              <label htmlFor="website-url">Website</label>
              <input id="website-url" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <p className="form-note type-label">
              Datamu dipakai untuk membalas pesan ini, dan dikirim lewat layanan form pihak ketiga (FormSubmit).
            </p>

            {status === "success" ? (
              <p className="form-status form-status-success" role="status">
                Yes, sampai! Makasih udah cerita. Saya baca dulu, nanti saya kabari.
              </p>
            ) : null}
            {status === "error" ? (
              <p className="form-status form-status-error" role="alert">
                {errorMsg}
              </p>
            ) : null}

            <button type="submit" className="btn btn-primary form-submit" disabled={status === "sending"}>
              {status === "sending" ? "Lagi dikirim..." : "Kirim cerita"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
