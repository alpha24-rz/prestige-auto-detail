# Prestige Auto Detailer (P.A.D)

Pratinjau website resmi untuk **Prestige Auto Detailer (P.A.D)** cabang Hang Lekir (Jakarta Selatan) dan Alam Sutera (Tangerang), dibangun dengan Next.js 15 App Router, TypeScript, dan static export (`output: "export"`).

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Build Produksi & Pemeriksaan Tipe

```bash
npm run typecheck
npm run build
```

## Pengaturan Domain (Opsional)

Atur variabel lingkungan `NEXT_PUBLIC_SITE_URL` sebelum deploy di Vercel (lihat `.env.example`) agar metadata canonical, OpenGraph, `sitemap.xml`, dan `robots.txt` mengarah ke domain produksi.

