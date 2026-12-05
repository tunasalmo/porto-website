# PRD: Website Portofolio Saddam Muhammad

Versi 1.0 | Desember 2026 | Pemilik produk: Saddam Muhammad

## 1. Ringkasan

Website portofolio satu halaman (dengan halaman detail per proyek) untuk memperkenalkan Saddam Muhammad, lulusan baru Teknik Informatika Universitas Pamulang (IPK 3,6), kepada recruiter dan hiring manager di bidang IT support, web development, dan data/administrasi di Indonesia dan Singapore. Situs ini menggantikan kebiasaan membuka empat repo GitHub satu per satu dengan satu link yang menampilkan semua proyek secara rapi, dengan bukti hasil yang konkret.

Desain harus terasa dibuat oleh manusia yang punya selera: editorial, tenang, tegas, dan spesifik. Animasi dipakai untuk memperjelas hierarki dan memberi rasa kualitas, bukan untuk pamer.

## 2. Tujuan dan Metrik Keberhasilan

| Tujuan | Ukuran |
| --- | --- |
| Recruiter memahami profil dalam 30 detik | Hero, headline, dan 4 proyek terlihat tanpa klik |
| Recruiter membuka minimal satu proyek | Klik ke detail proyek atau repo GitHub |
| Recruiter menghubungi atau mengunduh CV | Klik tombol Download CV atau email |
| Situs cepat dan stabil | Lighthouse Performance, Accessibility, Best Practices, SEO masing-masing di atas 90 (mobile) |
| Gerak terasa halus | Animasi berjalan 60 fps di laptop menengah; tidak ada lonjakan layout |

## 3. Pengguna Sasaran

1. **Recruiter/HR** yang menyaring puluhan kandidat. Mereka butuh ringkasan cepat, bahasa jelas, dan link CV.
2. **Hiring manager teknis** yang ingin melihat kualitas proyek, teknologi, dan bukti (tes, angka, kode).
3. **Dosen, teman, dan komunitas** sebagai pengunjung sekunder.

Perangkat: sekitar separuh pengunjung diperkirakan membuka dari ponsel (link dari WhatsApp atau LinkedIn). Mobile bukan versi kelas dua.

## 4. Ruang Lingkup

**Termasuk (v1)**
- Halaman utama dengan 6 bagian (lihat bagian 6)
- 4 halaman detail proyek dengan transisi antarhalaman
- Animasi scroll, hover, kursor kustom, dan transisi halaman
- Responsif (360 px sampai 1920 px), dukungan keyboard, dan reduced motion
- Tombol unduh CV (PDF) dan link ke GitHub, LinkedIn, email
- SEO dasar, Open Graph image, favicon

**Tidak termasuk (v1)**
- Blog, CMS, login, atau database
- Toggle dark mode dan multi-bahasa (v1 hanya bahasa Inggris)
- Backend formulir kontak (v1 memakai `mailto:`)
- Analitik berbasis cookie

## 5. Arah Desain (Anti "AI Slop")

### 5.1 Prinsip

1. **Editorial, bukan template.** Rasa majalah teknologi: tipografi besar, ruang kosong, garis tipis, grid terlihat.
2. **Satu aksen warna saja.** Warna lain adalah netral hangat.
3. **Spesifik, bukan generik.** Setiap kalimat berisi fakta (angka, nama teknologi, hasil), bukan klaim kosong.
4. **Gerak punya alasan.** Setiap animasi menjelaskan sesuatu: urutan baca, status interaktif, atau hubungan antarelemen.
5. **Konten adalah hero.** Screenshot aplikasi asli dan angka asli lebih penting daripada dekorasi.

### 5.2 Daftar Larangan

Situs dianggap gagal desain jika memuat salah satu dari ini:
- Gradien ungu-biru atau pink-ungu, blob warna blur, atau orb bercahaya di latar
- Glassmorphism berlebihan, kartu dengan bayangan neon, atau border gradien
- Emoji sebagai ikon, ikon generik bergaya stok di tiap kartu
- Kalimat klise: "crafting digital experiences", "passionate developer", "turning ideas into reality", "let's build something amazing"
- Tiga kartu fitur berukuran sama dengan ikon di atasnya sebagai pola utama
- Font default sistem tanpa pemilihan, atau satu font untuk semuanya
- Partikel melayang, efek ketik berulang, atau animasi yang berjalan terus tanpa henti di latar
- Mockup perangkat stok dan gambar placeholder yang tertinggal
- Rata tengah untuk semua teks

