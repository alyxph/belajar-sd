# Brief: Web Belajar SD untuk Adikku

## Tujuan
Web statis untuk satu anak SD (adikku) supaya bisa mencari dan mempelajari materi sendiri tanpa terdistraksi YouTube. Semua yang dibutuhkan harus tersedia di dalam web ini. Pemakaian pribadi, tanpa login, tanpa admin, tanpa database, tanpa iklan.

## Struktur dan tampilan
Pilih kelas (1-6), mata pelajaran, lalu bab. Ikuti Kurikulum Merdeka: Bahasa Indonesia, Matematika, Pendidikan Pancasila, IPAS (mulai kelas 3), Bahasa Inggris (mulai kelas 3). Ada kotak pencarian. Kelas terakhir yang dibuka diingat. Tombol besar, teks sederhana, warna cerah, nyaman di HP.

Tiap bab berisi video, rangkuman singkat bergambar, buku, dan latihan soal yang dinilai otomatis dengan penjelasan serta tombol coba lagi.

## Video
Sematkan YouTube lewat youtube-nocookie.com dengan rel=0. Kurangi pintu keluar:
- Pasang iframe dengan sandbox="allow-scripts allow-same-origin allow-presentation" supaya tidak bisa membuka tab baru. Tes apakah video tetap jalan.
- Saat video dijeda atau selesai (YouTube IFrame API), tutup dengan layar milik web ini berisi tombol "Lanjut", "Ulangi", dan "Latihan soal", agar saran video tidak terlihat.

Hanya pakai video yang sudah kupilih. Jangan tampilkan pencarian YouTube.

## Buku
Dibaca di dalam web dengan PDF.js, tanpa tautan ke web lain. Utamakan buku dari SIBI. Cek izin di dalam buku sebelum menyimpan filenya di proyek. Kompres supaya ringan.

## Teknis
Astro, TypeScript, Tailwind CSS. Keluaran statis, hosting Netlify paket gratis. Semua konten disimpan sebagai file JSON/Markdown di proyek, dengan panduan singkat cara menambah video, buku, dan soal. Video dan PDF baru dimuat saat diklik.

## Cara kerja
Tunjukkan rencana dulu dan tunggu persetujuanku. Mulai dari satu kelas, Matematika, 2 bab, 10 soal per bab, sampai jalan penuh. Baru tambah yang lain.

Jangan mengarang tautan video atau buku. Yang belum dicek beri tanda "BELUM DIISI". Periksa ulang semua kunci jawaban. Di akhir tiap tahap, jalankan build, tes di tampilan HP, dan laporkan apa yang sudah dan belum jadi.
