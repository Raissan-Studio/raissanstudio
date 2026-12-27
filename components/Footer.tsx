import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/proyek", label: "Proyek" },
  { href: "/layanan", label: "Layanan" },
  { href: "/tentang", label: "Tentang" },
  { href: "/kontak", label: "Ngobrol yuk" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="site-container">
        <div className="footer-inner">
          <div>
            <Link
              href="/"
              className="nav-brand"
              aria-label="Raissan Studio, ke beranda"
            >
              <Image
                src="/logo.svg"
                alt=""
                width={40}
                height={40}
                className="nav-logo"
              />
              <span className="nav-wordmark">Raissan Studio</span>
            </Link>
            <p className="footer-tagline">Build with purpose. Create with impact.</p>
          </div>

          <nav aria-label="Menu footer">
            <h2 className="footer-heading">Menu</h2>
            <ul className="footer-list">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="footer-heading">Kontak</h2>
            <ul className="footer-list">
              <li>
                <a
                  href="https://www.instagram.com/raissanstudio/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/raissanstudio"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a href="mailto:raissanstudio@gmail.com">
                  raissanstudio@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Raissan Studio.</p>
        </div>
      </div>
    </footer>
  );
}
