# Axolotl Finance — Aplikasi Catatan Keuangan

Aplikasi web catatan keuangan bernuansa pastel kawaii (tema Axolotl) yang dibuat menggunakan **HTML, CSS, JavaScript murni**, dan folder **assets** tanpa dependensi berat. Semua data tersimpan otomatis di `localStorage` perangkat kamu.

## Struktur Folder

```text
Axolotl-Finance/
├── index.html               # Halaman utama & 4 menu (Beranda, Laporan, Kategori, Pengaturan)
├── manifest.json            # Konfigurasi PWA (siap dipasang ke layar utama HP)
├── sw.js                    # Service Worker untuk dukungan offline
├── README.md                # Panduan penggunaan
├── css/
│   └── style.css            # Desain pastel glassmorphic responsif (desktop & mobile)
├── js/
│   └── app.js               # Logika CRUD, grafik pie & bar SVG, filter, export CSV/JSON
└── assets/
    ├── logo-axolotl.png     # Logo aplikasi Axolotl Finance
    ├── axolotl-peek.png     # Maskot axolotl mengintip di atas kartu Saldo Saat Ini
    ├── axolotl-coin.png     # Maskot axolotl memeluk koin Rp di Ringkasan Bulan Ini
    ├── sidebar-coral.png    # Dekorasi karang & ombak bawah sidebar
    └── bg-underwater.svg    # Latar belakang bawah laut pastel vektor
```

## Fitur Utama

- **Beranda:** Ringkasan `Saldo Saat Ini`, tombol cepat `Tambah Pemasukan`, `Tambah Pengeluaran`, `Lihat Laporan`, daftar `Riwayat Transaksi` terbaru, kartu `Ringkasan Bulan Ini`, dan diagram lingkaran `Kategori Pengeluaran` interaktif.
- **Laporan:** Filter bulan/tahun, pencarian, filter tipe (`Semua`, `Pemasukan`, `Pengeluaran`), filter kategori, 4 KPI (Pemasukan, Pengeluaran, Sisa Saldo, Rasio Tabungan), grafik batang perbandingan, dan **Export CSV**.
- **Kategori:** Tambah, edit, dan hapus kategori kustom lengkap dengan pilihan ikon, warna pastel, dan batas anggaran bulanan per kategori.
- **Pengaturan:** Ubah nama sapaan & pesan motivasi, atur batas anggaran bulanan (memunculkan notifikasi lonceng otomatis jika pemakaian >= 80%), **Export/Import Backup JSON**, reset ke data contoh, atau kosongkan transaksi.

## Cara Menjalankan

1. Ekstrak file `Axolotl-Finance.zip`.
2. Buka `index.html` langsung di browser (Chrome, Edge, Firefox, atau Safari).
3. *(Opsional — untuk mode aplikasi/PWA & offline)* Jalankan melalui server lokal seperti **Live Server** di VS Code atau `python -m http.server`.

## Cara Mengubah Menjadi APK Android (Opsional)

Jika ingin membungkusnya menjadi file `.apk` untuk Android:
- Upload folder ini ke hosting statis gratis (seperti GitHub Pages / Netlify / Vercel).
- Gunakan layanan pembuat PWA-to-APK seperti **PWABuilder** (resmi dari Microsoft) atau bungkus secara lokal menggunakan **Capacitor** (`@capacitor/core` + `@capacitor/android`).
