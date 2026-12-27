export type Project = {
  slug: string;
  title: string;
  kind: "mandiri" | "simulasi" | "klien";
  summary: string;
  problem: string;
  solution: string;
  decisions: string[];
  stack: string[];
  limits: string[];
  images: { src: string; alt: string }[];
  demoUrl?: string;
  published: boolean;
};

export const projects: Project[] = [
  {
    slug: "dapur-contoh",
    title: "Dapur Contoh",
    kind: "mandiri",
    summary:
      "Form pesanan untuk katering fiktif. Pilih menu, isi acara, pesanannya langsung tersusun rapi.",
    problem:
      "Pesanan lewat chat bisa kurang lengkap, jadi penjual perlu bertanya ulang.",
    solution:
      "Satu halaman form yang menyusun tanggal, porsi, alamat, dan catatan jadi ringkasan pesanan.",
    decisions: [
      "Dibuat satu halaman supaya mengisinya nggak ribet.",
      "Ringkasan disusun otomatis, tinggal dikirim atau disalin.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    limits: [
      "Belum ada akun atau riwayat pesanan.",
      "Belum terhubung ke pembayaran.",
    ],
    images: [
      {
        src: "/projects/dapur-contoh.webp",
        alt: "Tampilan form pesanan Dapur Contoh di ponsel.",
      },
    ],
    demoUrl: "https://dapurkatering.vercel.app/",
    published: true,
  },
];
