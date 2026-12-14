# Belajar Yuk! - Web Belajar SD

Web statis untuk belajar anak SD: pilih kelas, mata pelajaran, lalu bab. Setiap bab berisi video, rangkuman bergambar, buku, dan latihan soal yang dinilai otomatis. Tanpa login, tanpa iklan, dan tanpa tautan keluar.

Dibuat dengan Astro, TypeScript, dan Tailwind CSS. Hasil build berupa file statis di folder `dist/`, siap di-deploy ke Netlify.

## Status Konten

| Kelas | Pelajaran | Bab | Rangkuman | Soal | Video | Buku |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Matematika | Bab 1: Bilangan 1 sampai 10 | Ada + ilustrasi | 10 soal | BELUM DIISI | BELUM DIISI |
| 1 | Matematika | Bab 2: Penjumlahan dan Pengurangan sampai 10 | Ada + ilustrasi | 10 soal | BELUM DIISI | BELUM DIISI |
| 1-6 | Pelajaran lain | Belum ada bab | - | - | - | - |

Contoh halaman bab yang sudah jadi: `/kelas/1/matematika/bab-1/`.

## Menjalankan Proyek

```powershell
npm install
npm run dev      # server pengembangan lokal
npm run build    # cek konten + hasil statis ke folder dist/
npm run preview  # pratinjau hasil build
```

Build akan gagal kalau ada data bab yang tidak sesuai format (misalnya jawaban benar di luar jumlah pilihan). Build tidak bisa memeriksa apakah kunci jawaban benar secara akademis, jadi itu tetap harus dicek manual.

## Alur Halaman

- `/` - beranda, pilih kelas, kotak pencarian, dan kartu "Lanjutkan belajar".
- `/kelas/[kelas]/` - daftar mata pelajaran.
- `/kelas/[kelas]/[pelajaran]/` - daftar bab.
- `/kelas/[kelas]/[pelajaran]/[bab]/` - video, rangkuman, buku, dan latihan soal.
- `/cari?q=kata-kunci` - hasil pencarian.
- Halaman 404 otomatis untuk alamat yang salah.

Pencarian mencocokkan judul bab, deskripsi, nama pelajaran, kelas, dan nomor bab. Kelas terakhir yang dibuka diingat lewat `localStorage` browser dan ditampilkan di beranda.

## Menambah atau Mengubah Materi

### 1. Lokasi file bab

Satu bab = satu file JSON di:

```text
src/content/chapters/kelas-<kelas>/<pelajaran>/<slug>.json
```

Contoh: `src/content/chapters/kelas-1/matematika/bab-1.json`.

Halaman dan tautan dibuat otomatis dari isi file. Setelah menambah file, kelas, pelajaran, daftar bab, pencarian, dan jumlah bab di beranda ikut diperbarui tanpa mengubah halaman lain.

Nilai `<pelajaran>` yang dikenal:

```text
bahasa-indonesia
matematika
pendidikan-pancasila
ipas              (mulai kelas 3)
bahasa-inggris    (mulai kelas 3)
```

### 2. Contoh data bab

```json
{
  "grade": 1,
  "subjectId": "matematika",
  "slug": "bab-3",
  "number": 3,
  "title": "Judul bab",
  "description": "Satu kalimat tentang isi bab.",
  "video": {
    "youtubeId": null,
    "title": "Judul video (opsional)"
  },
  "book": {
    "title": null,
    "pdfPath": null,
    "source": "SIBI (opsional)"
  },
  "summary": [
    {
      "type": "paragraph",
      "text": "Penjelasan singkat untuk anak."
    }
  ],
  "questions": [
    {
      "id": "b3-q1",
      "question": "Pertanyaan pertama",
      "options": ["Pilihan A", "Pilihan B", "Pilihan C"],
      "correctIndex": 1,
      "explanation": "Penjelasan mengapa jawabannya B."
    }
  ]
}
```

Aturan penting:

- `grade` harus 1-6 dan cocok dengan folder kelas.
- `number` menentukan urutan bab. Jangan ada nomor kembar dalam satu pelajaran.
- `slug` dipakai di alamat halaman. Buat unik dan tanpa spasi, misalnya `bab-3`.
- `video.youtubeId` dan `book.pdfPath` diisi `null` kalau belum ada. Web akan menampilkan tanda **BELUM DIISI**.
- Jangan mengarang tautan video atau buku. Isi hanya yang sudah dipilih dan dicek.

### 3. Menambah video

Isi `video.youtubeId` dengan ID video, bukan alamat lengkap.

```json
"video": {
  "youtubeId": "ID_VIDEO_YANG_SUDAH_DICEK",
  "title": "Video belajar tentang ..."
}
```

Ambil ID dari alamat seperti:

```text
https://www.youtube.com/watch?v=ID_VIDEO
```

maka ID-nya adalah bagian setelah `v=`.

Perilaku pemutar:

- Video dimuat hanya setelah tombol **Putar video** diklik.
- Embed memakai `youtube-nocookie.com`, `rel=0`, dan iframe `sandbox`, supaya tidak membuka tab baru.
- Saat video dijeda atau selesai, layar web sendiri menutup area video. Tombolnya: **Lanjut**, **Ulangi**, dan **Latihan soal**. Saran video YouTube tidak terlihat.
- Setelah selesai, tombol **Lanjut** mengarah ke rangkuman. **Ulangi** memutar video dari awal.

Cek sebelum build:

