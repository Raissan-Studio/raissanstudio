import Link from "next/link";
import TidyMotion from "@/components/TidyMotion";

export default function Hero() {
  return (
    <section className="section hero" aria-labelledby="hero-title">
      <div className="site-container layout-grid hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title" className="type-h1 hero-title">
            Chat numpuk, pesanan kececer? Yuk, dirapiin.
          </h1>
          <p className="hero-lead">
            Saya bikin website, aplikasi web, dan versi awal produk buat usaha
            kecil dan founder. Kamu cerita masalahnya, saya bantu cari bentuk
            yang pas.
          </p>
          <div className="hero-actions">
            <Link href="#cerita" className="btn btn-primary">
              Ceritain kebutuhanmu
            </Link>
            <a
              href="https://dapurkatering.vercel.app/"
              className="btn btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Coba demonya
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <TidyMotion />
        </div>
      </div>
    </section>
  );
}
