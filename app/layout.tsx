import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Raissan Studio",
    template: "%s · Raissan Studio",
  },
  description: "Studio produk digital independen dari Indonesia.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <a className="skip-link" href="#konten">
          Lewati ke konten
        </a>
        <Nav />
        <main id="konten" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