1. Klik **Putar video**, pastikan video bisa diputar di dalam web.
2. Jeda video, pastikan layar jeda muncul dan video tidak bisa membuka tab baru.
3. Coba tombol **Lanjut**, **Ulangi**, dan **Latihan soal**.
4. Pastikan video tidak memakai setelan yang melarang embed.

### 4. Menambah buku

1. Pastikan buku boleh dipakai dan disimpan. Cek izin di dalam buku atau di laman resmi penerbit/sumber.
2. Simpan PDF terkompresi di `public/books/`, misalnya:

```text
public/books/kelas-1/matematika/bab-1.pdf
```

3. Isi data buku:

```json
"book": {
  "title": "Matematika untuk SD Kelas 1",
  "pdfPath": "/books/kelas-1/matematika/bab-1.pdf",
  "source": "SIBI - Buku Sekolah Elektronik"
}
```

Buku dibaca di dalam web memakai PDF.js. File PDF baru diunduh saat tombol **Buka buku** diklik, lalu ditampilkan per halaman dengan tombol halaman sebelumnya/berikutnya. Tidak ada tautan keluar.

Tips kompresi: targetkan ukuran file yang nyaman untuk HP, misalnya di bawah 15 MB, tetapi teks tetap tajam. Kalau memakai Ghostscript:

```powershell
gswin64c -sDEVICE=pdfwrite -dCompatibilityLevel=1.5 -dPDFSETTINGS=/ebook -dNOPAUSE -dQUIET -dBATCH -sOutputFile="public/books/kelas-1/matematika/bab-1.pdf" "file-asli.pdf"
```

Cek sebelum build: buka buku, pindah halaman, dan pastikan teks serta gambar masih terbaca di layar HP.

### 5. Menambah soal latihan

Setiap soal punya bentuk:

```json
{
  "id": "b3-q1",
  "question": "2 + 3 = ...",
  "options": ["4", "5", "6"],
  "correctIndex": 1,
  "explanation": "2 ditambah 3 sama dengan 5."
}
```

- `options` berisi 2-4 pilihan.
- `correctIndex` dimulai dari 0. Pada contoh di atas, jawaban benar adalah pilihan kedua (`5`), jadi nilainya `1`.
- `explanation` wajib diisi. Penjelasan ini muncul setelah anak menjawab, baik jawabannya benar maupun salah.
- `id` harus unik di dalam satu bab.
- Usahakan 10 soal per bab. Jumlah soal otomatis tampil di kartu bab dan halaman latihan.
- Periksa ulang semua kunci jawaban secara manual sebelum build.

Cara kerja latihan: soal tampil satu per satu, jawaban langsung dinilai, anak melihat penjelasan, lalu lanjut ke soal berikutnya. Di akhir muncul skor dan tombol **Coba lagi**.

### 6. Rangkuman dan ilustrasi

`summary` adalah daftar blok. Jenis blok yang didukung:

| `type` | Isi |
| --- | --- |
| `paragraph` | `text` |
| `heading` | `text` |
| `list` | `items` (array teks) |
| `example` | `title`, `text` |
| `tip` | `text` |
| `image` | `src`, `alt`, `caption` (opsional) |

Contoh blok gambar:

```json
{
  "type": "image",
  "src": "/images/kelas-1/matematika/bilangan-1-10.svg",
  "alt": "Deretan angka 1 sampai 10 dalam lingkaran warna-warni",
  "caption": "Makin ke kanan, angkanya makin besar."
}
```

Simpan gambar di `public/images/...`. Gambar SVG disarankan supaya tajam dan ringan. Selalu isi `alt` dengan deskripsi yang jelas. Untuk ilustrasi yang berisi teks, gunakan font besar karena di HP gambar ditampilkan kecil; lebih baik letakkan penjelasan penting di `caption`, bukan di dalam gambar.

### 7. Menambah kelas atau pelajaran

Daftar kelas dan pelajaran ada di `src/data/curriculum.ts`:

- Kelas 1-6 sudah tersedia.
- IPAS dan Bahasa Inggris baru muncul mulai kelas 3.
- Menambah bab cukup dengan menambah file JSON; halaman baru otomatis dibuat.

Menambah pelajaran baru memerlukan perubahan tipe `SubjectId`, data `SUBJECTS`, `SUBJECT_ORDER`, skema `subjectId` di `src/content.config.ts`, dan folder kontennya.

## Struktur Folder

```text
src/
  components/        komponen UI (video, PDF.js, kuis, kartu bab, ikon, maskot)
  content/chapters/  data bab dalam JSON
  data/              kurikulum, tipe data, dan helper konten
  layouts/           layout dasar
  pages/             halaman beranda, kelas, pelajaran, bab, cari, 404
  styles/            tema Tailwind CSS
public/
  books/             file PDF buku
  images/            gambar rangkuman
```

## Deploy ke Netlify

1. Jalankan `npm run build` dan pastikan tidak ada error.
2. Hubungkan repositori ke Netlify. Pengaturan sudah ada di `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Setelah deploy, cek beberapa halaman di HP: beranda, satu bab, latihan soal, pencarian, dan 404.

## Sebelum Menganggap Materi Selesai

- Semua video dan buku yang masih `null` akan tampil **BELUM DIISI**.
- Jangan menambahkan video atau PDF tanpa izin dan tanpa pengecekan.
- Cek ulang setiap kunci jawaban.
- Jalankan build, buka di tampilan HP, dan coba latihan soal sampai muncul skor.
- Uji tombol jeda/selesai video dan pembaca buku setelah kontennya diisi.
