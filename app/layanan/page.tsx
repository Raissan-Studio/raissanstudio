import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Layanan",
  description: "Website, aplikasi web, dan MVP untuk usaha kecil dan founder.",
};

export default function LayananPage() {
  return (
    <section className="section">
      <div className="site-container">
        <p className="eyebrow">Layanan</p>
        <h1 className="type-h1 page-title">Mau dibikinin yang mana?</h1>
        <p className="page-lead">Tiga bentuk bantuan yang paling sering dibutuhkan. Lingkupnya kita sepakati bareng.</p>

        <div className="service-detail-list">
          {services.map((service) => (
            <article key={service.name} className="service-detail">
              <div className="service-detail-head">
                <h2 className="type-h2">{service.name}</h2>
                <p className="service-detail-for">{service.forWho}</p>
              </div>
              <div className="service-detail-body">
                <div>
                  <h3 className="detail-heading type-label">Yang kamu dapat</h3>
                  <ul className="detail-list">
                    {service.gets.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
                <div>
                  <h3 className="detail-heading type-label">Tidak termasuk</h3>
                  <ul className="detail-list">
                    {service.notIncluded.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
                <div>
                  <h3 className="detail-heading type-label">Contoh</h3>
                  <p className="detail-text">{service.example}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="detail-cta">
          <h2 className="type-h2 section-title">Belum yakin pilih yang mana?</h2>
          <p className="page-lead">Nggak apa-apa. Ceritakan situasinya, nanti kita petakan bareng.</p>
          <Link href="/kontak" className="btn btn-primary">Ngobrol yuk</Link>
        </div>
      </div>
    </section>
  );
}
