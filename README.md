# Krisna Laundry

Sebuah proyek website landing page interaktif untuk membantu usaha laundry (Krisna Laundry) menampilkan informasi layanan, harga, dan mempermudah pelanggan untuk langsung memesan melalui WhatsApp.

Proyek ini dibangun sebagai sarana pembelajaran sekaligus implementasi nyata dari teknologi web modern.

## Teknologi yang Digunakan (Tech Stack)

Proyek ini dikembangkan menggunakan teknologi terkini untuk memastikan performa yang cepat, antarmuka yang responsif, dan kemudahan pengelolaan data:

- **Framework:** [Next.js 16](https://nextjs.org/) (React 19)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Ikon:** [Lucide React](https://lucide.dev/)
- **Database & Backend:** [Supabase](https://supabase.com/) (menggunakan `@supabase/supabase-js`)
- **Bahasa Pemrograman:** [TypeScript](https://www.typescriptlang.org/)

### Fitur Utama:
1. **Landing Page Publik:** Halaman tunggal yang memuat Hero, Layanan, Harga, Cara Order, Tentang Kami, dan Footer.
2. **Order via WhatsApp:** Integrasi pemesanan langsung dari website ke WhatsApp dengan template pesan otomatis yang mendetail (termasuk jenis layanan, estimasi, dan harga/subtotal).
3. **Konten Dinamis:** Data layanan, harga (kategori Kiloan, Paketan, Satuan), dan informasi bisnis diambil langsung dari Supabase sehingga pemilik dapat memperbarui data tanpa harus melakukan deploy ulang.
4. **Desain Responsif & Modern:** Mengutamakan pengalaman pengguna di perangkat mobile (mobile-first) dengan antarmuka yang bersih dan mudah digunakan.

## Cara Menjalankan Proyek di Lingkungan Lokal (Getting Started)

Untuk menjalankan proyek ini di komputer lokal, pastikan Anda telah menginstal Node.js dan NPM/Yarn/PNPM/Bun.

1. **Instal dependensi:**
   ```bash
   npm install
   # atau
   yarn install
   # atau
   pnpm install
   ```

2. **Jalankan development server:**
   ```bash
   npm run dev
   # atau
   yarn dev
   # atau
   pnpm dev
   ```

3. **Buka di Browser:**
   Buka [http://localhost:3000](http://localhost:3000) di browser Anda untuk melihat hasilnya.

---
*Catatan: Proyek ini tidak mencakup sistem login, payment gateway, maupun admin dashboard. Semua konversi dan tindak lanjut pesanan dilakukan via WhatsApp.*