### 5.3 Tipografi

| Peran | Font | Catatan |
| --- | --- | --- |
| Display (judul besar) | Instrument Serif | Ukuran besar, tracking rapat, boleh italic untuk penekanan satu kata |
| Teks dan UI | Geist | Berat 400 dan 500; baris 1,55 untuk paragraf |
| Label, angka, metadata | Geist Mono | Huruf kapital kecil, tracking lebar, untuk indeks seperti 01, 02 |

Font di-host sendiri (paket fontsource), `font-display: swap`, hanya subset Latin. Skala fluid dengan `clamp()`: hero 56 sampai 160 px, judul bagian 40 sampai 88 px, teks 16 sampai 18 px.

### 5.4 Warna

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `--bone` | `#F2EFE8` | Latar utama |
| `--ink` | `#121212` | Teks utama, latar bagian kontak (dibalik) |
| `--stone` | `#6B675E` | Teks sekunder, metadata |
| `--line` | `rgba(18,18,18,0.14)` | Garis pemisah 1 px |
| `--signal` | `#FF4D1C` | Satu-satunya aksen: kursor aktif, indikator, garis progres |

Aturan kontras: teks tidak boleh memakai `--signal` di atas `--bone` (rasio kontras terlalu rendah untuk teks kecil). Aksen hanya untuk elemen besar atau non-teks. Semua teks isi lulus rasio 4,5:1.

### 5.5 Layout dan Komposisi

- Grid 12 kolom dengan margin sisi 24 px (mobile) sampai 64 px (desktop); lebar maksimum konten 1440 px.
- Garis horizontal tipis sebagai pemisah bagian, dengan label indeks di kiri (`01 / About`).
- Komposisi asimetris: judul besar rata kiri, teks pendukung di kolom sempit sebelah kanan.
- Gambar proyek memakai rasio tetap (16:10), sudut sedikit membulat (4 px), tanpa bayangan tebal.
- Jarak vertikal antarbagian besar dan konsisten (kelipatan 8 px).

## 6. Struktur Halaman dan Konten

| # | Bagian | Isi | Catatan |
| --- | --- | --- | --- |
| 0 | Navigasi | Nama (kiri), Work, About, Experience, Contact (kanan), tombol CV | Sembunyi saat scroll turun, muncul saat scroll naik |
| 1 | Hero | Headline besar, satu kalimat pendukung, status "Open to work" dengan titik aksen, tombol ke Work dan Download CV | Marquee skills di dasar hero |
| 2 | Selected Work | Daftar 4 proyek (nomor, nama, teknologi, tahun) | Daftar baris besar; hover menampilkan pratinjau gambar |
| 3 | About | Paragraf pendek tentang cara kerja dan latar belakang (termasuk pengalaman gudang) | Teks muncul kata per kata mengikuti scroll |
| 4 | Skills | Kelompok: Web and Backend, Data and Database, Office and Documentation, Networking | Daftar teks bersih, bukan awan logo |
| 5 | Experience dan Education | Garis waktu: Picker/Packer, Flyering, Helper, S1 Informatika, sertifikat | Garis waktu tergambar saat scroll |
| 6 | Contact | Email besar, GitHub, LinkedIn, Download CV | Latar `--ink`, footer terungkap |

### Contoh Arah Teks (boleh disesuaikan, tetap spesifik)

- **Headline hero:** "I build web apps that handle data, money, and orders."
- **Pendukung:** "Informatics Engineering graduate from Universitas Pamulang. Four shipped projects with Laravel, Vue, Next.js, and PostgreSQL. Open to junior web, IT support, and data roles."
- **About:** menyebut proyek skripsi, pengalaman gudang yang melatih akurasi, dan cara kerja yang teliti. Tanpa kata sifat kosong.

Nomor telepon tidak ditampilkan di situs publik.

