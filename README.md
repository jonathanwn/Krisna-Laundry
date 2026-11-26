# 🧺 Krisna Laundry

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Database-3FCF8E?logo=supabase&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)

Website landing page interaktif untuk usaha **Krisna Laundry**. Website ini menampilkan informasi layanan dan harga, serta memudahkan pelanggan memesan langsung melalui **WhatsApp**.

Proyek ini dibangun sebagai sarana pembelajaran sekaligus implementasi nyata dari teknologi web modern.

---

## 📑 Daftar Isi

- [Fitur Utama](#-fitur-utama)
- [Teknologi yang Digunakan](#-teknologi-yang-digunakan)
- [Alur Kerja Pelanggan](#-alur-kerja-pelanggan)
- [Struktur Folder](#-struktur-folder)
- [Skema Database](#-skema-database)
- [Menjalankan Proyek di Lokal](#-menjalankan-proyek-di-lokal)
- [Catatan](#-catatan)

---

## ✨ Fitur Utama

1. **Landing Page Publik**: halaman tunggal yang memuat Hero, Layanan, Harga, Cara Order, Tentang Kami, dan Footer.
2. **Order via WhatsApp**: pemesanan langsung dari website ke WhatsApp dengan template pesan otomatis yang mendetail (jenis layanan, tipe, harga, estimasi, serta jumlah & subtotal untuk layanan satuan).
3. **Konten Dinamis**: data layanan, harga (kategori Kiloan, Paketan, Satuan), dan informasi bisnis diambil dari Supabase, sehingga pemilik dapat memperbarui data tanpa deploy ulang.
4. **Performa Cepat**: halaman di-render di server dengan ISR (*Incremental Static Regeneration*) yang diperbarui maksimal setiap 1 jam, ditambah optimasi gambar dan cache aset statis.
5. **Desain Responsif & Modern**: mengutamakan pengalaman di perangkat mobile (*mobile-first*) dengan antarmuka yang bersih dan mudah digunakan.

---

## 🛠️ Teknologi yang Digunakan

| Kategori | Teknologi | Fungsi |
|---|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (React 19) | App Router, Server Components, ISR |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first CSS, desain responsif |
| Ikon | [Lucide React](https://lucide.dev/) | Ikon antarmuka |
| Database & Storage | [Supabase](https://supabase.com/) (`@supabase/supabase-js`) | Data layanan, harga, info bisnis, dan gambar |
| Bahasa | [TypeScript](https://www.typescriptlang.org/) | Type safety |
| Hosting | [Vercel](https://vercel.com/) | Deploy & hosting |

---

## 🔄 Alur Kerja Pelanggan

Berikut alur lengkap pelanggan, mulai dari membuka website hingga cucian selesai diantar kembali:

1. **Membuka website**: pelanggan mengunjungi website Krisna Laundry dan melihat bagian *Hero* beserta tombol **"Lihat Layanan Kami"**.
2. **Melihat daftar layanan**: pada bagian **Layanan**, pelanggan menggeser kartu layanan (Cuci Pakaian, Seprei, Handuk, Selimut, Bed Cover, Sepatu, Boneka, dll.) lengkap dengan deskripsi dan estimasi waktu pengerjaan.
3. **Memilih kategori harga**: pada bagian **Harga**, pelanggan memilih salah satu tab:
   - **Kiloan**: harga dihitung per kilogram.
   - **Satuan**: harga dihitung per item.
   - **Paketan**: harga per paket.
4. **Menentukan jumlah (khusus satuan)**: untuk layanan yang dihitung per item, pelanggan mengisi kolom **jumlah**. Jika jumlah belum diisi, website akan menampilkan peringatan terlebih dahulu.
5. **Menekan tombol "Pesan"**: website otomatis menyusun pesan WhatsApp yang berisi:
   - Nama layanan / paket
   - Tipe layanan (Kiloan / Paketan / Satuan)
   - Harga per unit
   - Estimasi waktu pengerjaan
   - Jumlah item & subtotal (khusus layanan satuan)
6. **Terhubung ke WhatsApp**: WhatsApp terbuka di tab baru (desktop) atau langsung di aplikasi (mobile) dengan pesan yang sudah terisi. Pelanggan cukup menekan **Kirim**.
7. **Konfirmasi dengan pemilik laundry**: pelanggan dan pemilik mendiskusikan detail pesanan serta waktu penjemputan melalui chat WhatsApp.
8. **Penjemputan (pickup)**: cucian dijemput dari lokasi pelanggan sesuai waktu yang disepakati.
9. **Proses pencucian**: cucian diproses sesuai layanan yang dipilih dan estimasi waktu yang tertera.
10. **Pengantaran kembali**: cucian yang sudah bersih, rapi, dan wangi diantar kembali ke pelanggan, dan pembayaran diselesaikan langsung dengan pemilik.

---

## 📁 Struktur Folder

```
KrisnaLaundry/
├── app/
│   ├── layout.tsx            # Layout utama (font, metadata)
│   ├── page.tsx              # Landing page: fetch data Supabase + ISR
│   └── globals.css           # Style global & tema Tailwind
├── components/
│   ├── sections/             # Bagian-bagian landing page
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── Pricing.tsx
│   │   ├── HowToOrder.tsx
│   │   ├── About.tsx
│   │   └── Footer.tsx
│   └── ui/                   # Komponen UI yang dapat digunakan ulang
│       ├── ServiceCard.tsx   # Kartu layanan
│       ├── PricingTable.tsx  # Tabel harga dengan tab & input jumlah
│       └── WhatsAppButton.tsx
├── lib/
│   ├── supabase.ts           # Inisialisasi Supabase client
│   └── wa-template.ts        # Generator URL & template pesan WhatsApp
├── public/                   # Aset statis (logo, ikon)
├── supabase/
│   └── migrations/           # Skrip SQL untuk data layanan & gambar
├── next.config.ts            # Konfigurasi gambar remote & header cache
└── package.json
```

---

## 🗄️ Skema Database

Data website disimpan di **Supabase** dalam tiga tabel berikut.

### Tabel `services`
| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | uuid | Primary key |
| `name` | text | Nama layanan |
| `description` | text | Deskripsi singkat |
| `duration_estimate` | text | Estimasi pengerjaan, contoh: `"1-2 Hari"` |
| `image_url` | text | URL gambar layanan (Supabase Storage) |
| `is_active` | boolean | Tampil / tidak di website |
| `sort_order` | int | Urutan tampil |
| `created_at` | timestamp | Otomatis |

### Tabel `pricing`
| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | uuid | Primary key |
| `service_id` | uuid | FK → `services.id` |
| `package_name` | text | Nama paket (opsional) |
| `pricing_type` | text | `kiloan`, `paketan`, atau `satuan` (untuk filter tab) |
| `price` | numeric | Harga dalam rupiah |
| `unit` | text | Contoh: `"per kg"`, `"per item"`, `"per paket"` |
| `allow_quantity` | boolean | `true` jika menampilkan input jumlah |
| `note` | text | Keterangan tambahan |
| `is_active` | boolean | Tampil / tidak |
| `sort_order` | int | Urutan tampil |

### Tabel `business_info`
| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | uuid | Primary key |
| `key` | text | Kunci unik, contoh: `wa_number` |
| `value` | text | Nilai, contoh: `6281234567890` |
| `label` | text | Label tampilan |

**Relasi:** satu `services` dapat memiliki banyak `pricing` (relasi *one-to-many* melalui `service_id`).

---

## 🚀 Menjalankan Proyek di Lokal

### Prasyarat
- [Node.js](https://nodejs.org/) versi 20 atau lebih baru
- NPM / Yarn / PNPM / Bun
- Proyek [Supabase](https://supabase.com/) dengan tabel sesuai [Skema Database](#-skema-database)

### Langkah-langkah

1. **Clone repositori:**
   ```bash
   git clone <url-repositori>
   cd KrisnaLaundry
   ```

2. **Instal dependensi:**
   ```bash
   npm install
   ```

3. **Buat file `.env.local`** di root proyek dan isi dengan kredensial Supabase Anda:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://<project-id>.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key-anda>
   ```

4. **Siapkan data:** jalankan skrip SQL di folder `supabase/migrations/` melalui **SQL Editor** di dashboard Supabase.

5. **Jalankan development server:**
   ```bash
   npm run dev
   ```

6. **Buka di browser:** kunjungi [http://localhost:3000](http://localhost:3000).

### Perintah Lainnya

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan development server |
| `npm run build` | Membuat build produksi |
| `npm start` | Menjalankan hasil build produksi |
| `npm run lint` | Memeriksa kode dengan ESLint |

---

## 📝 Catatan

- Proyek ini **tidak mencakup** sistem login, payment gateway, maupun admin dashboard.
- Seluruh konversi dan tindak lanjut pesanan dilakukan melalui **WhatsApp**.
- Perubahan data di Supabase akan tampil di website paling lambat **1 jam** kemudian (sesuai pengaturan ISR).
