# Raissan Studio — Website

Website publik Raissan Studio. Dibangun dengan Next.js (App Router, static export), TypeScript, Tailwind CSS, dan Motion.

## Pengembangan

```bash
npm install
npm run dev
```

## Pemeriksaan

```bash
npm run typecheck
npm run lint
npm run build
```

Hasil static export ada di folder `out/`.

## Cabang

- `main`: initial project saja. Diperbarui dari `develop` saat rilis dengan persetujuan pemilik.
- `develop`: branch integrasi.
- `feat/<nama>`: satu fitur per branch, satu commit per fitur, di-merge ke `develop`.

Dokumen PRD dan DESIGN disimpan lokal di `docs/` dan sengaja tidak dimasukkan ke GitHub.