## 7. Spesifikasi Animasi dan Interaksi

### 7.1 Prinsip Gerak

- Easing utama: `cubic-bezier(0.16, 1, 0.3, 1)` (keluar cepat, berhenti halus). Durasi masuk 0,6 sampai 1,0 detik; durasi hover 0,2 sampai 0,35 detik.
- Hanya menganimasikan `transform` dan `opacity` (dan `clip-path` untuk topeng). Tidak menganimasikan `width`, `height`, `top`, atau `left`.
- Animasi masuk berjalan sekali per elemen (kecuali yang terkait langsung dengan scroll).
- Stagger kecil (0,06 sampai 0,1 detik) agar urutan baca terasa.
- Tidak ada gerak yang berjalan terus tanpa interaksi, kecuali marquee skills yang bisa dijeda.

### 7.2 Katalog Animasi

| # | Elemen | Pemicu | Perilaku |
| --- | --- | --- | --- |
| A1 | Preloader | Muat pertama | Nama dan penghitung 0 sampai 100, lalu tirai naik. Maksimum 1,2 detik; dilewati pada kunjungan berikutnya dalam sesi yang sama |
| A2 | Headline hero | Setelah preloader | Per baris, topeng `overflow: hidden`, teks naik dari 110% ke 0, stagger 0,08 detik |
| A3 | Marquee skills | Selalu (bisa dijeda) | Bergerak lambat; kecepatan bertambah tipis mengikuti kecepatan scroll; berhenti saat hover |
| A4 | Progress scroll | Scroll | Garis 2 px `--signal` di atas layar, panjang mengikuti progres halaman |
| A5 | Judul bagian | Masuk viewport | Topeng naik per baris; label indeks (`01 / Work`) muncul dari samping |
| A6 | Daftar proyek | Hover baris | Baris lain meredup ke 40%, baris aktif bergeser 12 px ke kanan, panah berputar 45 derajat; pratinjau gambar mengikuti kursor dengan lerp (0,12) dan sedikit rotasi sesuai kecepatan gerak |
| A7 | Pratinjau gambar | Hover baris | Muncul dengan skala 0,9 ke 1 dan `clip-path` terbuka; hilang saat kursor keluar |
| A8 | Teks About | Scroll | Opasitas tiap kata naik dari 0,15 ke 1 secara berurutan mengikuti progres scroll |
| A9 | Angka hasil | Masuk viewport | Penghitung naik dari 0 ke nilai akhir (misalnya 214, 30, 90) selama 1,2 detik, easing keluar |
| A10 | Garis waktu | Scroll | Garis vertikal tergambar (`pathLength`); setiap entri muncul saat garis mencapainya |
| A11 | Tombol | Hover | Efek magnetik (maksimum 12 px), lapisan isi menyapu dari bawah, panah bergeser |
| A12 | Link navigasi | Hover | Teks berganti vertikal (dua salinan teks bergulir), tanpa perubahan lebar |
| A13 | Bar navigasi | Scroll | Sembunyi saat scroll turun lebih dari 80 px, muncul saat scroll naik |
| A14 | Transisi halaman | Klik proyek | Judul dan gambar utama berpindah ke halaman detail (shared element, `layoutId`), sisanya memudar; kembali ke posisi scroll awal |
| A15 | Gambar di halaman detail | Scroll | Paralaks ringan (maksimum 40 px) dan topeng terbuka saat masuk |
| A16 | Email kontak | Hover | Huruf bergeser bergantian ke atas dengan stagger kecil, garis bawah menyapu |
| A17 | Footer | Scroll akhir | Bagian kontak naik menutupi halaman, footer terungkap di bawahnya (efek tirai) |

### 7.3 Kursor Kustom

Komponen: titik kecil 8 px (mengikuti langsung) dan cincin 36 px (mengikuti dengan lerp 0,15). Memakai `mix-blend-mode: difference` agar terbaca di latar terang maupun gelap.

