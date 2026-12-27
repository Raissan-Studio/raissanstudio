import Link from "next/link";
import TidyMotion from "@/components/TidyMotion";

export default function Hero() {
  return (
    <section className="section hero" aria-labelledby="hero-title">
      <div className="site-container layout-grid hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Studio independen dari Indonesia.</p>
          <h1 id="hero-title" className="type-h1 hero-title">
            Punya ide atau kerjaan yang ribet? Yuk, dibikin lebih rapi.
          </h1>
          <p className="hero-lead">
            Saya bantu bikin website, aplikasi web, dan MVP untuk usaha kecil dan
            founder.
          </p>
          <div className="hero-actions">
            <Link href="/kontak" className="btn btn-primary">
              Ceritain kebutuhanmu
            </Link>
            <Link href="/proyek" className="btn btn-secondary">
              Lihat proyek
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <TidyMotion />
        </div>
      </div>
    </section>
  );
}
