import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="site-container">
        <p className="eyebrow">404</p>
        <h1 className="type-h1 page-title">Halamannya nggak ketemu.</h1>
        <p className="page-lead">Mungkin tautannya salah, atau halamannya sudah dipindah.</p>
        <div className="hero-actions">
          <Link href="/" className="btn btn-primary">Ke beranda</Link>
        </div>
      </div>
    </section>
  );
}