| Keadaan | Perilaku kursor |
| --- | --- |
| Default | Titik dan cincin netral |
| Di atas link atau tombol | Cincin membesar 1,6x, titik menghilang, tombol tertarik magnetik |
| Di atas baris atau kartu proyek | Cincin menjadi lingkaran isi `--signal` 88 px dengan label "View" |
| Di atas tautan eksternal (GitHub, LinkedIn) | Label "Open" dengan panah |
| Di atas teks yang bisa dipilih | Cincin menipis menjadi garis vertikal |
| Saat klik | Cincin mengecil 0,85x selama 150 ms |

Ketentuan: kursor kustom hanya aktif pada perangkat dengan `(pointer: fine)` dan tidak mengaktifkan `prefers-reduced-motion`. Pada perangkat sentuh dan reduced motion, kursor asli dipakai. Kursor tidak boleh menyembunyikan fungsi bawaan (fokus, seleksi teks).

### 7.4 Reduced Motion dan Perangkat Sentuh

- `prefers-reduced-motion: reduce`: smooth scroll dimatikan, paralaks, marquee, kursor kustom, dan magnetik dimatikan; semua animasi masuk diganti memudar maksimum 200 ms.
- Perangkat sentuh: tidak ada hover atau kursor; pratinjau gambar diganti kartu proyek bertumpuk dengan gambar yang terlihat; animasi scroll tetap dipakai tetapi disederhanakan.
- Semua konten harus tetap terbaca jika JavaScript animasi gagal dimuat.

## 8. Konten Proyek

Semua angka berasal dari repo asli. Tidak boleh ada angka baru yang tidak bisa diverifikasi.

### 01 Barengan: Shared Finance App
- **Masalah:** patungan, iuran, dan kas kelompok sering dicatat lewat chat sehingga sulit diaudit.
- **Solusi:** aplikasi pencatatan keuangan bersama dengan saldo real-time, ledger append-only (koreksi lewat reversal), verifikasi silang antaranggota, dan rekomendasi pelunasan.
- **Bukti:** 30 tes unit (Vitest), tes database (pgTAP), aturan keuangan dijaga di database (Row Level Security, fungsi PostgreSQL atomik dengan idempotency key).
- **Teknologi:** Next.js 14, TypeScript, Tailwind CSS, Supabase (PostgreSQL, Auth, Storage, Realtime), Zod.
- **Link:** github.com/tunasalmo/barengan

### 02 IDE Segar: Sales Prediction Dashboard
- **Masalah:** pemilik usaha percetakan sulit menentukan produk mana yang perlu distok lebih dulu.
- **Solusi:** dashboard yang memprediksi permintaan 90 hari per produk dengan regresi linier mingguan, memberi label prioritas stok, dan menampilkan akurasi model.
- **Bukti:** 214 invoice penjualan, evaluasi pada data uji 4 minggu (MAE, RMSE, MAPE), prediksi otomatis mingguan.
- **Teknologi:** Laravel 12, Vue 3, Inertia.js, MySQL, Chart.js.
- **Link:** github.com/tunasalmo/ide-segar-prediction-sale
- **Catatan:** nama usaha dan data pelanggan tidak boleh tampil di screenshot tanpa izin pemilik.

### 03 PreOrderKu: Pre-Order Platform
- **Masalah:** penjual makanan kampus mencatat pesanan H-1 di chat sehingga stok dan deadline sulit dikendalikan.
- **Solusi:** penjual membagikan satu link; pembeli memesan tanpa akun; deadline dan stok divalidasi di server; pembayaran online lewat Midtrans.
- **Bukti:** fungsi `place_order` dengan kunci stok atomik, Row Level Security, verifikasi tanda tangan webhook, rekomendasi produksi (rata-rata 3 PO terakhir + 10%).
- **Teknologi:** Next.js 14, TypeScript, Tailwind CSS, Supabase (PostgreSQL), Midtrans, Vercel.
- **Link:** github.com/tunasalmo/preorderku

### 04 PDC Production: Product Catalog with Recommendations (Skripsi)
- **Masalah:** pengunjung katalog sulit menemukan produk yang mirip dengan yang sedang dilihat.
- **Solusi:** katalog dengan fitur "produk serupa" memakai preprocessing teks bahasa Indonesia (Sastrawi), TF-IDF, dan cosine similarity, plus dashboard admin untuk produk, kategori, dan stopword.
- **Teknologi:** Laravel 12, React, Tailwind CSS, Sastrawi.
- **Link:** github.com/tunasalmo/pdc-production

