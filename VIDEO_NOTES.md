# Catatan Alur Video — Web Belajar SD

File ini adalah catatan pegangan untuk sesi AI berikutnya saat bekerja di folder `D:\tes andro\belajar-sd`.

## 1. Alur Utama (Sesuai `BRIEF.md`)
Saat ini `belajar-sd` dirancang sebagai **web statis** (`output: 'static'` di Astro, deploy ke Netlify):
- Video memakai **embed YouTube (`youtube-nocookie.com`)** dengan `rel=0` dari daftar video yang dipilih manual.
- `iframe` memakai `sandbox="allow-scripts allow-same-origin allow-presentation"` agar tidak membuka tab baru (uji dulu di browser apakah video tetap berjalan normal).
- Gunakan **YouTube IFrame API** untuk mendeteksi status jeda/selesai, lalu tutup area player dengan layar milik web sendiri berisi tombol **"Lanjut"**, **"Ulangi"**, dan **"Latihan soal"** agar rekomendasi YouTube tidak muncul.
- Video baru dimuat saat diklik (lazy load).

## 2. Jika Nanti Ingin Mengambil Video dari Web Lain
Jika suatu saat ingin mengambil stream video dari situs lain (seperti arsitektur di `D:\tes andro\cineboxweb`), perhatikan hal berikut:

1. **Butuh Backend / Serverless Function**
   - Web statis murni tidak bisa melakukan scraping HTML/API situs lain yang diblokir CORS atau butuh header khusus (`Referer`, `User-Agent`, `Cookie`).
   - Jika memakai Netlify, perlu menambahkan Netlify Functions (atau mengubah adapter Astro) untuk endpoint pengambil sumber & proxy stream.

2. **Pola dari `D:\tes andro\cineboxweb` (Referensi Kode)**
   Jika dibutuhkan, cek langsung implementasi di proyek sebelah:
   - **Provider / Ekstraksi sumber**: `D:\tes andro\cineboxweb\src\lib\providers\*.js`
     - Gunakan `AbortSignal.timeout(...)`, cache memori dengan TTL, dan deduplikasi request yang sedang berjalan (`in-flight dedupe`) agar tidak memanggil upstream berulang kali.
   - **Pemilihan Direct Play vs Proxy**: `D:\tes andro\cineboxweb\src\lib\playback.js`
     - Jika CDN video mengizinkan akses langsung dari browser (tanpa butuh `Referer`/`Cookie` khusus dan mendukung `Range`), putar langsung di `<video src="...">` agar cepat dan tidak membebani server, dengan fallback otomatis ke proxy jika gagal.
   - **Proxy Stream**: `D:\tes andro\cineboxweb\src\app\api\stream\route.js`
     - Teruskan header `Range` (status `206 Partial Content`) untuk seek cepat.
     - Cache hasil redirect berantai agar permintaan `Range` berikutnya langsung ke URL tujuan.
     - Teruskan `Content-Length` dan `Content-Range` dengan benar, serta hindari buffering seluruh file ke memori.
