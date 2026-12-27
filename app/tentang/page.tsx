import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tentang",
  description: "Tentang Raissan Studio, cara kerja, dan rencana ke depan.",
};

export default function TentangPage() {
  return (
    <section className="section">
      <div className="site-container">
        <p className="eyebrow">Tentang</p>
        <h1 className="type-h1 page-title">Yang bales chat kamu, yang ngerjain juga.</h1>
        <p className="page-lead">
          Raissan Studio adalah studio produk digital independen dari
          Indonesia. Di sini kamu ngobrol langsung sama saya, dari cerita
          pertama sampai hasilnya jadi.
        </p>

        <div className="about-page-grid">
          <section className="about-page-block">
            <h2 className="type-h3 detail-heading">Kenapa saya bikin ini</h2>
            <p className="detail-text">
              Saya sering lihat usaha kecil atau orang yang punya ide punya masalah
              yang sebenarnya bisa dirapikan dengan sistem yang sederhana. Tapi
              mulainya suka kebingungan: harus bikin apa dulu, fiturnya apa saja,
              dan siapa yang ngerjain.
            </p>
            <p className="detail-text">
              Raissan Studio saya bangun untuk bantu menjawab itu. Mulai dari
              ngobrolin masalahnya, lalu bikin bentuk digital yang paling masuk akal.
            </p>
          </section>

          <section className="about-page-block">
            <h2 className="type-h3 detail-heading">Cara saya bekerja</h2>
            <ul className="detail-list">
              <li>Ngobrol langsung, tanpa perantara.</li>
              <li>Lingkup disepakati dulu sebelum mulai.</li>
              <li>Kamu dapat kabar minimal seminggu sekali.</li>
              <li>Yang dibangun mulai dari yang paling penting.</li>
            </ul>
          </section>

          <section className="about-page-block">
            <h2 className="type-h3 detail-heading">Rencana ke depan</h2>
            <p className="detail-text">
              Ini rencana, bukan janji yang sudah jadi:
            </p>
            <ul className="detail-list">
              <li>Menambah studi kasus dari proyek nyata.</li>
              <li>Menambah contoh demo yang bisa dicoba.</li>
              <li>Merapikan proses kerja supaya makin jelas buat klien.</li>
            </ul>
          </section>
        </div>

        <div className="detail-cta">
          <h2 className="type-h2 section-title">Mau cerita kebutuhanmu?</h2>
          <p className="page-lead">Nggak perlu rapi. Dari cerita awal pun kita bisa mulai.</p>
          <Link href="/kontak" className="btn btn-primary">Ngobrol yuk</Link>
        </div>
      </div>
    </section>
  );
}