Setiap halaman detail memuat: ringkasan, masalah, solusi, 3 sampai 4 poin hasil, teknologi, 2 sampai 3 screenshot, link kode, dan link demo (jika hidup), serta tombol ke proyek sebelumnya dan berikutnya.

## 9. Spesifikasi Teknis

### 9.1 Stack

| Area | Pilihan |
| --- | --- |
| Framework | React 18 + Vite + TypeScript |
| Routing | React Router (transisi halaman dengan AnimatePresence) |
| Styling | Tailwind CSS dengan token desain di konfigurasi |
| Animasi komponen | Motion (Framer Motion): `useScroll`, `useTransform`, `useSpring`, `layoutId`, `AnimatePresence` |
| Smooth scroll | Lenis (dimatikan saat reduced motion) |
| Font | Fontsource (Instrument Serif, Geist, Geist Mono) |
| Hosting | Vercel (alternatif: GitHub Pages dengan konfigurasi `base`) |

GSAP tidak dipakai di v1 untuk menjaga ukuran bundel kecil; semua efek di bagian 7 dapat dicapai dengan Motion dan Lenis.

### 9.2 Struktur Folder

```text
src/
  components/
    cursor/        Cursor, magnetic wrapper
    motion/        Reveal, SplitLines, Counter, Marquee, ScrollWords
    layout/        Nav, Footer, Section
    work/          ProjectRow, ProjectPreview, ProjectDetail
  pages/           Home, Project
  data/            projects.ts, experience.ts, skills.ts
  hooks/           useMousePosition, useReducedMotion, useIsFinePointer
  styles/          tokens.css, global.css
public/
  cv/              CV_Saddam_Muhammad.pdf
  images/          screenshot proyek (WebP/AVIF)
```

Semua konten ada di `src/data/*.ts` sehingga mengganti teks atau proyek tidak menyentuh komponen.

### 9.3 Performa

- JavaScript awal maksimum 200 KB gzip; halaman detail dimuat dengan code splitting.
- LCP di bawah 2,0 detik (4G), CLS di bawah 0,05, INP di bawah 200 ms.
- Gambar: WebP atau AVIF, ukuran sesuai tampilan (`srcset`), `loading="lazy"` kecuali gambar hero, dimensi eksplisit untuk mencegah pergeseran layout.
- `will-change` hanya dipasang saat animasi berjalan.
- Kursor dan pratinjau gambar memakai `requestAnimationFrame` dan tidak memicu render React di setiap gerak mouse (pakai motion value).

### 9.4 Aksesibilitas

- Landmark semantik (`header`, `nav`, `main`, `section`, `footer`) dan urutan heading yang benar.
- Tautan lompat ke konten, indikator fokus yang jelas (`:focus-visible`), semua elemen interaktif dapat dioperasikan dengan keyboard.
- Daftar proyek dapat dinavigasi dengan Tab dan Enter; pratinjau hover juga muncul saat fokus.
- Teks alternatif untuk semua gambar yang bermakna; teks yang dianimasikan per huruf memakai `aria-label` pada elemen induk.
- Kontras teks minimal 4,5:1; informasi tidak hanya disampaikan lewat warna.

### 9.5 SEO dan Berbagi

- Judul dan deskripsi unik per halaman, Open Graph dan Twitter card dengan gambar 1200x630, favicon, `sitemap.xml`, dan `robots.txt`.
- Data terstruktur `Person` (JSON-LD) dengan nama, pekerjaan, dan link profil.
- Tidak ada pelacak pihak ketiga di v1.

## 10. Kriteria Penerimaan

