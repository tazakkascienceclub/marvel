# MARVEL (marvel.scientaz.id)

Situs tiga bahasa (Indonesia, Inggris, Arab) untuk artikel penelitian pemantauan debit mata air secara real-time dengan LoRa, panel surya, dan ESP32 di KMI Pondok Modern Tazakka (sebelumnya "Spring Monitor Tazakka"). Berisi Beranda, Artikel (16 halaman + PDF), Tim Peneliti, Institusi, Galeri, Testimoni, dan Dashboard.

Situs statis (HTML, CSS, JavaScript) tanpa proses build. Dipublikasikan dengan GitHub Pages (branch `main`, folder root) di domain `marvel.scientaz.id` (lihat `CNAME`).

## Backend (Supabase)

Proyek Supabase: **Website science** (`rxfmwgubbmwlyxeefbdk`). Skema ada di `supabase/marvel.sql`. Situs memanggil REST API Supabase langsung dari `testi.js` memakai kunci *publishable* (publik, aman di browser). Jangan pernah memasukkan service_role / secret key ke repo ini.

| Tabel | Isi | Aturan akses publik |
|---|---|---|
| `marvel_testimoni` | Testimoni pengunjung (teks, video, atau rekaman suara) | Kirim: boleh, langsung tampil (`disetujui`). Baca: hanya yang `disetujui`. Ubah/hapus: tidak. Maks. 20 kiriman per 10 menit. |
| Storage `marvel-media` (privat) | Berkas video/suara testimoni | Unggah: nama UUID, maks. 15 MB, 15 unggahan/jam, total 400 MB. Baca: lewat signed URL, hanya bila testimoninya `disetujui`. |

Kolom `peran`: 0 Pengunjung, 1 Santri, 2 Wali santri, 3 Guru / ustadz, 4 Alumni, 5 Tamu / juri.

Untuk menyembunyikan testimoni (termasuk video/suara), ubah `status` menjadi `ditolak`; berkasnya otomatis tidak bisa dibuka lagi.

## Tim Peneliti

Video anggota ada di `video/<key>.mp4` (720x2560: separuh atas warna, separuh bawah masker; digabung WebGL), dengan `video/<key>-poster.webp` dan `-thumb.webp`. Data anggota (urutan, profil, Instagram) ada di `TEAMDATA` dalam `i18n.js`.

## Logo mitra

Taruh `img/logo-i2aspo.png` dan `img/logo-ugm.png` untuk menampilkan logo resmi di footer. Selama berkas belum ada, I2ASPO tampil sebagai teks dan UGM disembunyikan. Maskot (`img/maskot.svg`) dan logo MARVEL (`img/marvel-logo.svg`) bisa diganti dengan berkas resmi bernama sama.

### Moderasi

Supabase -> Table Editor -> `marvel_testimoni` -> ubah kolom `status` dari `menunggu` ke `disetujui` (atau `ditolak`).

## Mencoba di komputer

Jalankan `python3 -m http.server` di folder ini, lalu buka `http://localhost:8000`.
