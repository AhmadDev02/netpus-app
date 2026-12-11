# NetPus: Aplikasi Perpustakaan Digital

## Ringkasan Proyek

NetPus adalah aplikasi web perpustakaan digital berbasis Single Page Application (SPA) yang dibangun dengan React dan TypeScript. Aplikasi ini membantu pengguna mencari buku, menelusuri rak kategori tematik, melihat daftar terbitan terbaru, dan membaca ringkasan beserta tautan pratinjau resmi buku dari **Google Books API** di balik sistem akun **Firebase Authentication**.

## Deskripsi Detail dan Alur Kerja

Secara arsitektur, NetPus memisahkan lapisan konfigurasi, autentikasi, layanan API, dan antarmuka pengguna:

1. **Autentikasi dan Perlindungan Rute**: Pengguna masuk melalui halaman Login (`/`) atau mendaftar di (`/register`) menggunakan Email/Kata Sandi maupun akun Google. `UserAuthContext` memantau sesi melalui `onAuthStateChanged` dan menangani fallback otomatis dari `signInWithPopup` ke `signInWithRedirect` jika popup diblokir browser. Seluruh halaman katalog dijaga oleh `ProtectedRoute` agar hanya dapat dibuka setelah pengguna terautentikasi.
2. **Pencarian dan Pengambilan Katalog**: Layanan `src/services/booksApi.ts` mengambil data buku dari Google Books Volumes API (`GET /volumes`) menggunakan `axios` dengan dukungan `AbortController`, timeout permintaan, konversi URL sampul ke HTTPS, serta normalisasi metadata agar aman terhadap data buku yang tidak lengkap.
3. **Penelusuran Kategori dan Filter Instan**: Halaman **Beranda** (`/home`) menyediakan pencarian bebas dan topik cepat, **Buku Terbaru** (`/newest`) mengurutkan terbitan terbaru (`orderBy=newest`), **Jenis Buku** (`/jenis-buku`) menampilkan lima rak kategori (Programming, Teknologi, Edukasi, Story & Fiksi, Bacaan Santai), dan **Koleksi** (`/koleksi-buku`) memuat daftar buku belajar. Setiap halaman katalog dilengkapi penyaringan instan di sisi klien serta state Loading, Error, dan Empty yang jelas.
4. **Detail dan Pratinjau Buku**: Memilih **Lihat Detail** pada kartu buku membuka `BookDetailModal` yang menampilkan sampul, penulis, penerbit, tahun terbit, jumlah halaman, kategori, ringkasan, dan tautan eksternal pratinjau ke Google Books.

## Teknologi yang Digunakan

| Kategori | Teknologi | Peran di Proyek |
|---|---|---|
| Antarmuka & Bahasa | React `18.2`, TypeScript `4.7` | Pembangunan komponen UI modular dengan type checking statis |
| Routing | React Router DOM `6.3` | Navigasi SPA, redirect, dan proteksi rute privat/publik |
| Autentikasi | Firebase SDK `9.8` (`firebase/auth`) | Login/Register Email & Password, Google Sign-In, dan reset kata sandi |
| Katalog Buku | Google Books API v1 | Sumber metadata buku, sampul, sinopsis, dan tautan pratinjau |
| HTTP Client | Axios `0.27` | Pengambilan data API dengan timeout, `AbortSignal`, dan pemetaan error |
| Styling & Tipografi | CSS Custom Properties, Google Fonts (`Newsreader`, `Plus Jakarta Sans`) | Tata letak responsif dan sistem desain konsisten tanpa konflik style global |
| Build & Tooling | Create React App (`react-scripts 5.0.1`), ESLint | Kompilasi TypeScript/JS, bundling produksi, dan pembacaan variabel `.env` (`REACT_APP_*`) |
| Deployment | Vercel (`vercel.json`) | Hosting produksi dengan rewrite SPA serta reverse proxy `/__/auth/*` untuk Firebase Auth |

## Fitur Utama

- **Autentikasi Firebase**: Masuk dan daftar dengan Email/Kata Sandi, masuk dengan akun Google, reset kata sandi via email, serta proteksi rute agar halaman katalog hanya diakses oleh pengguna yang sudah login.
- **Pencarian Katalog Buku**: Cari judul, penulis, atau topik langsung di halaman Beranda beserta tombol topik cepat.
- **Buku Terbaru & Koleksi**: Halaman terpisah untuk terbitan terbaru (`orderBy=newest`) dan koleksi buku belajar, lengkap dengan filter instan di halaman.
- **Direktori Jenis Buku**: Lima rak kategori tematik (Programming, Teknologi, Edukasi, Story & Fiksi, dan Bacaan Santai).
- **Detail & Pratinjau Buku**: Modal detail buku yang menampilkan sampul, penulis, penerbit, jumlah halaman, ringkasan, dan tautan pratinjau ke Google Books.

## Struktur Proyek

```text
src/
  config/
    env.ts              # Pembaca variabel lingkungan (.env)
    firebase.ts         # Inisialisasi Firebase App & Auth
  context/
    UserAuthContext.tsx # State sesi login, register, logout, reset password
  data/
    categories.ts       # Daftar kategori rak dan topik pencarian cepat
  services/
    booksApi.ts         # Layanan Google Books API beserta normalisasi & error handling
  types/
    book.ts             # Tipe TypeScript untuk respons dan item buku
  components/
    Books/              # BookCard, BookDetailModal, BookCatalogPage
    Footer/             # Footer beserta tautan privasi & ketentuan
    Icons/              # Ikon SVG ringan
    Layout/             # Kerangka halaman utama
    Navbar/             # Bilah navigasi responsif & menu akun
  pages/
    BukuTerbaru/        # Halaman buku terbaru
    Halaman Utama/      # Beranda pencarian buku
    JenisBuku/          # Halaman direktori kategori
    Kategori/           # Halaman rak berdasarkan kategori
    KoleksiBuku/        # Halaman koleksi belajar
    Legal/              # Halaman Kebijakan Privasi & Ketentuan Penggunaan
    Login/              # Halaman masuk
    Register/           # Halaman daftar akun
    ProtectedRoute.tsx  # Guard rute terproteksi dan rute publik
```