1. Semua bagian di bagian 6 tampil dengan konten dari bagian 8, tanpa placeholder atau teks "lorem ipsum".
2. Seluruh animasi A1 sampai A17 berfungsi di Chrome, Safari, dan Firefox versi terbaru.
3. Kursor kustom aktif hanya pada perangkat pointer halus dan mati pada sentuh serta reduced motion.
4. Dengan `prefers-reduced-motion` aktif, tidak ada paralaks, marquee, kursor kustom, atau smooth scroll; konten tetap lengkap.
5. Lighthouse mobile di atas 90 untuk keempat kategori pada build produksi.
6. Tidak ada scroll horizontal pada lebar 360 px; tidak ada pergeseran layout terlihat saat font dan gambar dimuat.
7. Seluruh halaman dapat dinavigasi dengan keyboard; fokus selalu terlihat.
8. Daftar larangan di bagian 5.2 tidak ada yang dilanggar (diperiksa manual oleh pemilik).
9. Link CV, GitHub, LinkedIn, email, dan demo (jika ada) berfungsi; tidak ada data sensitif (nomor telepon, kredensial, nama pelanggan asli) di situs atau repo.
10. Bagikan link ke WhatsApp dan LinkedIn menampilkan pratinjau yang benar.

## 11. Urutan Pengerjaan

1. **Fondasi:** setup Vite, Tailwind, token desain, font, routing, Lenis, hook dasar.
2. **Layout statis:** semua bagian dan halaman detail dengan konten final, tanpa animasi.
3. **Lapisan animasi:** Reveal dan SplitLines, hero dan preloader, daftar proyek dengan pratinjau, kursor kustom, scroll words, counter, garis waktu, transisi halaman.
4. **Aset dan konten:** screenshot final, Open Graph image, CV PDF, penyesuaian teks.
5. **QA dan rilis:** uji reduced motion, sentuh, keyboard, Lighthouse, lintas browser, lalu deploy dan sambungkan ke LinkedIn, CV, dan profil pencari kerja.

## 12. Risiko dan Mitigasi

| Risiko | Dampak | Mitigasi |
| --- | --- | --- |
| Animasi terlalu berat di perangkat murah | Situs patah-patah, recruiter pergi | Hanya `transform` dan `opacity`, motion value, uji di perangkat kelas menengah, mode sederhana untuk sentuh |
| Kursor kustom mengganggu | Aksesibilitas dan kenyamanan turun | Aktif hanya pointer halus, tidak menyembunyikan fokus, mudah dimatikan lewat reduced motion |
| Efek berlebihan menutupi konten | Kesan "pamer" | Satu efek unggulan per bagian; konten harus terbaca tanpa animasi |
| Screenshot menampilkan data pelanggan asli | Pelanggaran privasi | Gunakan data dummy atau anonimkan sebelum diambil; jangan sebut nama usaha tanpa izin |
| Repo proyek belum rapi saat recruiter membuka link | Kesan profesional turun | Selesaikan perbaikan repo (anonimisasi data Ide Segar, migrasi tabel PDC Production, README) sebelum situs dipublikasikan |
| Klaim tidak bisa dijelaskan saat wawancara | Kredibilitas turun | Hanya tulis hal yang dikerjakan sendiri dan dapat dijelaskan; semua angka dari repo |

## 13. Yang Perlu Disiapkan Pemilik

- Screenshot 2 sampai 3 gambar per proyek (data dummy atau teranonimkan), resolusi minimal 1600 px lebar.
- Link demo yang hidup untuk PreOrderKu dan Barengan (opsional tapi sangat disarankan).
- CV PDF terbaru, alamat LinkedIn, dan email yang akan dipajang.
- Foto profil (opsional; situs tetap berjalan tanpa foto).
- Izin pemilik usaha jika nama IDE Segar Printing akan disebut.
- Keputusan tentang kalimat hero dan About, setelah membaca contoh arah teks di bagian 6.

## 14. Data Pribadi dan Jawaban Pemilik
- Email: muhamadsadam712@gmail.com
- Linkedin: www.linkedin.com/in/saddam-muhammad-940a6535a
- Link demo barengan: barengan-lake.vercel.app
- Link demo Preorderku: preorderku.vercel.app

untuk hero pakai draft apa adanya saja, untuk deploy ke vercel, tetapi itu saja tugas kamu buat lalu nanti kamu push ke repo https://github.com/tunasalmo/porto-website, IDE Segar Printing boleh disebut, untuk bahasa inggris saja. Semua kelengkapan sudah ada di folder ya
