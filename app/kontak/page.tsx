import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Ceritakan kebutuhanmu. Saya balas lewat email atau WhatsApp.",
};

export default function KontakPage() {
  return (
    <>
      <ContactForm />
      <section className="section light" aria-labelledby="setelah-kirim-title">
        <div className="site-container layout-grid contact-grid">
          <div className="contact-copy">
            <h2 id="setelah-kirim-title" className="type-h2 section-title">Setelah kamu kirim</h2>
            <p className="contact-lead">Nggak ada proses rumit. Begini langkahnya.</p>
          </div>
          <div className="contact-form-wrap">
            <ol className="next-steps">
              <li className="next-step">
                <span className="process-num type-label" aria-hidden="true">01</span>
                <h3 className="type-h3 process-title">Saya baca pesanmu</h3>
                <p className="process-detail">Pesanmu masuk ke email saya.</p>
              </li>
              <li className="next-step">
                <span className="process-num type-label" aria-hidden="true">02</span>
                <h3 className="type-h3 process-title">Saya balas</h3>
                <p className="process-detail">Lewat email atau WhatsApp yang kamu tulis.</p>
              </li>
              <li className="next-step">
                <span className="process-num type-label" aria-hidden="true">03</span>
                <h3 className="type-h3 process-title">Kita petakan bareng</h3>
                <p className="process-detail">Kalau cocok, kita sepakati lingkup dan langkah berikutnya.</p>
              </li>
            </ol>
            <p className="contact-alt type-label">
              Atau kirim email langsung ke{" "}
              <a href="mailto:raissanstudio@gmail.com">raissanstudio@gmail.com</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