## Prasyarat

- Node.js versi 16 atau lebih baru (disarankan Node.js 18 LTS)
- npm atau yarn
- Proyek Firebase (untuk fitur login dan registrasi)
- API Key Google Books (opsional, untuk kuota permintaan lebih tinggi)

## Cara Clone dan Menjalankan di Tempat Lain

Jangan pernah menyalin atau mempublikasikan file `.env` ke repositori publik. Setiap perangkat atau lingkungan baru harus memakai `.env` sendiri.

1. **Clone repositori**

```bash
git clone <url-repositori-anda>
cd netpus-app
```

2. **Pasang dependensi**

```bash
npm install
```

3. **Buat file `.env` dari template**

```bash
cp .env.example .env
```

4. **Isi variabel di dalam `.env`**

Buka `.env` dan isi nilai dari Firebase Console (`Project Settings` > `General` > `Your apps` > `SDK setup and configuration`) dan Google Cloud Console:

```env
REACT_APP_FIREBASE_API_KEY=<isi_api_key_firebase_anda>
REACT_APP_FIREBASE_AUTH_DOMAIN=<project_id>.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=<project_id>
REACT_APP_FIREBASE_STORAGE_BUCKET=<project_id>.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=<sender_id>
REACT_APP_FIREBASE_APP_ID=<app_id>

# Opsional: kosongkan jika ingin memakai kuota publik Google Books API
REACT_APP_GOOGLE_BOOKS_API_KEY=<isi_google_books_api_key_anda>
```

5. **Siapkan Firebase Authentication di Firebase Console**

- Buka **Authentication** > **Sign-in method**, lalu aktifkan provider **Email/Password** dan **Google**.
- Buka **Authentication** > **Settings** > **Authorized domains**, pastikan `localhost` (untuk pengembangan lokal) serta domain produksi Anda sudah terdaftar.

6. **Jalankan aplikasi**

```bash
npm start
```

Buka [http://localhost:3000](http://localhost:3000) di browser. Untuk membuat build produksi, jalankan:

```bash
npm run build
```

## Deploy ke Vercel

1. Hubungkan repositori ke proyek baru di Vercel.
2. Buka **Project Settings** > **Environment Variables**, lalu masukkan semua variabel yang sama seperti di `.env` (`REACT_APP_FIREBASE_API_KEY`, `REACT_APP_FIREBASE_AUTH_DOMAIN`, `REACT_APP_FIREBASE_PROJECT_ID`, `REACT_APP_FIREBASE_STORAGE_BUCKET`, `REACT_APP_FIREBASE_MESSAGING_SENDER_ID`, `REACT_APP_FIREBASE_APP_ID`, dan opsional `REACT_APP_GOOGLE_BOOKS_API_KEY`) karena `.env` lokal tidak ikut terunggah ke Git.
3. Untuk menghindari pemblokiran third-party cookie Chrome saat login Google di Vercel, isi `REACT_APP_FIREBASE_AUTH_DOMAIN` di Vercel dengan domain Vercel Anda (misalnya `nama-app.vercel.app`), sesuaikan tujuan `/__/auth/(.*)` di `vercel.json` ke `<project_id>.firebaseapp.com`, dan tambahkan `https://<domain-vercel-anda>/__/auth/handler` ke **Authorized redirect URIs** pada OAuth Client di Google Cloud Console.
4. File `vercel.json` juga menangani rewrite rute SPA React Router agar halaman seperti `/home` atau `/jenis-buku` tidak 404 saat di-refresh.
5. Pastikan domain Vercel Anda sudah ditambahkan di **Firebase Console** > **Authentication** > **Settings** > **Authorized domains**.

## Cara Penggunaan Aplikasi

1. **Daftar atau Masuk**: Buka halaman awal (`/`). Pilih **Buat Akun Baru** di halaman `/register` atau gunakan tombol **Masuk dengan Google**. Jika lupa kata sandi, masukkan email Anda lalu klik **Lupa kata sandi?**.
2. **Mencari Buku**: Di halaman **Beranda**, ketik judul, penulis, atau topik di kolom pencarian lalu tekan Enter atau klik **Cari Buku**. Anda juga dapat memilih salah satu tombol topik cepat.
3. **Menelusuri Rak & Koleksi**: Gunakan menu navigasi **Buku Terbaru**, **Jenis Buku**, atau **Koleksi** untuk melihat daftar buku berdasarkan kategori tertentu. Gunakan kolom filter di halaman katalog untuk menyaring hasil yang sudah dimuat.
4. **Membaca Ringkasan & Pratinjau**: Klik **Lihat Detail** pada kartu buku mana saja untuk membuka jendela ringkasan lengkap dan tautan **Buka Pratinjau di Google Books** (tekan `Escape` atau tombol tutup untuk kembali).
5. **Keluar**: Klik nama atau avatar Anda di pojok kanan atas bilah navigasi, lalu pilih **Keluar dari Akun**.

## Catatan Keamanan

- File `.env` sudah dimasukkan ke `.gitignore` agar tidak ikut terunggah saat `git push`.
- Jika Anda pernah meng-commit API key ke riwayat Git sebelum pembaruan ini, segera buat ulang (rotate) key tersebut di Google Cloud Console / Firebase Console dan batasi HTTP referrer-nya hanya ke domain aplikasi Anda.
