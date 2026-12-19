# Portal Berita dan Informasi Kampus

Proyek UAS **Pemrograman Web 1** (3 SKS), Paket G, TA 2026/2027
Program Studi Sistem Informasi S-1, Universitas Pamulang Kampus Serang

## 1. Identitas Mahasiswa
| Item | Keterangan |
|---|---|
| Nama | Rabani Ibnu Sidiq |
| NIM | 241091700150 |

## 2. Nomor Absensi dan Tema
| Item | Keterangan |
|---|---|
| Nomor Absensi | 17 |
| Tema | Website Portal Berita dan Informasi Kampus |
| Ruang Lingkup | Berita, artikel, pengumuman, kategori informasi, dan detail publikasi |

## 3. Deskripsi dan Tujuan
Informasi kampus sering tersebar di grup chat dan media sosial sehingga mudah terlewat. Website ini memusatkan berita, artikel, dan pengumuman dalam satu portal yang dapat dicari, difilter, dan dibuka dari komputer maupun smartphone.

Tujuan:
1. Menyajikan publikasi kampus dengan kategori dan detail yang jelas.
2. Menyediakan fitur interaktif: cari, filter, lihat detail, kirim publikasi, dan kelola kiriman.
3. Menerapkan materi HTML, CSS, JavaScript, DOM, event handling, jQuery, dan AJAX.

> Isi publikasi adalah **data contoh** untuk keperluan tugas, bukan pengumuman resmi kampus.

## 4. Fitur Utama
- Beranda dengan hero, pencarian, navigasi, dan kontak
- 3 publikasi (1 berita, 1 artikel, 1 pengumuman) dimuat dari file JSON lewat AJAX
- Filter jenis (Berita/Artikel/Pengumuman), 7 kategori, dan pencarian langsung
- Detail publikasi dalam modal (tutup dengan tombol X, klik overlay, atau `Esc`)
- Komentar singkat (sementara, hilang saat halaman dimuat ulang)
- Accordion pengumuman terbaru
- Formulir Kirim Publikasi dengan validasi per kolom dan penghitung karakter
- Tabel kiriman: cari (maksimal 5 hasil), filter jenis, statistik, hapus, dan hapus semua
- Penyimpanan `localStorage` (`portalKampus_kiriman`)
- Status AJAX: memuat, berhasil, gagal, dan **Coba Lagi**
- Tampilan responsif dengan menu hamburger

## 5. Teknologi
| Teknologi | Penggunaan |
|---|---|
| HTML5 | Struktur semantik: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer` |
| CSS3 | Variabel warna, Grid, Flexbox, media query |
| JavaScript | Validasi, array of object, perulangan, DOM, `addEventListener`, localStorage |
| jQuery 3.7.1 | Selector, manipulasi, event, efek, delegasi `.on()` (CDN + cadangan lokal) |
| AJAX | `$.ajax()` mengambil data JSON |
| Google Fonts | Merriweather dan Inter |

### Letak Penerapan Materi
| Materi | File | Fungsi / bagian |
|---|---|---|
| Variabel, tipe data, operator | `js/app.js` | konstanta regex, `daftarKiriman`, `renderStatistik()` |
| Percabangan `if` dan `switch` | `js/app.js`, `js/jquery-main.js` | `validasi...()`, `renderStatistik()`, `kelasBadge()` |
| Perulangan, `break`, `continue` | `js/app.js` | `saringKiriman()` |
| DOM | `js/app.js` | `renderTabel()`, `buatSel()`, `periksaKolom()` |
| Event dan `preventDefault()` | `js/app.js` | blok `DOMContentLoaded` |
| jQuery `.text()`, `.html()`, `.val()` | `js/jquery-main.js` | `buatKartu()`, `tampilkanLoader()`, `renderKartu()` |
| `.append()`, `.remove()` | `js/jquery-main.js` | `renderKartu()`, hapus baris tabel |
| Efek | `js/jquery-main.js` | `.fadeIn()`, `.fadeOut()`, `.slideToggle()`, `.slideUp()`, `.hide()` |
| Event jQuery dan `.on()` | `js/jquery-main.js` | `.click()`, `.focus()`, `.blur()`, `keyup`, `mouseenter`, delegasi kartu |
| AJAX | `js/jquery-main.js` | `ambilData()`, `muatPublikasi()` |

### Aturan Validasi
| Kolom | Aturan |
|---|---|
| Nama | Wajib, minimal 3 karakter, huruf/spasi/titik |
| Email | Wajib, format `nama@domain.com` |
| Telepon | Wajib, awalan `08`, `628`, atau `+628`, 10–13 digit |
| Jenis, Kategori, Tanggal | Wajib |
| Judul | Wajib, 10–100 karakter |
| Isi ringkas | Wajib, minimal 30 karakter |
| Keterangan | Opsional |

## 6. Struktur Folder
```
portal-berita-kampus/
├── index.html
├── css/style.css
├── js/
│   ├── app.js              # JavaScript murni
│   ├── jquery-main.js      # jQuery + AJAX
│   └── vendor/jquery-3.7.1.min.js
├── data/
│   └── publikasi.json
├── assets/img/             # logo, hero, 3 gambar publikasi
├── screenshots/
├── README.md
├── prd.md
├── design.md
└── narasi-video.md
```

## 7. Cara Menjalankan
AJAX **tidak berjalan** jika `index.html` dibuka langsung (`file://`). Gunakan salah satu cara berikut.

**VS Code Live Server**
1. Unduh atau clone repository, lalu buka foldernya di VS Code.
2. Pasang ekstensi **Live Server**.
3. Klik kanan `index.html`, pilih **Open with Live Server**.

**Python**
```bash
python -m http.server 8000
```
Buka `http://localhost:8000`.

**Menguji pesan error AJAX:** ubah sementara nama `data/publikasi.json`, muat ulang halaman, kembalikan namanya, lalu klik **Coba Lagi**.

## 8. Tautan

- Website: [Github Pages](https://rabaniibnusidiq.github.io/PortalBerita/)
- Video tutorial: [Implementasi Video](https://drive.google.com/file/d/1BJwIyA0CrBUw226qSYMbbH-QdoPng3PL/view?usp=sharing)
- Repository: [Repository](https://github.com/rabaniibnusidiq/PortalBerita.git)

## Screenshot
| Desktop | Smartphone |
|---|---|
| ![Desktop](screenshots/desktop.png) | ![Smartphone](screenshots/mobile.png) |">


## Penyesuaian dari design.md
- Jumlah publikasi dibatasi 3 dan fitur "Muat Berita Lainnya" (`tambahan.json`) dihapus.
- Kode ditulis tanpa komentar.
- Lebar minimum kartu di desktop 220px (bukan 280px) agar tiga kartu muat di samping sidebar.
- Menu hamburger dipakai sampai lebar 1099px karena tujuh tautan tidak muat rapi di bawah itu.
- Teks hijau dan badge memakai warna lebih gelap agar kontras terjaga.

## Sumber Aset
Semua gambar di `assets/img/` adalah ilustrasi buatan sendiri untuk proyek ini (digambar dengan skrip Python/Pillow, dengan bantuan AI), bukan foto kampus asli. jQuery berasal dari jquery.com (lisensi MIT).
