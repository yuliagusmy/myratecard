# MyRateCard (`myratecard.web.id`)

Platform gratis dan self-hosted untuk kreator & KOL Indonesia membuat halaman **Rate Card & Media Kit** dengan link pribadi (`myratecard.web.id/username`), pilihan tema sesuai niche KOL, kalkulator paket otomatis + booking WhatsApp, dan ekspor PDF A4 (2 halaman).

## Fitur Utama

- **Login Google (Better Auth)** + dukungan login email/password cadangan.
- **Multi-User & Slug Kustom**: setiap kreator mendapat halaman `myratecard.web.id/username` sendiri dengan cek ketersediaan username otomatis.
- **1 Tema Default + 5 Tema Niche KOL**:
  1. `Clean Editorial` (Default / Semua Niche)
  2. `Bold Neobrutalism` (Kreatif, Urban & Enerjik)
  3. `Atelier Editorial` (Beauty, Skincare & Fashion)
  4. `Obsidian Spec` (Tech, Gadget & Gaming)
  5. `Warm Zine` (Kuliner, F&B & Travel)
  6. `Botanical Calm` (Lifestyle, Sport & Wellness)
- **Template Starter per Niche**: kreator baru bisa menerapkan paket awal sesuai niche dengan satu klik.
- **Kalkulator Estimasi Interaktif**: pilih layanan satuan atau paket bundling, centang add-on (nominal tetap Rp maupun persentase %), otomatis merangkum pesan WhatsApp atau salin ringkasan untuk DM.
- **Ekspor PDF A4 (2 Halaman)**: setiap link rate card otomatis memiliki versi cetak `/username/print` yang mengikuti tema pilihan kreator.
- **Upload Foto Profil Lokal di VPS**: tersimpan aman di volume persisten (`/uploads`) tanpa biaya storage tambahan.

## Menjalankan Secara Lokal

1. Salin environment variables:
   ```bash
   cp .env.example .env
   ```
2. Pastikan PostgreSQL berjalan dan sesuaikan `DATABASE_URL` di `.env`, lalu sinkronkan tabel:
   ```bash
   npm run db:push
   ```
3. Jalankan server development:
   ```bash
   npm run dev
   ```
4. Buka `http://localhost:3000` (atau `http://localhost:3000/demo` untuk mencoba halaman rate card interaktif tanpa login).

## Deploy ke VPS (`myratecard.web.id`)

Lihat panduan lengkap langkah demi langkah (DNS, Google Cloud OAuth, Docker Compose + PostgreSQL 16 + Caddy Auto-HTTPS / Nginx) di [`DEPLOY-VPS.md`](./DEPLOY-VPS.md).
