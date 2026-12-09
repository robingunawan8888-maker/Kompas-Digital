# KOMPAS Digital – Sistem Pendaftaran Anggota Organisasi Mahasiswa

Website statis untuk memperkenalkan organisasi mahasiswa dan menerima pendaftaran anggota baru secara online.
"KOMPAS Digital" adalah nama contoh; ganti teks di `index.html` sesuai organisasi Anda.

## Tujuan
- Memperkenalkan profil, kegiatan, dan tujuan organisasi.
- Mempermudah calon anggota mendaftar tanpa formulir kertas.
- Memastikan data pendaftar lengkap dan benar sejak diisi.

## Fitur
- Halaman utama: profil, kegiatan, tujuan, dan ringkasan organisasi.
- Formulir: nama lengkap, NIM, email, program studi, alasan bergabung.
- Validasi: semua kolom wajib; email berformat benar; NIM 8–12 digit dan tidak boleh ganda; alasan minimal 20 karakter.
- Pesan galat per kolom, penghitung karakter, dan notifikasi (modal) saat berhasil.
- Data tersimpan di `localStorage` browser (simulasi database).
- Responsif untuk komputer, tablet, dan smartphone; menu hamburger di layar kecil.
- Aksesibilitas dasar: label formulir, fokus terlihat, tautan lompat, mendukung `prefers-reduced-motion`.

## Teknologi
HTML5, CSS3 (Grid, Flexbox, variabel CSS, media query), JavaScript ES6 (tanpa framework), Google Fonts, GitHub Pages.

## Struktur Berkas
```
pendaftaran-anggota/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Wireframe
```
DESKTOP                                   MOBILE
+--------------------------------------+  +----------------+
| Logo      Tentang Kegiatan Tujuan [Daftar]| | Logo      [☰]  |
+--------------------------------------+  +----------------+
| HERO: judul + deskripsi   | Statistik|  | HERO: judul    |
| [Daftar] [Lihat kegiatan] |          |  | [Daftar]       |
+--------------------------------------+  | Statistik      |
| PROFIL (teks)      | Fakta singkat   |  +----------------+
+--------------------------------------+  | Profil         |
| KEGIATAN: [kartu][kartu][kartu][kartu]|  | Fakta          |
+--------------------------------------+  | Kegiatan (1 kol)|
| TUJUAN: daftar 1-4                   |  | Tujuan         |
+--------------------------------------+  | Formulir       |
| Penjelasan  | FORMULIR PENDAFTARAN   |  | Footer         |
|             | [Kirim] [Kosongkan]    |  +----------------+
+--------------------------------------+
| Footer                               |
+--------------------------------------+
```

## Cara Menjalankan
**Lokal:** unduh/clone repository, lalu buka `index.html` di browser. Tidak perlu instalasi.
Opsional: `python -m http.server 8000` lalu buka `http://localhost:8000`.

## Deployment ke GitHub Pages
1. Buat repository baru di GitHub, misalnya `pendaftaran-anggota` (publik).
2. Unggah seluruh berkas, atau lewat terminal:
   ```bash
   git init
   git add .
   git commit -m "Versi awal website pendaftaran anggota"
   git branch -M main
   git remote add origin https://github.com/USERNAME/pendaftaran-anggota.git
   git push -u origin main
   ```
3. Di repository buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
5. Tunggu 1–3 menit; alamat situs: `https://USERNAME.github.io/pendaftaran-anggota/`.

## Rencana dan Hasil Pengujian
Logika validasi (email, NIM, nama) sudah diuji dengan skrip. Centang ☐ setelah Anda mencoba tiap skenario di browser (Chrome DevTools → mode perangkat untuk uji responsif).
| No | Fitur | Skenario | Hasil yang diharapkan | Status uji |
|----|-------|----------|-----------------------|--------|
| 1 | Navigasi | Klik menu Tentang/Kegiatan/Tujuan/Daftar | Halaman bergulir ke bagian terkait | ☐ |
| 2 | Menu mobile | Lebar < 860px, klik ☰ | Menu terbuka/tertutup; menutup setelah memilih | ☐ |
| 3 | Kolom wajib | Kirim formulir kosong | Lima pesan galat, fokus ke kolom pertama yang salah | ☐ |
| 4 | Format email | Isi `budi@` atau `budi.com` | Pesan format email salah | ☐ |
| 5 | Format email valid | Isi `budi@kampus.ac.id` | Kolom valid | ☐ |
| 6 | NIM | Isi `abc` / `123` | Pesan harus 8–12 digit angka | ☐ |
| 7 | Nama | Isi `Budi123` | Pesan hanya huruf | ☐ |
| 8 | Alasan | Isi kurang dari 20 karakter | Pesan minimal 20 karakter | ☐ |
| 9 | Pendaftaran sukses | Isi semua data valid, kirim | Modal sukses, formulir dikosongkan, data tersimpan | ☐ |
| 10 | NIM ganda | Daftar ulang dengan NIM sama | Pesan NIM sudah terdaftar | ☐ |
| 11 | Tombol Kosongkan | Isi sebagian, klik Kosongkan | Semua isian dan pesan galat hilang | ☐ |
| 12 | Modal | Tekan Esc / klik latar / Tutup | Modal tertutup | ☐ |
| 13 | Responsif | Lebar 1280, 768, 375 px | Tata letak menyesuaikan, tanpa gulir horizontal | ☐ |

## Pengembangan Lanjutan
Menyambungkan formulir ke backend atau layanan seperti Google Sheets / Formspree agar data terkirim ke pengurus, serta menambah halaman admin.

## Lisensi
Bebas dipakai untuk keperluan pembelajaran.
