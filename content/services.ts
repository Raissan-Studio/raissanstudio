export type Service = {
  name: string;
  forWho: string;
  gets: string[];
  notIncluded: string[];
  example: string;
};

export const services: Service[] = [
  {
    name: "Website",
    forWho: "Kalau orang perlu mengenal dan menghubungi usahamu.",
    gets: [
      "Halaman yang menjelaskan layanan, jam, lokasi, dan cara kontak.",
      "Tampilan yang nyaman dibuka dari HP.",
      "Struktur yang bisa ditambah kalau usahamu berkembang.",
    ],
    notIncluded: [
      "Penulisan konten panjang setiap minggu.",
      "Sistem login atau dashboard.",
    ],
    example: "Halaman usaha yang merangkum info penting dan tombol kontak.",
  },
  {
    name: "Aplikasi web",
    forWho: "Kalau ada data atau proses yang perlu dicatat dan dipantau.",
    gets: [
      "Alur kerja yang lebih rapi dari catatan manual atau chat.",
      "Tampilan data yang mudah dicek.",
      "Fitur yang disesuaikan dengan proses kamu.",
    ],
    notIncluded: [
      "Aplikasi mobile native App Store/Play Store.",
      "Integrasi kompleks yang belum disepakati di lingkup.",
    ],
    example: "Pencatatan pesanan atau data operasional yang bisa dipantau.",
  },
  {
    name: "MVP",
    forWho: "Kalau ingin menguji ide sebelum membangun lengkap.",
    gets: [
      "Versi awal dengan fitur terpenting.",
      "Lingkup yang fokus supaya cepat diuji ke pengguna.",
      "Dasar yang bisa dilanjutkan kalau idenya jalan.",
    ],
    notIncluded: [
      "Semua fitur yang mungkin dibutuhkan nanti.",
      "Janji jumlah pengguna atau hasil bisnis.",
    ],
    example: "Versi awal produk untuk membuktikan alur utama.",
  },
];
